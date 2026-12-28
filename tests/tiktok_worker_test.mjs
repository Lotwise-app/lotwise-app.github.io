/**
 * Unit tests for the Lotwise Poster helper (worker/src/index.js): runs the worker in Node with an in-memory KV
 * and a fake TikTok API. Checks CORS, sign-in (state, browser check, PKCE), encrypted sessions, the Direct Post
 * rules (privacy from creator_info, music confirmation, branded content not private, own videos only),
 * draft upload, status, disconnect (revoke + delete), rate limits, error passing, and that no secret or token
 * ever reaches the browser or a log.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import worker, { pkceChallenge, seal, unseal, _resetRateLimit, SCOPES } from "../worker/src/index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };

const ORIGIN = "https://lotwise-app.github.io";
const SECRET = "t-secret-xyz";
const KEY = "t-key-abc";
const W = "https://lotwise-tiktok.example.workers.dev";

export function memoryKV() {
  const m = new Map();
  return {
    m,
    async get(k) { const e = m.get(k); if (!e) return null; if (e.exp && Date.now() > e.exp) { m.delete(k); return null; } return e.v; },
    async put(k, v, o = {}) { m.set(k, { v, exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0, ttl: o.expirationTtl }); },
    async delete(k) { m.delete(k); },
  };
}

const env = { TIKTOK_CLIENT_KEY: KEY, TIKTOK_CLIENT_SECRET: SECRET, SESSIONS: memoryKV(), ALLOWED_ORIGIN: ORIGIN,
  REDIRECT_URI: ORIGIN + "/tiktok/", MEDIA_PREFIX: ORIGIN + "/media/tiktok/", PKCE: "hex" };

/* ---------- fake TikTok ---------- */
const calls = [];
let next = {}; // one-shot overrides: next[path] = response object
let creator = { creator_nickname: "Lotwise", creator_username: "lotwise.app", creator_avatar_url: "https://p16-sign.tiktokcdn-us.com/a.jpeg",
  privacy_level_options: ["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "SELF_ONLY"], comment_disabled: false, duet_disabled: true, stitch_disabled: false, max_video_post_duration_sec: 600 };
let tokenN = 0;
const jsonRes = (o, status = 200, type = "application/json") => new Response(typeof o === "string" ? o : JSON.stringify(o), { status, headers: { "Content-Type": type } });
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  const u = new URL(url);
  const body = init.body ? (/x-www-form-urlencoded/.test((init.headers || {})["Content-Type"] || "") ? Object.fromEntries(new URLSearchParams(init.body)) : JSON.parse(init.body)) : null;
  calls.push({ url, method: init.method || "GET", headers: init.headers || {}, body });
  if (next[u.pathname]) { const r = next[u.pathname]; delete next[u.pathname]; return jsonRes(r.body, r.status || 200); }
  if (url === ORIGIN + "/media/tiktok/videos.json") return jsonRes({ videos: [{ file: "position-size.mp4", duration: 18 }, { file: "long-short.mp4", duration: 700 }] });
  if (u.hostname.endsWith("tiktokcdn-us.com")) return new Response(new Uint8Array([0xff, 0xd8, 0xff, 1, 2, 3]), { headers: { "Content-Type": "image/jpeg" } });
  if (u.hostname === "evil.example") return new Response("x", { headers: { "Content-Type": "image/png" } });
  switch (u.pathname) {
    case "/v2/oauth/token/":
      tokenN += 1;
      return jsonRes({ access_token: "act.ACCESS" + tokenN, refresh_token: "rft.REFRESH" + tokenN, open_id: "oid1", scope: "user.info.basic,video.publish,video.upload", expires_in: 86400, refresh_expires_in: 31536000, token_type: "Bearer" });
    case "/v2/oauth/revoke/": return jsonRes({});
    case "/v2/user/info/": return jsonRes({ data: { user: { open_id: "oid1", display_name: "Lotwise", avatar_url: "https://p16-sign.tiktokcdn-us.com/a.jpeg" } }, error: { code: "ok", message: "" } });
    case "/v2/post/publish/creator_info/query/": return jsonRes({ data: creator, error: { code: "ok" } });
    case "/v2/post/publish/video/init/": return jsonRes({ data: { publish_id: "v_pub_1" }, error: { code: "ok" } });
    case "/v2/post/publish/inbox/video/init/": return jsonRes({ data: { publish_id: "v_inbox_1" }, error: { code: "ok" } });
    case "/v2/post/publish/status/fetch/": return jsonRes({ data: { status: "PUBLISH_COMPLETE", publicaly_available_post_id: [123], fail_reason: "" }, error: { code: "ok" } });
  }
  return jsonRes({ error: { code: "not_found" } }, 404);
};

const req = (method, p, { origin = ORIGIN, sid, body, ip = "1.1.1.1" } = {}) => {
  const headers = { "CF-Connecting-IP": ip };
  if (origin) headers.Origin = origin;
  if (sid) headers.Authorization = "Bearer " + sid;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  return worker.fetch(new Request(W + p, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined }), env);
};
const j = async (r) => ({ status: r.status, body: await r.json(), headers: r.headers });

