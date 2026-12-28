/**
 * Lotwise Poster – the small secret-keeping helper for https://lotwise-app.github.io/tiktok/
 * (Cloudflare Worker, free plan, no dependencies).
 *
 * The page in the browser never sees the TikTok client secret or an access token. It only holds an
 * opaque random session id. The worker keeps the tokens in Workers KV, encrypted with AES-GCM
 * (key derived from the client secret + session id), and deletes them on "Disconnect" or when they expire.
 *
 * Secrets (set them with `wrangler secret put` or in the Cloudflare dashboard – never in this file):
 *   TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET
 * Plain settings (wrangler.toml [vars]):
 *   ALLOWED_ORIGIN  – the only website that may call the worker (CORS)
 *   REDIRECT_URI    – registered in the TikTok developer portal
 *   MEDIA_PREFIX    – where the videos live (verified URL prefix for PULL_FROM_URL)
 *   PKCE            – "hex" (default), "base64url" or "off": how the code_challenge is encoded
 * Binding: SESSIONS (Workers KV namespace)
 *
 * Endpoints: GET /health · GET /oauth/start · POST /oauth/callback · GET /user · GET /creator_info
 *            POST /post · POST /draft · POST /status · POST /disconnect
 * Nothing in here writes logs: no console output, so no token or code can end up in a log.
 */

export const VERSION = "1.0.0";
export const SCOPES = "user.info.basic,video.publish,video.upload";
const AUTH_URL = "https://www.tiktok.com/v2/auth/authorize/";
const API = "https://open.tiktokapis.com";
const STATE_TTL = 600; // 10 minutes to finish the TikTok sign-in
export const SESSION_TTL = 7 * 24 * 3600; // a connection lives at most 7 days, then sign in again
const POSTS_PER_HOUR = 5; // own limit per connection (TikTok has its own limits on top)
const REQ_PER_MIN = 60; // per IP address and worker instance
const AVATAR_HOSTS = /(^|\.)(tiktokcdn\.com|tiktokcdn-us\.com|tiktokcdn-eu\.com|tiktokv\.com|ibyteimg\.com|byteimg\.com)$/i;
const FILE_RE = /^[a-z0-9][a-z0-9-]{0,80}\.mp4$/;
const PRIVACY = ["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "FOLLOWER_OF_CREATOR", "SELF_ONLY"];

/* ---------- small helpers ---------- */

const enc = new TextEncoder();
const dec = new TextDecoder();

function b64url(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64url(str) {
  const s = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
const hex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
function randomId(n = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(n)));
}
async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

/** PKCE challenge. TikTok documents hex(SHA-256(verifier)); "base64url" is the RFC 7636 form. */
export async function pkceChallenge(verifier, mode) {
  const d = await sha256(verifier);
  return mode === "base64url" ? b64url(d) : hex(d);
}

async function sessionKey(env, sid) {
  const ikm = await crypto.subtle.importKey("raw", enc.encode(String(env.TIKTOK_CLIENT_SECRET || "")), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: enc.encode("lotwise-tiktok-kv-v1"), info: enc.encode(sid) },
    ikm, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
const kvName = async (sid) => "s:" + hex(await sha256("lotwise-session:" + sid));

export async function seal(env, sid, data) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await sessionKey(env, sid), enc.encode(JSON.stringify(data))));
  return "v1." + b64url(iv) + "." + b64url(ct);
}
export async function unseal(env, sid, blob) {
  const [v, iv, ct] = String(blob || "").split(".");
  if (v !== "v1" || !iv || !ct) return null;
  try {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64url(iv) }, await sessionKey(env, sid), unb64url(ct));
    return JSON.parse(dec.decode(pt));
  } catch (e) {
    return null;
  }
}

class Fail extends Error {
  constructor(status, code, message, extra) {
    super(message || code);
    this.status = status;
    this.code = code;
    this.extra = extra || {};
  }
}

function cors(env, req) {
  const origin = req.headers.get("Origin");
  const h = { "Vary": "Origin", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };
  if (origin && origin === env.ALLOWED_ORIGIN) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Headers"] = "Authorization, Content-Type";
    h["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    h["Access-Control-Max-Age"] = "600";
  }
  return h;
}
function json(env, req, status, body) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(env, req), "Content-Type": "application/json; charset=utf-8" } });
}

