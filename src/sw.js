/* Lotwise service worker – cache app shell; never cache market-data APIs. */
var CACHE = "lotwise-v5.3.0";
var PRECACHE = [
  "/",
  "/index.html",
  "/calculator/",
  "/calculator/index.html",
  "/trade/",
  "/trade/index.html",
  "/journal/",
  "/journal/index.html",
  "/learn/",
  "/learn/index.html",
  "/learn/1/",
  "/learn/1/index.html",
  "/learn/2/",
  "/learn/2/index.html",
  "/learn/3/",
  "/learn/3/index.html",
  "/learn/4/",
  "/learn/4/index.html",
  "/learn/5/",
  "/learn/5/index.html",
  "/learn/6/",
  "/learn/6/index.html",
  "/learn/7/",
  "/learn/7/index.html",
  "/learn/8/",
  "/learn/8/index.html",
  "/learn/9/",
  "/learn/9/index.html",
  "/learn/10/",
  "/learn/10/index.html",
  "/learn/patterns/",
  "/learn/patterns/index.html",
  "/learn/course-data.js",
  "/learn/learn-app.js",
  "/learn/academy-ex.js",
  "/learn/academy-data.js",
  "/learn/academy.css",
  "/markets/",
  "/markets/index.html",
  "/news.js",
  "/news/index.html",
  "/news/",
  "/about/",
  "/about/index.html",
  "/faq/",
  "/faq/index.html",
  "/storage/",
  "/storage/index.html",
  "/legal/",
  "/legal/index.html",
  "/kontakt/",
  "/kontakt/index.html",
  "/teacher/",
  "/teacher/index.html",
  "/teacher/teacher-app.js",
  "/teacher-core.js",
  "/trade/task-mode.js",
  "/vendor/qrcode.js",
  "/pro/",
  "/pro/index.html",
  "/pro/pro-app.js",
  "/pro-i18n.js",
  "/pro-math.js",
  "/pro-data.js",
  "/pro-charts.js",
  "/pro-calc.js",
  "/pro-calc-ui.js",
  "/pro-journal.js",
  "/journal/pro-journal-ui.js",
  "/trade/draw-core.js",
  "/trade/draw-i18n.js",
  "/trade/chart-tools.js",
  "/trade/sd-exercise.js",
  "/trade/sd-overlay.js",
  "/trade/chart-read-i18n.js",
  "/trade/orders-i18n.js",
  "/trade/chart-read-ui.js",
  "/lotwise-guide-i18n.js",
  "/lotwise-guide-core.js",
  "/lotwise-guide.js",
  "/search-data.js",
  "/datenschutz/",
  "/datenschutz/index.html",
  "/brokers/",
  "/brokers/index.html",
  "/brokers-data.js",
  "/brokers-page.js",
  "/provider-status.js",
  "/cfd-math.js",
  "/cfd-i18n.js",
  "/cfd-calc-ui.js",
  "/refdata.js",
  "/chart-touch.js",
  "/trade/chart-mobile.js",
  "/engine.js",
  "/paper.js",
  "/migrate.js",
  "/journal.js",
  "/journal-dash.js",
  "/learn-math.js",
  "/chart-read.js",
  "/chart-clean.js",
  "/trade-card.js",
  "/lotwise-stats.js",
  "/smc.js",
  "/orderflow.js",
  "/orderflow-feeds.js",
  "/trade/orderflow-i18n.js",
  "/trade/orderflow-ui.js",
  "/candle-patterns.js",
  "/chart-patterns.js",
  "/daytrade.js",
  "/candle-rules-i18n.js",
  "/pattern-i18n.js",
  "/learn/pattern-lib-i18n.js",
  "/learn/pattern-lessons.js",
  "/learn/pattern-lib.js",
  "/learn/pattern-practice.js",
  "/learn/examples-core.js",
  "/learn/examples-ui.js",
  "/symbols-core.js",
  "/symbols-ui.js",
  "/symbols-page.js",
  "/symbols-journal.js",
  "/trade/patterns-i18n.js",
  "/trade/patterns-ui.js",
  "/trade/chart-clean-i18n.js",
  "/trade/chart-clean-ui.js",
  "/learn-figs.js",
  "/learn-quiz-figs.js",
  "/markets-math.js",
  "/calendar-data.js",
  "/markets.js",
  "/lotwise-config.js",
  "/lotwise-chat.js",
  "/lotwise-pwa.js",
  "/help-data.js",
  "/lotwise-help.js",
  "/lotwise-lang.js",
  "/lotwise-currency.js",
  "/lotwise-native.js",
  "/glossary.js",
  "/lotwise-fonts.css",
  "/lotwise-rtl.css",
  "/lotwise-chrome.css",
  "/lotwise-theme.css",
  "/lotwise-nav.js",
  "/lotwise-state.js",
  "/lotwise-terms.js",
  "/knowledge-terms.js",
  "/knowledge-calc.js",
  "/knowledge-app.js",
  "/knowledge/",
  "/knowledge/index.html",
  "/knowledge/knowledge.css",
  "/fonts/NotoSans-Regular.woff2",
  "/fonts/NotoSans-Cyrillic.woff2",
  "/fonts/NotoSansArabic-Regular.woff2",
  "/manifest.webmanifest",
  "/img/lotwise.png",
  "/img/icon-192.png",
  "/img/icon-512.png",
  "/img/icon-512-maskable.png",
  "/img/apple-touch-icon.png",
  "/img/favicon.svg",
  "/img/favicon-32.png"
];