/* ---------- health, CORS ---------- */
{
  const h = await j(await req("GET", "/health"));
  ok(h.status === 200 && h.body.configured === true && h.body.scopes.join(",") === SCOPES, "health: configured, scopes");
  ok(!JSON.stringify(h.body).includes(SECRET) && !JSON.stringify(h.body).includes(KEY), "health: no key or secret in the answer");
  ok(h.headers.get("Access-Control-Allow-Origin") === ORIGIN, "CORS: our page allowed");
  const bad = await req("GET", "/health", { origin: "https://evil.example" });
  ok(bad.status === 403 && !bad.headers.get("Access-Control-Allow-Origin"), "CORS: other websites refused");
  const pre = await worker.fetch(new Request(W + "/post", { method: "OPTIONS", headers: { Origin: ORIGIN, "Access-Control-Request-Method": "POST" } }), env);
  ok(pre.status === 204 && pre.headers.get("Access-Control-Allow-Origin") === ORIGIN && /Authorization/.test(pre.headers.get("Access-Control-Allow-Headers")), "CORS preflight for our page");
  const pre2 = await worker.fetch(new Request(W + "/post", { method: "OPTIONS", headers: { Origin: "http://localhost:3000" } }), env);
  ok(pre2.status === 403 && !pre2.headers.get("Access-Control-Allow-Origin"), "CORS preflight for others refused");
  const noOrigin = await req("POST", "/post", { origin: null, body: {} });
  ok(noOrigin.status === 403, "POST without Origin refused");
  const unconf = await worker.fetch(new Request(W + "/user", { headers: { Origin: ORIGIN } }), { ...env, TIKTOK_CLIENT_SECRET: "" });
  ok(unconf.status === 503 && (await unconf.json()).error.code === "not_configured", "missing secrets → not_configured");
}