/* ---------- rate limit (per worker instance, best effort) ---------- */

const hits = new Map();
export function rateLimited(key, limit = REQ_PER_MIN, now = Date.now()) {
  const slot = Math.floor(now / 60000);
  const e = hits.get(key);
  if (!e || e.slot !== slot) {
    if (hits.size > 5000) hits.clear();
    hits.set(key, { slot, n: 1 });
    return false;
  }
  e.n += 1;
  return e.n > limit;
}
export function _resetRateLimit() {
  hits.clear();
}

/* ---------- TikTok API ---------- */

async function tiktok(path, { token, form, body, method = "POST" } = {}) {
  const headers = {};
  if (token) headers.Authorization = "Bearer " + token;
  let payload;
  if (form) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    headers["Cache-Control"] = "no-cache";
    payload = new URLSearchParams(form).toString();
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json; charset=UTF-8";
    payload = JSON.stringify(body);
  }
  let res;
  try {
    res = await fetch(API + path, { method, headers, body: payload });
  } catch (e) {
    throw new Fail(502, "tiktok_unreachable", "TikTok could not be reached.");
  }
  let data = {};
  try {
    data = await res.json();
  } catch (e) {
    throw new Fail(502, "tiktok_bad_response", "TikTok sent an unreadable answer (HTTP " + res.status + ").");
  }
  // OAuth endpoints answer { error, error_description }, the content API { data, error: { code, message, log_id } }
  if (typeof data.error === "string" && data.error) {
    throw new Fail(400, data.error, data.error_description || data.error, { log_id: data.log_id });
  }
  const err = data.error && typeof data.error === "object" ? data.error : null;
  if (err && err.code && err.code !== "ok") {
    throw new Fail(res.status >= 400 ? res.status : 400, err.code, err.message || err.code, { log_id: err.log_id });
  }
  if (!res.ok) throw new Fail(res.status, "tiktok_http_" + res.status, "TikTok answered HTTP " + res.status + ".");
  return data;
}

/* ---------- sessions ---------- */

function bearer(req) {
  const m = /^Bearer ([A-Za-z0-9_-]{30,80})$/.exec(req.headers.get("Authorization") || "");
  return m ? m[1] : null;
}

async function loadSession(env, req) {
  const sid = bearer(req);
  if (!sid) throw new Fail(401, "not_connected", "No TikTok account connected.");
  const blob = await env.SESSIONS.get(await kvName(sid));
  const s = blob && (await unseal(env, sid, blob));
  if (!s) throw new Fail(401, "session_expired", "The connection expired. Please connect TikTok again.");
  if (Date.now() > s.refresh_exp) {
    await env.SESSIONS.delete(await kvName(sid));
    throw new Fail(401, "session_expired", "The connection expired. Please connect TikTok again.");
  }
  if (Date.now() > s.access_exp - 60000) {
    const t = await tiktok("/v2/oauth/token/", { form: {
      client_key: env.TIKTOK_CLIENT_KEY, client_secret: env.TIKTOK_CLIENT_SECRET, grant_type: "refresh_token", refresh_token: s.refresh_token,
    } });
    Object.assign(s, tokenFields(t));
    await saveSession(env, sid, s);
  }
  return { sid, s };
}

function tokenFields(t) {
  const now = Date.now();
  return {
    access_token: t.access_token,
    refresh_token: t.refresh_token,
    open_id: t.open_id,
    scope: t.scope || "",
    access_exp: now + (Number(t.expires_in) || 86400) * 1000,
    refresh_exp: Math.min(now + (Number(t.refresh_expires_in) || SESSION_TTL) * 1000, now + SESSION_TTL * 1000),
  };
}

async function saveSession(env, sid, s) {
  const ttl = Math.max(60, Math.floor((s.refresh_exp - Date.now()) / 1000));
  await env.SESSIONS.put(await kvName(sid), await seal(env, sid, s), { expirationTtl: ttl });
}

function needScope(s, scope) {
  if (!String(s.scope).split(",").map((x) => x.trim()).includes(scope)) {
    throw new Fail(403, "scope_not_authorized", "TikTok did not grant the permission " + scope + ". Disconnect and connect again, and allow it.");
  }
}

