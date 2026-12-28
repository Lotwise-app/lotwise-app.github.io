// Tests for worker/deploy.sh against a fake Cloudflare API and a fake wrangler (no network, no real keys).
import http from "node:http";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

let ok = 0, fail = 0;
const check = (c, m) => { console.log((c ? "OK   " : "FAIL ") + m); c ? ok++ : fail++; };
const ACC = "0123456789abcdef0123456789abcdef";
const TOKEN = "cf-test-token-123";

function fakeCf(state) {
  return http.createServer((req, res) => {
    let body = "";
    req.on("data", (d) => (body += d)).on("end", () => {
      state.calls.push({ m: req.method, u: req.url, auth: req.headers.authorization, body });
      const send = (code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
      const okR = (result) => send(200, { success: true, errors: [], result });
      const err = (code, c, msg) => send(code, { success: false, errors: [{ code: c, message: msg }], result: null });
      const u = req.url.replace(/\?.*/, "");
      if (req.headers.authorization !== "Bearer " + state.token) return err(400, 1000, "Invalid API Token");
      if (u === "/user/tokens/verify") return okR({ status: "active" });
      if (u === `/accounts/${state.acc}`) return okR({ name: "Test account" });
      if (u.startsWith("/accounts/") && !u.startsWith(`/accounts/${state.acc}`)) return err(403, 9109, "Unauthorized to access requested resource");
      if (u.endsWith("/workers/subdomain") && req.method === "GET") return state.sub ? okR({ subdomain: state.sub }) : err(404, 10007, "workers.api.error.not_found");
      if (u.endsWith("/workers/subdomain") && req.method === "PUT") {
        const want = JSON.parse(body).subdomain;
        if (state.taken.includes(want) || state.taken.includes("*")) return err(409, 10036, "subdomain unavailable");
        state.sub = want; return okR({ subdomain: want });
      }
      if (u.endsWith("/storage/kv/namespaces") && req.method === "GET") return state.kvForbidden ? err(403, 10000, "Authentication error") : okR(state.kv);
      if (u.endsWith("/storage/kv/namespaces") && req.method === "POST") { const n = { id: "a".repeat(32), title: JSON.parse(body).title }; state.kv.push(n); return okR(n); }
      if (u.endsWith("/workers/scripts/lotwise-tiktok/secrets") && req.method === "PUT") { state.secrets[JSON.parse(body).name] = JSON.parse(body).text; return okR({}); }
      err(404, 7003, "no route " + u);
    });
  });
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lwdeploy-"));
// deploy.sh checks for Node >= 22.19 (wrangler needs it); the CI runs this test on Node 20, so the version is set per case
const fakeNode = (v) => { const f = path.join(dir, `node-${v}.cjs`); fs.writeFileSync(f, `Object.defineProperty(process, "versions", { value: { ...process.versions, node: "${v}" } });`); return "--require " + f; };
const wr = path.join(dir, "wrangler.sh");
fs.writeFileSync(wr, `#!/usr/bin/env bash
cfg="$3"; grep -q '^id = "[0-9a-f]\\{32\\}"' "$cfg" || { echo "KV id missing"; exit 1; }
[ "\${FAKE_WRANGLER_FAIL:-}" = 1 ] && { echo "✘ [ERROR] A request to the Cloudflare API failed. Authentication error [code: 10000]"; exit 1; }
echo "Uploaded lotwise-tiktok"; echo "Deployed lotwise-tiktok triggers"; echo "  https://lotwise-tiktok.example.workers.dev"
`);
fs.chmodSync(wr, 0o755);

async function run(name, state, env, args = ["--ci"]) {
  state = { calls: [], token: TOKEN, acc: ACC, sub: "", taken: [], kv: [], secrets: {}, ...state };
  const srv = fakeCf(state);
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const summary = path.join(dir, name + ".md"); fs.writeFileSync(summary, "");
  const out = await new Promise((resolve) => {
    // async spawn so the fake API keeps answering
    import("node:child_process").then(({ spawn }) => {
      const p = spawn("bash", ["worker/deploy.sh", ...args], {
        env: { PATH: process.env.PATH, HOME: dir, CF_API: `http://127.0.0.1:${srv.address().port}`, WRANGLER: wr, GITHUB_STEP_SUMMARY: summary, NODE_OPTIONS: fakeNode("22.19.0"),
          CLOUDFLARE_API_TOKEN: TOKEN + "\n", CLOUDFLARE_ACCOUNT_ID: " " + ACC + "\r\n", TIKTOK_CLIENT_KEY: "sbawtestkey\n", TIKTOK_CLIENT_SECRET: "  secretvalue42 \n", ...env },
      });
      let o = ""; p.stdout.on("data", (d) => (o += d)); p.stderr.on("data", (d) => (o += d));
      p.on("close", (code) => resolve({ code, o }));
    });
  });
  srv.close();
  return { ...out, state, summary: fs.readFileSync(summary, "utf8") };
}
// "::add-mask::" lines are GitHub commands that hide a value in the log – GitHub never shows them
const noSecrets = (o) => !/cf-test-token-123|sbawtestkey|secretvalue42/.test(o.split("\n").filter((l) => !l.startsWith("::add-mask::")).join("\n"));

// 1 – fresh account: no subdomain ("lotwise" taken), no KV; values with trailing newlines/spaces
let r = await run("fresh", { taken: ["lotwise"] });
check(r.o.split("\n").filter((l) => l.startsWith("::add-mask::")).length === 3, "CI: token, client key and client secret are masked in the GitHub log");
check(r.code === 0, "fresh account: deploy succeeds (" + r.code + ")\n" + (r.code ? r.o : ""));
check(r.state.sub === "lotwise-app", "workers.dev subdomain created automatically, next name tried when taken");
check(r.state.kv.length === 1 && r.state.kv[0].title === "lotwise-tiktok-sessions", "KV namespace created");
check(r.state.secrets.TIKTOK_CLIENT_KEY === "sbawtestkey" && r.state.secrets.TIKTOK_CLIENT_SECRET === "secretvalue42", "secrets trimmed (spaces/newlines removed) and stored");
check(r.state.calls.every((c) => c.auth === "Bearer " + TOKEN), "API token trimmed before use");
check(/Helfer-Adresse: https:\/\/lotwise-tiktok\.lotwise-app\.workers\.dev/.test(r.o) && /lotwise-app\.workers\.dev/.test(r.summary), "prints the workers.dev address (log + job summary)");
check(noSecrets(r.o) && noSecrets(r.summary), "no secret value in the output");

// 2 – existing setup: reused, nothing created
r = await run("existing", { sub: "lotwise", kv: [{ id: "b".repeat(32), title: "lotwise-tiktok-sessions" }] });
check(r.code === 0 && !r.state.calls.some((c) => c.m === "PUT" && c.u.endsWith("/subdomain")) && !r.state.calls.some((c) => c.m === "POST"), "existing subdomain and KV are reused");

// 3 – error cases: always a German message with step, reason and what to do
const errCase = async (name, state, env, step, re) => {
  const x = await run(name, state, env);
  check(x.code === 1 && x.o.includes(`FEHLER im Schritt „${step}`) && /Warum:/.test(x.o) && /Was tun:/.test(x.o) && re.test(x.o) && x.o.includes("::error"),
    `${name}: clear German error in step „${step}“` + (x.code === 1 ? "" : " – exit " + x.code + "\n" + x.o));
  check(noSecrets(x.o) && noSecrets(x.summary), `${name}: no secret value in the output`);
  check(/Helfer nicht hochgeladen/.test(x.summary), `${name}: reason also in the job summary`);
};
await errCase("wrong token", { token: "other" }, {}, "2/7", /Edit Cloudflare Workers/);
await errCase("wrong account id", { acc: "f".repeat(32) }, {}, "3/7", /Account ID/);
await errCase("account id format", {}, { CLOUDFLARE_ACCOUNT_ID: "me@example.com" }, "1/7", /32 Zeichen/);
await errCase("empty token", {}, { CLOUDFLARE_API_TOKEN: "\n" }, "1/7", /CLOUDFLARE_API_TOKEN/);
await errCase("empty tiktok key", {}, { TIKTOK_CLIENT_KEY: " " }, "1/7", /Sandbox/);
await errCase("all subdomains taken", { taken: ["*"], sub: "" }, {}, "4/7", /Subdomain/);
await errCase("kv forbidden", { sub: "x", kvForbidden: true }, {}, "5/7", /Workers KV/);
await errCase("wrangler fails", { sub: "x" }, { FAKE_WRANGLER_FAIL: "1" }, "6/7", /Token mit der Vorlage/);
await errCase("node too old for wrangler", {}, { NODE_OPTIONS: fakeNode("20.20.2") }, "1/7", /mindestens Node\.js 22\.19/);
await errCase("node 22.18 still too old", {}, { NODE_OPTIONS: fakeNode("22.18.0") }, "1/7", /Node\.js 22\.18\.0 ist zu alt/);
await errCase("api unreachable", {}, { CF_API: "http://127.0.0.1:9" }, "2/7", /nicht erreichbar/);

const wf = fs.readFileSync(new URL("../.github/workflows/tiktok-worker.yml", import.meta.url), "utf8");
const wv = Number((wf.match(/node-version:\s*"(\d+)"/) || [])[1]);
check(wv >= 22, `deploy workflow uses Node.js ${wv} (wrangler needs >= 22.19)`);

fs.rmSync(dir, { recursive: true, force: true });
console.log(`\ntiktok deploy: ${ok} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