/* ---------- sign-in ---------- */
const nonce = crypto.randomBytes(32).toString("hex");
const n = crypto.createHash("sha256").update(nonce).digest("hex");
let state, sid;
{
  const bad = await req("GET", "/oauth/start?n=abc", { origin: null });
  ok(bad.status === 302 && /\/tiktok\/\?error=helper_invalid_params$/.test(bad.headers.get("Location")), "start without browser check → back to our page with an error");
  const r = await req("GET", "/oauth/start?n=" + n, { origin: null });
  const loc = new URL(r.headers.get("Location"));
  state = loc.searchParams.get("state");
  ok(r.status === 302 && loc.origin + loc.pathname === "https://www.tiktok.com/v2/auth/authorize/", "start → TikTok authorize page");
  ok(loc.searchParams.get("client_key") === KEY && loc.searchParams.get("scope") === "user.info.basic,video.publish,video.upload" &&
    loc.searchParams.get("response_type") === "code" && loc.searchParams.get("redirect_uri") === ORIGIN + "/tiktok/", "authorize URL: key, 3 scopes, code, redirect");
  ok(!r.headers.get("Location").includes(SECRET), "authorize URL never contains the secret");
  ok(/^[A-Za-z0-9_-]{30,}$/.test(state), "state is long and random");
  const st = JSON.parse(await env.SESSIONS.get("st:" + state));
  ok(loc.searchParams.get("code_challenge") === (await pkceChallenge(st.verifier, "hex")) && loc.searchParams.get("code_challenge_method") === "S256", "PKCE: S256 challenge of the stored verifier");
  ok(/^[0-9a-f]{64}$/.test(loc.searchParams.get("code_challenge")), "PKCE hex encoding (TikTok style)");
  ok(env.SESSIONS.m.get("st:" + state).ttl === 600, "state expires after 10 minutes");
  ok((await pkceChallenge("abc", "base64url")) === "ungWv48Bz-pBQUDeXa4iI7ADYaOWF3qctBD_YfIAFa0", "PKCE base64url option (RFC 7636)");

  const wrongNonce = await j(await req("POST", "/oauth/callback", { body: { code: "c1", state, nonce: "0".repeat(64) } }));
  ok(wrongNonce.status === 400 && wrongNonce.body.error.code === "state_invalid", "callback from another browser refused");
  ok(!(await env.SESSIONS.get("st:" + state)), "state is single-use (deleted after a try)");

  const r2 = await req("GET", "/oauth/start?n=" + n, { origin: null });
  state = new URL(r2.headers.get("Location")).searchParams.get("state");
  const verifier = JSON.parse(await env.SESSIONS.get("st:" + state)).verifier;
  calls.length = 0;
  const cb = await j(await req("POST", "/oauth/callback", { body: { code: "c2", state, nonce } }));
  sid = cb.body.session;
  ok(cb.status === 200 && /^[A-Za-z0-9_-]{40,}$/.test(sid), "callback → opaque session id");
  const tc = calls.find((c) => c.url.endsWith("/v2/oauth/token/"));
  ok(tc && tc.body.client_secret === SECRET && tc.body.code === "c2" && tc.body.grant_type === "authorization_code" && tc.body.code_verifier === verifier && tc.body.redirect_uri === ORIGIN + "/tiktok/", "token exchange: secret, code, verifier, redirect sent to TikTok");
  ok(!JSON.stringify(cb.body).includes("act.ACCESS") && !JSON.stringify(cb.body).includes("rft.") && !JSON.stringify(cb.body).includes(SECRET), "browser gets no token and no secret");
  const replay = await j(await req("POST", "/oauth/callback", { body: { code: "c2", state, nonce } }));
  ok(replay.status === 400 && replay.body.error.code === "state_invalid", "same sign-in cannot be used twice");
  const kvKeys = [...env.SESSIONS.m.keys()].filter((k) => k.startsWith("s:"));
  const raw = env.SESSIONS.m.get(kvKeys[0]);
  ok(kvKeys.length === 1 && !kvKeys[0].includes(sid), "KV key is a hash, not the session id");
  ok(!raw.v.includes("act.") && !raw.v.includes("rft.") && /^v1\./.test(raw.v), "tokens are encrypted in KV");
  ok(raw.ttl > 0 && raw.ttl <= 7 * 24 * 3600, "session record expires (≤ 7 days)");
  ok((await unseal({ ...env, TIKTOK_CLIENT_SECRET: "other" }, sid, raw.v)) === null, "other secret cannot decrypt");
  ok((await unseal(env, "x".repeat(43), raw.v)) === null, "other session id cannot decrypt");
  ok((await unseal(env, sid, await seal(env, sid, { a: 1 }))).a === 1, "seal/unseal round trip");

  const tErr = await req("GET", "/oauth/start?n=" + n, { origin: null });
  const st2 = new URL(tErr.headers.get("Location")).searchParams.get("state");
  next["/v2/oauth/token/"] = { status: 400, body: { error: "invalid_grant", error_description: "Authorization code is expired.", log_id: "L1" } };
  const te = await j(await req("POST", "/oauth/callback", { body: { code: "old", state: st2, nonce } }));
  ok(te.status === 400 && te.body.error.code === "invalid_grant" && te.body.error.message === "Authorization code is expired." && te.body.error.log_id === "L1", "TikTok OAuth error passed on clearly");
}