async function readBody(req) {
  const len = Number(req.headers.get("Content-Length") || 0);
  if (len > 16384) throw new Fail(413, "invalid_params", "Request too large.");
  const text = await req.text();
  if (text.length > 16384) throw new Fail(413, "invalid_params", "Request too large.");
  try {
    const v = JSON.parse(text || "{}");
    return v && typeof v === "object" ? v : {};
  } catch (e) {
    throw new Fail(400, "invalid_params", "Request body is not JSON.");
  }
}

/** The video must be one of ours: listed in <MEDIA_PREFIX>videos.json, plain file name, nothing else. */
async function ourVideo(env, file) {
  if (typeof file !== "string" || !FILE_RE.test(file)) throw new Fail(400, "video_not_listed", "Unknown video.");
  let list = null;
  try {
    const r = await fetch(env.MEDIA_PREFIX + "videos.json", { cf: { cacheTtl: 60 } });
    if (r.ok) list = await r.json();
  } catch (e) {
    list = null;
  }
  const v = list && Array.isArray(list.videos) ? list.videos.find((x) => x && x.file === file) : null;
  if (!v) throw new Fail(400, "video_not_listed", "This video is not in the list of Lotwise videos.");
  return { url: env.MEDIA_PREFIX + file, duration: Number(v.duration) || 0 };
}

async function avatarData(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || !AVATAR_HOSTS.test(u.hostname)) return "";
    const r = await fetch(u.toString(), { redirect: "error" });
    const type = (r.headers.get("Content-Type") || "").split(";")[0].trim();
    if (!r.ok || !/^image\/(jpeg|png|webp|gif)$/.test(type)) return "";
    const buf = new Uint8Array(await r.arrayBuffer());
    if (buf.length > 300000) return "";
    let s = "";
    for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
    return "data:" + type + ";base64," + btoa(s);
  } catch (e) {
    return "";
  }
}

async function creatorInfo(s) {
  const r = await tiktok("/v2/post/publish/creator_info/query/", { token: s.access_token, body: {} });
  return r.data || {};
}

/* ---------- routes ---------- */

