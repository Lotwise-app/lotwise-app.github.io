// v3.7.0 (A8): every outbound link of the brokers page and its data is a plain source link –
// no affiliate, referral, partner or tracking parameters. If one is ever added, this test fails,
// and the page text "No advertising or affiliate links" would have to change first.
import fs from "node:fs";
const files = ["src/brokers-data.js", "src/brokers-page.js", "src/brokers/index.html", "src/cfd-i18n.js", "src/refdata.js"];
const BAD = /([?&](ref|refid|ref_id|aff|aff_id|affiliate|partner|partnerid|pid|invite|invitecode|inviteCode|promo|promocode|campaign|clickid|gclid|fbclid|irclickid|mc_cid)=|[?&]utm_[a-z]+=|\/(ref|invite|referral|join)\/[A-Za-z0-9]{4,})/i;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL " + m); } };
let n = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const urls = fs.readFileSync(f, "utf8").match(/https?:\/\/[^\s"'<>)\\]+/g) || [];
  for (const u of urls) { n++; ok(!BAD.test(u), `${f}: link without affiliate/tracking code: ${u}`); }
}
ok(n > 20, `links checked (${n})`);
const html = fs.readFileSync("src/brokers/index.html", "utf8");
ok((html.match(/noAffText:/g) || []).length === 7, "the 'no advertising / affiliate links' note exists in 7 languages");
ok(/id="noAffLinks"/.test(html), "the note is shown on the page");
console.log(`no_affiliate_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