var MARKET_HOSTS = [
  "fapi.binance.com",
  "data-api.binance.vision",
  "api.frankfurter.dev",
  "api.frankfurter.app",
  "fstream.binance.com",
  "www.okx.com",
  "ws.okx.com",
  "api.bybit.com",
  "stream.bybit.com",
  "api.bitget.com",
  "ws.bitget.com",
  "api.gateio.ws",
  "fx-ws.gateio.ws",
  "contract.mexc.com",
  "open-api.bingx.com",
  "open-api-swap.bingx.com",
  "api.hyperliquid.xyz",
  "api.kraken.com",
  "ws.kraken.com",
  "embed.tawk.to",
  "cdn.jsdelivr.net"
];

function isMarket(url) {
  try {
    var u = new URL(url);
    return MARKET_HOSTS.some(function (h) { return u.hostname === h || u.hostname.endsWith("." + h); });
  } catch (e) { return false; }
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE.map(function (p) { return new Request(p, { cache: "reload" }); })).catch(function () {
        return Promise.all(PRECACHE.map(function (p) {
          return cache.add(p).catch(function () { return null; });
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  if (isMarket(req.url)) return; // network only – never cache market data
  var origin;
  try { origin = new URL(req.url).origin; } catch (e) { return; }
  if (origin !== self.location.origin) return; // third-party requests bypass the worker and are never cached

  // v4.1.0: daily data files (pairs, coin infos, news, macro, examples) bypass the worker – always fresh from the network,
  // never an old cached copy (the pages say "Daten gerade nicht verfügbar" when a file can not be loaded)
  if (new URL(req.url).pathname.indexOf("/data/") === 0) return;
  // v5.1.1: the TikTok sign-in page carries a one-time code in its address – never cached, always straight from the network
  if (new URL(req.url).pathname.indexOf("/tiktok-callback") === 0) return;
  // v5.2.0: the TikTok poster page and its videos always come from the network (sign-in codes, fresh list, video range requests)
  if (new URL(req.url).pathname.indexOf("/tiktok/") === 0 || new URL(req.url).pathname.indexOf("/media/") === 0) return;
  event.respondWith(
    caches.match(req).then(function (cached) {
      function network() {
        return fetch(req).then(function (res) {
          if (res && res.ok && res.type === "basic") {
            var copy = res.clone();
            caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        }).catch(function () {
          return cached || caches.match(req, { ignoreSearch: true });
        });
      }
      if (cached) {
        network(); // refresh in background
        return cached;
      }
      return caches.match(req, { ignoreSearch: true }).then(function (loose) {
        if (loose) {
          network();
          return loose;
        }
        return network();
      });
    })
  );
});