/* ---------- user, creator info ---------- */
{
  const u = await j(await req("GET", "/user", { sid }));
  ok(u.status === 200 && u.body.display_name === "Lotwise" && /^data:image\/jpeg;base64,/.test(u.body.avatar), "user.info.basic: name + avatar (as data URL, no TikTok request from the browser)");
  ok(!JSON.stringify(u.body).includes("act."), "user: no token in the answer");
  const ua = calls.filter((c) => c.url.includes("/v2/user/info/")).pop();
  ok(ua && /^Bearer act\.ACCESS\d+$/.test(ua.headers.Authorization) && /fields=open_id,avatar_url,display_name/.test(ua.url), "user info request uses the stored token");
  const none = await j(await req("GET", "/user"));
  ok(none.status === 401 && none.body.error.code === "not_connected", "no session → not_connected");
  const fake = await j(await req("GET", "/user", { sid: "A".repeat(43) }));
  ok(fake.status === 401 && fake.body.error.code === "session_expired", "unknown session → session_expired");
  const c = await j(await req("GET", "/creator_info", { sid }));
  ok(c.status === 200 && c.body.creator_nickname === "Lotwise" && c.body.creator_username === "lotwise.app" && c.body.privacy_level_options.length === 3 && c.body.duet_disabled === true && c.body.max_video_post_duration_sec === 600, "creator_info passed on");
  creator.creator_avatar_url = "https://evil.example/x.png";
  const c2 = await j(await req("GET", "/creator_info", { sid }));
  ok(c2.body.creator_avatar === "" && !calls.some((x) => x.url.startsWith("https://evil.example")), "avatar only from TikTok image hosts (no SSRF)");
  creator.creator_avatar_url = "https://p16-sign.tiktokcdn-us.com/a.jpeg";
}

