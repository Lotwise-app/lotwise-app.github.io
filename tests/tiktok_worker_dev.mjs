/**
 * Test harness: runs the real worker code (worker/src/index.js) as a local HTTP server with an in-memory KV
 * and a fake TikTok API, so the browser test can walk the whole /tiktok/ flow without TikTok or Cloudflare.
 * Usage: node tests/tiktok_worker_dev.mjs <port> <pageOrigin>
 *   GET  /__test/calls      → the fake TikTok calls so far (secrets masked)
 *   POST /__test/next       → {"path": "/v2/…", "status": 403, "body": {…}} one-shot answer for the next call to that path
 */
import http from "node:http";
import worker from "../worker/src/index.js";

const port = Number(process.argv[2] || 8788);
const origin = process.argv[3] || "http://127.0.0.1:8805";
const kv = new Map();
const env = {
  TIKTOK_CLIENT_KEY: "test-client-key", TIKTOK_CLIENT_SECRET: "test-client-secret",
  ALLOWED_ORIGIN: origin, REDIRECT_URI: origin + "/tiktok/", MEDIA_PREFIX: origin + "/media/tiktok/", PKCE: "hex",
  SESSIONS: {
    async get(k) { const e = kv.get(k); return e && (!e.exp || Date.now() < e.exp) ? e.v : null; },
    async put(k, v, o = {}) { kv.set(k, { v, exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0 }); },
    async delete(k) { kv.delete(k); },
  },
};

const calls = [];
const next = {};
const realFetch = globalThis.fetch;
const AVATAR = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const res = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  const u = new URL(url);
  if (u.origin === origin) return realFetch(url); // our own videos.json
  if (u.hostname === "p16-sign.tiktokcdn-us.com") return new Response(Buffer.from(AVATAR, "base64"), { headers: { "Content-Type": "image/png" } });
  if (u.hostname !== "open.tiktokapis.com") return res({ error: { code: "blocked_in_test" } }, 599);
  let body = null;
  if (init.body) {
    body = /x-www-form-urlencoded/.test((init.headers || {})["Content-Type"] || "") ? Object.fromEntries(new URLSearchParams(init.body)) : JSON.parse(init.body);
  }
  const safe = body ? { ...body } : null;
  if (safe && safe.client_secret) safe.client_secret = safe.client_secret === env.TIKTOK_CLIENT_SECRET ? "<secret ok>" : "<wrong>";
  calls.push({ path: u.pathname, auth: !!(init.headers || {}).Authorization, body: safe });
  if (next[u.pathname]) { const r = next[u.pathname]; delete next[u.pathname]; return res(r.body, r.status || 200); }
  switch (u.pathname) {
    case "/v2/oauth/token/": return res({ access_token: "act.test", refresh_token: "rft.test", open_id: "oid", scope: "user.info.basic,video.publish,video.upload", expires_in: 86400, refresh_expires_in: 31536000 });
    case "/v2/oauth/revoke/": return res({});
    case "/v2/user/info/": return res({ data: { user: { display_name: "Lotwise Test", avatar_url: "https://p16-sign.tiktokcdn-us.com/avatar.png" } }, error: { code: "ok" } });
    case "/v2/post/publish/creator_info/query/": return res({ data: { creator_nickname: "Lotwise Test", creator_username: "lotwise.test", creator_avatar_url: "https://p16-sign.tiktokcdn-us.com/avatar.png",
      privacy_level_options: ["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "SELF_ONLY"], comment_disabled: false, duet_disabled: true, stitch_disabled: false, max_video_post_duration_sec: 600 }, error: { code: "ok" } });
    case "/v2/post/publish/video/init/": return res({ data: { publish_id: "p_direct_1" }, error: { code: "ok" } });
    case "/v2/post/publish/inbox/video/init/": return res({ data: { publish_id: "p_inbox_1" }, error: { code: "ok" } });
    case "/v2/post/publish/status/fetch/":
      return res({ data: { status: body && body.publish_id === "p_inbox_1" ? "SEND_TO_USER_INBOX" : "PUBLISH_COMPLETE", publicaly_available_post_id: [] }, error: { code: "ok" } });
  }
  return res({ error: { code: "not_found" } }, 404);
};

http.createServer(async (req, out) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = Buffer.concat(chunks);
  if (req.url === "/__test/calls") { out.writeHead(200, { "Content-Type": "application/json" }); out.end(JSON.stringify(calls)); return; }
  if (req.url === "/__test/next") { const o = JSON.parse(body.toString() || "{}"); next[o.path] = o; out.writeHead(204); out.end(); return; }
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string") headers.set(k, v);
  const r = await worker.fetch(new Request("https://lotwise-tiktok-test.workers.dev" + req.url, {
    method: req.method, headers, body: ["GET", "HEAD", "OPTIONS"].includes(req.method) ? undefined : body,
  }), env);
  const h = {};
  r.headers.forEach((v, k) => { h[k] = v; });
  out.writeHead(r.status, h);
  out.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, "127.0.0.1", () => process.stdout.write("ready " + port + "\n"));