async function route(req, env, url) {
  const p = url.pathname.replace(/\/+$/, "") || "/";
  const configured = !!(env.TIKTOK_CLIENT_KEY && env.TIKTOK_CLIENT_SECRET && env.SESSIONS);

  if (p === "/health" && req.method === "GET") {
    return { ok: true, version: VERSION, configured, scopes: SCOPES.split(","), redirect_uri: env.REDIRECT_URI || "" };
  }
  if (!configured) throw new Fail(503, "not_configured", "The helper is deployed, but the TikTok keys are not set yet.");

  // Top-level navigation from the page: create state + PKCE, then go to TikTok.
  if (p === "/oauth/start" && req.method === "GET") {
    const n = url.searchParams.get("n") || "";
    if (!/^[0-9a-f]{64}$/.test(n)) throw new Fail(400, "invalid_params", "Missing browser check value.");
    const state = randomId(24);
    const verifier = randomId(48);
    await env.SESSIONS.put("st:" + state, JSON.stringify({ verifier, n }), { expirationTtl: STATE_TTL });
    const q = new URLSearchParams({ client_key: env.TIKTOK_CLIENT_KEY, scope: SCOPES, response_type: "code", redirect_uri: env.REDIRECT_URI, state });
    if (env.PKCE !== "off") {
      q.set("code_challenge", await pkceChallenge(verifier, env.PKCE));
      q.set("code_challenge_method", "S256");
    }
    return Response.redirect(AUTH_URL + "?" + q.toString(), 302);
  }

  if (p === "/oauth/callback" && req.method === "POST") {
    const b = await readBody(req);
    if (typeof b.code !== "string" || !b.code || b.code.length > 2048) throw new Fail(400, "invalid_params", "Missing code.");
    if (typeof b.state !== "string" || !/^[A-Za-z0-9_-]{20,80}$/.test(b.state)) throw new Fail(400, "state_invalid", "Unknown sign-in. Please start again.");
    const raw = await env.SESSIONS.get("st:" + b.state);
    await env.SESSIONS.delete("st:" + b.state); // one use only
    const st = raw ? JSON.parse(raw) : null;
    // the browser that started the sign-in must be the one that finishes it
    if (!st || typeof b.nonce !== "string" || hex(await sha256(b.nonce)) !== st.n) {
      throw new Fail(400, "state_invalid", "This sign-in was not started in this browser or is too old. Please start again.");
    }
    const form = { client_key: env.TIKTOK_CLIENT_KEY, client_secret: env.TIKTOK_CLIENT_SECRET, code: b.code, grant_type: "authorization_code", redirect_uri: env.REDIRECT_URI };
    if (env.PKCE !== "off") form.code_verifier = st.verifier;
    const t = await tiktok("/v2/oauth/token/", { form });
    if (!t.access_token) throw new Fail(502, "tiktok_bad_response", "TikTok sent no access token.");
    const sid = randomId(32);
    const s = { ...tokenFields(t), posts: [] };
    await saveSession(env, sid, s);
    return { session: sid, scope: s.scope.split(",").filter(Boolean), expires_at: s.refresh_exp };
  }

  if (p === "/user" && req.method === "GET") {
    const { s } = await loadSession(env, req);
    needScope(s, "user.info.basic");
    const r = await tiktok("/v2/user/info/?fields=open_id,avatar_url,display_name", { token: s.access_token, method: "GET" });
    const u = (r.data && r.data.user) || {};
    return { display_name: String(u.display_name || ""), avatar: await avatarData(u.avatar_url), scope: s.scope.split(",").filter(Boolean) };
  }

  if (p === "/creator_info" && req.method === "GET") {
    const { s } = await loadSession(env, req);
    needScope(s, "video.publish");
    const d = await creatorInfo(s);
    return {
      creator_nickname: String(d.creator_nickname || ""),
      creator_username: String(d.creator_username || ""),
      creator_avatar: await avatarData(d.creator_avatar_url),
      privacy_level_options: (d.privacy_level_options || []).filter((x) => PRIVACY.includes(x)),
      comment_disabled: !!d.comment_disabled,
      duet_disabled: !!d.duet_disabled,
      stitch_disabled: !!d.stitch_disabled,
      max_video_post_duration_sec: Number(d.max_video_post_duration_sec) || 0,
    };
  }

  if (p === "/post" && req.method === "POST") {
    const { sid, s } = await loadSession(env, req);
    needScope(s, "video.publish");
    const b = await readBody(req);
    if (b.music_confirmed !== true) throw new Fail(400, "music_confirmation_required", "Please confirm TikTok's Music Usage Confirmation.");
    const title = typeof b.title === "string" ? b.title : "";
    if (title.length > 2200) throw new Fail(400, "invalid_params", "The caption is longer than 2200 characters.");
    const brandContent = b.brand_content_toggle === true;
    const brandOrganic = b.brand_organic_toggle === true;
    if (b.disclose === true && !brandContent && !brandOrganic) {
      throw new Fail(400, "disclosure_incomplete", "You need to indicate if your content promotes yourself, a third party, or both.");
    }
    if (brandContent && b.privacy_level === "SELF_ONLY") throw new Fail(400, "branded_private_conflict", "Branded content visibility cannot be set to private.");
    const video = await ourVideo(env, b.file);
    const ci = await creatorInfo(s);
    if (!(ci.privacy_level_options || []).includes(b.privacy_level)) {
      throw new Fail(400, "privacy_level_option_mismatch", "Please choose who can view the video.");
    }
    if (ci.max_video_post_duration_sec && video.duration > ci.max_video_post_duration_sec) {
      throw new Fail(400, "duration_too_long", "This video is longer than this account may post.");
    }
    const now = Date.now();
    s.posts = (s.posts || []).filter((t) => now - t < 3600000);
    if (s.posts.length >= POSTS_PER_HOUR) throw new Fail(429, "too_many_posts", "Too many posts in one hour. Please wait a little.");
    const r = await tiktok("/v2/post/publish/video/init/", { token: s.access_token, body: {
      post_info: {
        title,
        privacy_level: b.privacy_level,
        disable_comment: ci.comment_disabled ? true : b.allow_comment !== true,
        disable_duet: ci.duet_disabled ? true : b.allow_duet !== true,
        disable_stitch: ci.stitch_disabled ? true : b.allow_stitch !== true,
        video_cover_timestamp_ms: 1000,
        brand_content_toggle: brandContent,
        brand_organic_toggle: brandOrganic,
      },
      source_info: { source: "PULL_FROM_URL", video_url: video.url },
    } });
    s.posts.push(now);
    await saveSession(env, sid, s);
    return { publish_id: String((r.data && r.data.publish_id) || "") };
  }

  if (p === "/draft" && req.method === "POST") {
    const { sid, s } = await loadSession(env, req);
    needScope(s, "video.upload");
    const b = await readBody(req);
    const video = await ourVideo(env, b.file);
    const now = Date.now();
    s.posts = (s.posts || []).filter((t) => now - t < 3600000);
    if (s.posts.length >= POSTS_PER_HOUR) throw new Fail(429, "too_many_posts", "Too many uploads in one hour. Please wait a little.");
    const r = await tiktok("/v2/post/publish/inbox/video/init/", { token: s.access_token, body: { source_info: { source: "PULL_FROM_URL", video_url: video.url } } });
    s.posts.push(now);
    await saveSession(env, sid, s);
    return { publish_id: String((r.data && r.data.publish_id) || "") };
  }

  if (p === "/status" && req.method === "POST") {
    const { s } = await loadSession(env, req);
    const b = await readBody(req);
    if (typeof b.publish_id !== "string" || !/^[A-Za-z0-9._~-]{1,128}$/.test(b.publish_id)) throw new Fail(400, "invalid_params", "Unknown publish id.");
    const r = await tiktok("/v2/post/publish/status/fetch/", { token: s.access_token, body: { publish_id: b.publish_id } });
    const d = r.data || {};
    return { status: String(d.status || ""), fail_reason: String(d.fail_reason || ""), post_ids: Array.isArray(d.publicaly_available_post_id) ? d.publicaly_available_post_id.map(String) : [] };
  }

  if (p === "/disconnect" && req.method === "POST") {
    const sid = bearer(req);
    if (!sid) return { disconnected: true };
    const name = await kvName(sid);
    const blob = await env.SESSIONS.get(name);
    const s = blob && (await unseal(env, sid, blob));
    await env.SESSIONS.delete(name);
    let revoked = false;
    if (s && s.access_token) {
      try {
        await tiktok("/v2/oauth/revoke/", { form: { client_key: env.TIKTOK_CLIENT_KEY, client_secret: env.TIKTOK_CLIENT_SECRET, token: s.access_token } });
        revoked = true;
      } catch (e) {
        revoked = false;
      }
    }
    return { disconnected: true, revoked };
  }

  throw new Fail(404, "not_found", "Unknown endpoint.");
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin");
    if (req.method === "OPTIONS") {
      return new Response(null, { status: origin === env.ALLOWED_ORIGIN ? 204 : 403, headers: cors(env, req) });
    }
    // Browser calls must come from our own page; the sign-in start is a normal page navigation (no Origin header on GET).
    if (origin && origin !== env.ALLOWED_ORIGIN) return json(env, req, 403, { error: { code: "origin_not_allowed", message: "Not allowed from this website." } });
    if (req.method === "POST" && !origin) return json(env, req, 403, { error: { code: "origin_not_allowed", message: "Not allowed from this website." } });
    const ip = req.headers.get("CF-Connecting-IP") || "local";
    if (rateLimited(ip)) return json(env, req, 429, { error: { code: "too_many_requests", message: "Too many requests. Please wait a minute." } });
    try {
      const out = await route(req, env, url);
      return out instanceof Response ? out : json(env, req, 200, out);
    } catch (e) {
      // the sign-in start is a page navigation: show problems on our page, not as raw JSON
      if (url.pathname.replace(/\/+$/, "") === "/oauth/start" && /^https:\/\//.test(env.REDIRECT_URI || "")) {
        const code = e instanceof Fail ? e.code : "internal_error";
        return Response.redirect(env.REDIRECT_URI + "?" + new URLSearchParams({ error: "helper_" + code }).toString(), 302);
      }
      if (e instanceof Fail) return json(env, req, e.status, { error: { code: e.code, message: e.message, ...e.extra } });
      return json(env, req, 500, { error: { code: "internal_error", message: "Something went wrong in the helper." } });
    }
  },
};