/* ---------- direct post ---------- */
const good = { file: "position-size.mp4", title: "Position size in 3 steps #learning", privacy_level: "SELF_ONLY", allow_comment: true, allow_duet: true, allow_stitch: false, disclose: false, brand_content_toggle: false, brand_organic_toggle: false, music_confirmed: true };
{
  const noMusic = await j(await req("POST", "/post", { sid, body: { ...good, music_confirmed: false } }));
  ok(noMusic.status === 400 && noMusic.body.error.code === "music_confirmation_required", "post needs the Music Usage Confirmation");
  const noPriv = await j(await req("POST", "/post", { sid, body: { ...good, privacy_level: "" } }));
  ok(noPriv.status === 400 && noPriv.body.error.code === "privacy_level_option_mismatch", "post needs a privacy level (no default)");
  const notOffered = await j(await req("POST", "/post", { sid, body: { ...good, privacy_level: "FOLLOWER_OF_CREATOR" } }));
  ok(notOffered.body.error && notOffered.body.error.code === "privacy_level_option_mismatch", "privacy must be one of creator_info's options");
  const bc = await j(await req("POST", "/post", { sid, body: { ...good, disclose: true, brand_content_toggle: true } }));
  ok(bc.status === 400 && bc.body.error.code === "branded_private_conflict", "branded content cannot be private");
  const disc = await j(await req("POST", "/post", { sid, body: { ...good, disclose: true } }));
  ok(disc.status === 400 && disc.body.error.code === "disclosure_incomplete", "disclosure on → yourself / third party must be chosen");
  for (const f of ["../secret.mp4", "x.mov", "https://evil.example/v.mp4", "unknown.mp4", "", null]) {
    const r = await j(await req("POST", "/post", { sid, body: { ...good, file: f } }));
    ok(r.status === 400 && r.body.error.code === "video_not_listed", "only listed own videos: " + f);
  }
  const long = await j(await req("POST", "/post", { sid, body: { ...good, file: "long-short.mp4" } }));
  ok(long.status === 400 && long.body.error.code === "duration_too_long", "video longer than max_video_post_duration_sec refused");
  calls.length = 0;
  const p = await j(await req("POST", "/post", { sid, body: good }));
  const init = calls.find((c) => c.url.endsWith("/v2/post/publish/video/init/"));
  ok(p.status === 200 && p.body.publish_id === "v_pub_1", "post → publish_id");
  ok(init && init.body.source_info.source === "PULL_FROM_URL" && init.body.source_info.video_url === ORIGIN + "/media/tiktok/position-size.mp4", "PULL_FROM_URL from our verified media folder");
  ok(init.body.post_info.title === good.title && init.body.post_info.privacy_level === "SELF_ONLY", "caption + chosen privacy sent");
  ok(init.body.post_info.disable_comment === false && init.body.post_info.disable_duet === true && init.body.post_info.disable_stitch === true, "interactions: chosen ones allowed; creator-disabled duet stays off; unchecked stitch off");
  ok(init.body.post_info.brand_content_toggle === false && init.body.post_info.brand_organic_toggle === false, "no commercial flags unless chosen");
  const pub = await j(await req("POST", "/post", { sid, body: { ...good, privacy_level: "PUBLIC_TO_EVERYONE", disclose: true, brand_content_toggle: true, brand_organic_toggle: true } }));
  const init2 = calls.filter((c) => c.url.endsWith("/v2/post/publish/video/init/")).pop();
  ok(pub.status === 200 && init2.body.post_info.brand_content_toggle === true && init2.body.post_info.brand_organic_toggle === true, "branded content + your brand passed on");
  next["/v2/post/publish/video/init/"] = { status: 403, body: { error: { code: "unaudited_client_can_only_post_to_private_accounts", message: "Please review our integration guidelines", log_id: "L2" } } };
  const un = await j(await req("POST", "/post", { sid, body: good }));
  ok(un.status === 403 && un.body.error.code === "unaudited_client_can_only_post_to_private_accounts" && un.body.error.log_id === "L2", "unaudited error code passed on for the page to explain");
  next["/v2/post/publish/video/init/"] = { status: 403, body: { error: { code: "url_ownership_unverified", message: "x" } } };
  const uo = await j(await req("POST", "/post", { sid, body: good }));
  ok(uo.body.error.code === "url_ownership_unverified", "url_ownership_unverified passed on");
}

/* ---------- draft, status ---------- */
{
  calls.length = 0;
  const d = await j(await req("POST", "/draft", { sid, body: { file: "position-size.mp4" } }));
  const init = calls.find((c) => c.url.endsWith("/v2/post/publish/inbox/video/init/"));
  ok(d.status === 200 && d.body.publish_id === "v_inbox_1" && init.body.source_info.source === "PULL_FROM_URL" && init.body.source_info.video_url === ORIGIN + "/media/tiktok/position-size.mp4", "draft → inbox upload with PULL_FROM_URL");
  for (let i = 0; i < 2; i++) await req("POST", "/draft", { sid, body: { file: "position-size.mp4" } }); // 5 in this hour
  const rl = await j(await req("POST", "/draft", { sid, body: { file: "position-size.mp4" } }));
  ok(rl.status === 429 && rl.body.error.code === "too_many_posts", "own limit: at most 5 posts/uploads per hour per connection");
  const s = await j(await req("POST", "/status", { sid, body: { publish_id: "v_pub_1" } }));
  ok(s.status === 200 && s.body.status === "PUBLISH_COMPLETE" && s.body.post_ids[0] === "123", "status passed on");
  const sb = await j(await req("POST", "/status", { sid, body: { publish_id: "../../x y" } }));
  ok(sb.status === 400, "status: bad publish id refused");
  const big = await j(await req("POST", "/status", { sid, body: { publish_id: "x".repeat(20000) } }));
  ok(big.status === 413, "too large request refused");
}

/* ---------- token refresh ---------- */
{
  const name = [...env.SESSIONS.m.keys()].find((k) => k.startsWith("s:"));
  const s = await unseal(env, sid, env.SESSIONS.m.get(name).v);
  s.access_exp = Date.now() - 1000;
  await env.SESSIONS.put(name, await seal(env, sid, s), { expirationTtl: 3600 });
  calls.length = 0;
  const u = await req("GET", "/user", { sid });
  const rt = calls.find((c) => c.url.endsWith("/v2/oauth/token/"));
  ok(u.status === 200 && rt && rt.body.grant_type === "refresh_token" && rt.body.refresh_token === s.refresh_token, "expired access token is refreshed with the refresh token");
}

/* ---------- scope missing ---------- */
{
  const name = [...env.SESSIONS.m.keys()].find((k) => k.startsWith("s:"));
  const s = await unseal(env, sid, env.SESSIONS.m.get(name).v);
  const s2 = { ...s, scope: "user.info.basic" };
  const sid2 = "B".repeat(43);
  const { default: _w } = await import("../worker/src/index.js");
  await env.SESSIONS.put("s:" + crypto.createHash("sha256").update("lotwise-session:" + sid2).digest("hex"), await seal(env, sid2, s2), { expirationTtl: 3600 });
  const r = await j(await req("POST", "/post", { sid: sid2, body: good }));
  ok(r.status === 403 && r.body.error.code === "scope_not_authorized", "missing video.publish scope explained");
}

/* ---------- disconnect ---------- */
{
  calls.length = 0;
  const d = await j(await req("POST", "/disconnect", { sid }));
  const rv = calls.find((c) => c.url.endsWith("/v2/oauth/revoke/"));
  ok(d.status === 200 && d.body.disconnected && d.body.revoked && rv && rv.body.token && rv.body.client_secret === SECRET, "disconnect revokes the token at TikTok");
  const after = await j(await req("GET", "/user", { sid }));
  ok(after.status === 401, "after disconnect the session is gone");
}

/* ---------- rate limit ---------- */
{
  _resetRateLimit();
  let last;
  for (let i = 0; i < 61; i++) last = await req("GET", "/health", { ip: "9.9.9.9" });
  ok(last.status === 429 && (await last.json()).error.code === "too_many_requests", "rate limit per IP (60/min)");
  ok((await req("GET", "/health", { ip: "8.8.8.8" })).status === 200, "other IP not affected");
  _resetRateLimit();
}

/* ---------- code hygiene ---------- */
{
  const src = fs.readFileSync(path.join(ROOT, "worker", "src", "index.js"), "utf8");
  ok(!/console\./.test(src), "worker writes no logs (no console.*)");
  ok(!/client_secret\s*[:=]\s*["'][^"']+["']/.test(src) && !/TIKTOK_CLIENT_(KEY|SECRET)\s*=\s*["']/.test(src), "no key or secret written in the worker code");
  const toml = fs.readFileSync(path.join(ROOT, "worker", "wrangler.toml"), "utf8");
  ok(!/TIKTOK_CLIENT_(KEY|SECRET)\s*=/.test(toml) && /ALLOWED_ORIGIN = "https:\/\/lotwise-app\.github\.io"/.test(toml) && /REDIRECT_URI = "https:\/\/lotwise-app\.github\.io\/tiktok\/"/.test(toml), "wrangler.toml: no secrets, origin + redirect set");
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "tiktok-worker.yml"), "utf8");
  ok(/workflow_dispatch/.test(wf) && !/\n\s+(push|pull_request|schedule):/.test(wf) && /secrets\.TIKTOK_CLIENT_SECRET/.test(wf) && !/echo[^\n]*TIKTOK_CLIENT_SECRET/.test(wf), "deploy workflow: only by click, secrets from GitHub secrets, never echoed");
  const sh = fs.readFileSync(path.join(ROOT, "worker", "deploy.sh"), "utf8");
  ok(/printf '%s' "\$2" \| node -e/.test(sh) && /put_secret "\$NAME" "\$VAL"/.test(sh) && !/(echo|say) "?\$VAL/.test(sh) && !/set -x/.test(sh), "deploy.sh: secrets go to Cloudflare through stdin, not the command line, never printed");
}

console.log(`\ntiktok worker: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
