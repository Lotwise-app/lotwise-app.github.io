/* Generated from src/ – do not edit, run npm run build */
var LotwiseBrokers = (function() {
  "use strict";
  var VERSION = "2026-12-11.1";
  var CHECKED = "2026-12-11";
  var SYMBOLS = [
    { id: "EURUSD", group: "fx", major: true, base: "EUR", quote: "USD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "EURUSD", ws: "EUR/USD" } },
    { id: "GBPUSD", group: "fx", major: true, base: "GBP", quote: "USD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "GBPUSD", ws: "GBP/USD" } },
    { id: "USDJPY", group: "fx", major: true, base: "USD", quote: "JPY", digits: 3, pip: "0.01", ref: { src: "kraken", code: "USDJPY", ws: "USD/JPY" } },
    { id: "USDCHF", group: "fx", major: true, base: "USD", quote: "CHF", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "USDCHF", ws: "USD/CHF" } },
    { id: "USDCAD", group: "fx", major: true, base: "USD", quote: "CAD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "USDCAD", ws: "USD/CAD" } },
    { id: "AUDUSD", group: "fx", major: false, base: "AUD", quote: "USD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "AUDUSD", ws: "AUD/USD" } },
    { id: "EURGBP", group: "fx", major: true, base: "EUR", quote: "GBP", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "EURGBP", ws: "EUR/GBP" } },
    { id: "EURJPY", group: "fx", major: true, base: "EUR", quote: "JPY", digits: 3, pip: "0.01", ref: { src: "kraken", code: "EURJPY", ws: "EUR/JPY" } },
    { id: "EURCHF", group: "fx", major: true, base: "EUR", quote: "CHF", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "EURCHF", ws: "EUR/CHF" } },
    { id: "EURAUD", group: "fx", major: false, base: "EUR", quote: "AUD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "EURAUD", ws: "EUR/AUD" } },
    { id: "EURCAD", group: "fx", major: true, base: "EUR", quote: "CAD", digits: 5, pip: "0.0001", ref: { src: "kraken", code: "EURCAD", ws: "EUR/CAD" } },
    { id: "AUDJPY", group: "fx", major: false, base: "AUD", quote: "JPY", digits: 3, pip: "0.01", ref: { src: "kraken", code: "AUDJPY", ws: "AUD/JPY" } },
    { id: "XAUUSD", group: "metals", sub: "gold", base: "XAU", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:GOLD" } },
    { id: "XAGUSD", group: "metals", sub: "silver", base: "XAG", quote: "USD", digits: 3, ref: { src: "hlxyz", code: "xyz:SILVER" } },
    { id: "USOIL", group: "energy", sub: "wti", base: "WTI", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:CL" } },
    { id: "UKOIL", group: "energy", sub: "brent", base: "BRENT", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:BRENTOIL" } },
    { id: "US500", group: "indices", sub: "sp500", base: "US500", quote: "USD", digits: 1, ref: { src: "hlxyz", code: "xyz:SP500" } },
    { id: "NAS100", group: "indices", sub: "nas100", base: "NAS100", quote: "USD", digits: 1, ref: { src: "hlxyz", code: "xyz:XYZ100", proxy: true } },
    { id: "JP225", group: "indices", sub: "jp225", base: "JP225", quote: "JPY", digits: 0, ref: { src: "hlxyz", code: "xyz:JP225" } },
    { id: "AAPL", group: "stocks", name: "Apple", base: "AAPL", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:AAPL" } },
    { id: "TSLA", group: "stocks", name: "Tesla", base: "TSLA", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:TSLA" } },
    { id: "NVDA", group: "stocks", name: "NVIDIA", base: "NVDA", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:NVDA" } },
    { id: "MSFT", group: "stocks", name: "Microsoft", base: "MSFT", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:MSFT" } },
    { id: "AMZN", group: "stocks", name: "Amazon", base: "AMZN", quote: "USD", digits: 2, ref: { src: "hlxyz", code: "xyz:AMZN" } }
  ];
  var MISSING = ["US30", "GER40", "UK100"];
  var GROUPS = ["fx", "metals", "energy", "indices", "stocks"];
  var COMMON_HOURS = {
    fx: { tz: "ny", basis: "common", days: { 0: [["17:00", "24:00"]], 1: [["00:00", "24:00"]], 2: [["00:00", "24:00"]], 3: [["00:00", "24:00"]], 4: [["00:00", "24:00"]], 5: [["00:00", "17:00"]] } },
    metals: { tz: "ny", basis: "common", days: { 0: [["18:00", "24:00"]], 1: [["00:00", "17:00"], ["18:00", "24:00"]], 2: [["00:00", "17:00"], ["18:00", "24:00"]], 3: [["00:00", "17:00"], ["18:00", "24:00"]], 4: [["00:00", "17:00"], ["18:00", "24:00"]], 5: [["00:00", "17:00"]] } },
    energy: { tz: "ny", basis: "common", days: { 0: [["18:00", "24:00"]], 1: [["00:00", "17:00"], ["18:00", "24:00"]], 2: [["00:00", "17:00"], ["18:00", "24:00"]], 3: [["00:00", "17:00"], ["18:00", "24:00"]], 4: [["00:00", "17:00"], ["18:00", "24:00"]], 5: [["00:00", "17:00"]] } },
    indices: { tz: "ny", basis: "common", days: { 0: [["18:00", "24:00"]], 1: [["00:00", "17:00"], ["18:00", "24:00"]], 2: [["00:00", "17:00"], ["18:00", "24:00"]], 3: [["00:00", "17:00"], ["18:00", "24:00"]], 4: [["00:00", "17:00"], ["18:00", "24:00"]], 5: [["00:00", "17:00"]] } },
    stocks: { tz: "ny", basis: "exchange", days: { 1: [["09:30", "16:00"]], 2: [["09:30", "16:00"]], 3: [["09:30", "16:00"]], 4: [["09:30", "16:00"]], 5: [["09:30", "16:00"]] } }
  };
  var COMMON = {
    fx: { contract: "100000", minLot: "0.01", step: "0.01" },
    metals: { contract: { gold: "100", silver: "5000" }, minLot: "0.01", step: "0.01" },
    energy: { contract: "1000", minLot: "0.01", step: "0.01" },
    indices: { contract: "1", minLot: "0.1", step: "0.1" },
    stocks: { contract: "1", minLot: "1", step: "1" }
  };
  var ESMA = {
    s: "esma",
    caps: { fxMajor: "30", fxMinor: "20", gold: "20", indexMajor: "20", commodity: "10", stocks: "5" }
  };
  var SOURCES = {
    esma: { url: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors", title: "ESMA \u2013 restrictions on CFDs for retail investors", checked: CHECKED },
    ic_acc: { url: "https://www.icmarkets.com/global/en/trading-accounts/overview", title: "IC Markets \u2013 account types", checked: CHECKED },
    ic_fx: { url: "https://www.icmarkets.com/global/en/trading-markets/forex", title: "IC Markets \u2013 forex", checked: CHECKED },
    ic_idx: { url: "https://www.icmarkets.com/global/en/trading-markets/indices", title: "IC Markets \u2013 index CFDs (spread table)", checked: CHECKED },
    ic_stk: { url: "https://www.icmarkets.com/global/en/trading-markets/stocks", title: "IC Markets \u2013 stock CFDs", checked: CHECKED },
    ic_hours: { url: "https://www.icmarkets.com/global/en/trading-pricing/trading-hours", title: "IC Markets \u2013 trading hours (server time GMT+2 / GMT+3)", checked: CHECKED },
    pp_acc: { url: "https://pepperstone.com/en/trading/trading-accounts/", title: "Pepperstone \u2013 Standard and Razor accounts", checked: CHECKED },
    pp_pip: { url: "https://pepperstone.com/en-eu/learn-to-trade/trading-guides/what-is-pip-value/", title: "Pepperstone \u2013 pip values", checked: CHECKED },
    pp_cc: { url: "https://eu-assets.contentstack.com/v3/assets/bltaec35894448c7261/blte28195566b68f02b/Pepperstone%20EU%20Limited_%20Cost%20and%20Charges", title: "Pepperstone EU \u2013 costs and charges", checked: CHECKED },
    vt_comm: { url: "https://get.vtmarkets.help/hc/en-us/articles/37317570987545-How-are-trading-commissions-charged-on-VT-Markets", title: "VT Markets \u2013 how commissions are charged", checked: CHECKED },
    vt_diff: { url: "https://get.vtmarkets.help/hc/en-us/articles/52131184894617-What-s-the-difference-between-Standard-STP-and-the-RAW-ECN-Account", title: "VT Markets \u2013 Standard STP vs RAW ECN", checked: CHECKED },
    vt_open: { url: "https://www.vtmarkets.com/en-latam/faq/how-to-open-a-live-trading-account-with-vt-markets/", title: "VT Markets \u2013 account types table", checked: CHECKED },
    vt_gold: { url: "https://www.vtmarkets.com/en-eu/discover/gold-trading-account/", title: "VT Markets \u2013 gold trading account", checked: CHECKED },
    ex_types: { url: "https://get.exness.help/hc/en-us/articles/360013782240-Trading-account-types", title: "Exness \u2013 trading account types", checked: CHECKED },
    ex_std: { url: "https://www.exness.com/standard-accounts/", title: "Exness \u2013 Standard account", checked: CHECKED },
    ex_fx: { url: "https://get.exness.help/hc/en-us/articles/17854278192284-Forex", title: "Exness \u2013 forex contract specifications", checked: CHECKED },
    ex_com: { url: "https://get.exness.help/hc/en-us/articles/17854173039388-Commodities", title: "Exness \u2013 commodities (metals) specifications", checked: CHECKED },
    ex_idx: { url: "https://get.exness.help/hc/en-us/articles/17854383867548-Indices", title: "Exness \u2013 index specifications", checked: CHECKED },
    ex_terms: { url: "https://get.exness.help/hc/en-us/articles/360014740179-Common-trading-terms", title: "Exness \u2013 lot and contract size", checked: CHECKED },
    fp_types: { url: "https://www.fpmarkets.com/account-types/forex-account-types/", title: "FP Markets \u2013 Standard and Raw accounts", checked: CHECKED },
    fp_eu: { url: "https://www.fpmarkets.eu/forex/spreads/", title: "FP Markets EU \u2013 commissions and typical spreads", checked: CHECKED },
    xm_uk: { url: "https://www.xm.com/assets/pdf/new/docs/XMUK-costs-and-charges.pdf", title: "XM UK \u2013 costs and charges (PDF)", checked: CHECKED },
    xm_acc: { url: "https://www.xm.com/account-types", title: "XM \u2013 account types", checked: CHECKED }
  };
  var NV_PAGE = "not stated on the broker pages we could read";
  var NV_THIRD = "only third-party pages state this value";
  var BROKERS = [
    {
      id: "icmarkets",
      name: "IC Markets",
      entity: "Raw Trading Ltd (IC Markets Global, Seychelles FSA)",
      accounts: [
        {
          id: "standard",
          name: "Standard",
          beginner: true,
          comm: { fx: { v: "0", s: "ic_acc" }, metals: { v: "0", s: "ic_acc" }, energy: { v: "0", s: "ic_acc" }, indices: { v: "0", s: "ic_acc" }, stocks: { v: null, nv: NV_PAGE } }
        },
        {
          id: "raw",
          name: "Raw Spread",
          comm: { fx: { v: "3.5", ccy: "USD", s: "ic_acc" }, metals: { v: "3.5", ccy: "USD", s: "ic_acc" }, energy: { v: null, nv: NV_PAGE }, indices: { v: "0", s: "ic_idx" }, stocks: { v: null, nv: NV_PAGE } }
        }
      ],
      currencies: { v: null, nv: NV_PAGE },
      leverage: { v: "5000", s: "ic_acc", note: "dynamic" },
      stopOut: { v: "50", s: "ic_acc" },
      grp: {
        fx: {
          contract: { v: "100000", s: "ic_fx" },
          minLot: { v: "0.01", s: "ic_acc" },
          step: { v: "0.01", nv: NV_PAGE },
          hours: { s: "ic_hours", tz: "server", days: { 1: [["00:01", "23:59"]], 2: [["00:01", "23:59"]], 3: [["00:01", "23:59"]], 4: [["00:01", "23:59"]], 5: [["00:01", "23:57"]] } }
        },
        metals: {
          contract: { v: null, nv: NV_THIRD },
          minLot: { v: "0.01", nv: NV_THIRD },
          step: { v: "0.01", nv: NV_PAGE },
          hours: { s: "ic_hours", tz: "server", days: { 1: [["01:02", "23:59"]], 2: [["01:02", "23:59"]], 3: [["01:02", "23:59"]], 4: [["01:02", "23:59"]], 5: [["01:02", "23:57"]] } }
        },
        energy: {
          contract: { v: null, nv: NV_PAGE },
          minLot: { v: null, nv: NV_PAGE },
          step: { v: null, nv: NV_PAGE },
          hours: { s: "ic_hours", tz: "server", days: { 1: [["01:00", "23:59"]], 2: [["01:00", "23:59"]], 3: [["01:00", "23:59"]], 4: [["01:00", "23:59"]], 5: [["01:00", "23:57"]] } }
        },
        indices: {
          contract: { v: null, nv: NV_THIRD },
          minLot: { v: null, nv: NV_THIRD },
          step: { v: null, nv: NV_THIRD },
          hours: { s: "ic_hours", tz: "server", days: { 1: [["01:00", "23:59"]], 2: [["01:00", "23:59"]], 3: [["01:00", "23:59"]], 4: [["01:00", "23:59"]], 5: [["01:00", "23:55"]] } }
        },
        stocks: { contract: { v: "1", s: "ic_stk" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {
        EURUSD: { spread: { standard: { v: "0.8", kind: "from", s: "ic_acc" }, raw: { v: "0.1", kind: "avg", s: "ic_acc" } } },
        USOIL: { alias: "XTIUSD" },
        UKOIL: {
          alias: "XBRUSD",
          hours: { s: "ic_hours", tz: "server", days: { 1: [["01:00", "23:59"]], 2: [["03:00", "23:59"]], 3: [["03:00", "23:59"]], 4: [["03:00", "23:59"]], 5: [["03:00", "23:57"]] } }
        },
        US500: { spread: { "*": { v: "0.492", kind: "avg", s: "ic_idx" } } },
        NAS100: { alias: "USTEC", spread: { "*": { v: "1.807", kind: "avg", s: "ic_idx" } } },
        JP225: {
          spread: { "*": { v: "8.858", kind: "avg", s: "ic_idx" } },
          hours: { s: "ic_hours", tz: "server", days: { 1: [["01:00", "23:59"]], 2: [["01:00", "23:59"]], 3: [["01:00", "23:59"]], 4: [["01:00", "23:59"]], 5: [["01:00", "23:59"]] } }
        }
      },
      swap: { s: "ic_hours", note: "rates shown in the platform; not modelled" }
    },
    {
      id: "pepperstone",
      name: "Pepperstone",
      entity: "Pepperstone (global site)",
      accounts: [
        {
          id: "standard",
          name: "Standard",
          beginner: true,
          comm: { fx: { v: "0", s: "pp_acc" }, metals: { v: "0", s: "pp_acc" }, energy: { v: "0", s: "pp_acc" }, indices: { v: "0", s: "pp_acc" }, stocks: { v: null, nv: "share CFDs have a commission that differs by country" } }
        },
        {
          id: "razor",
          name: "Razor",
          comm: { fx: { v: "3.5", ccy: "USD", s: "pp_acc" }, metals: { v: "3.5", ccy: "USD", s: "pp_acc", only: "XAUUSD" }, energy: { v: "0", s: "pp_acc" }, indices: { v: "0", s: "pp_acc" }, stocks: { v: null, nv: "share CFDs have a commission that differs by country" } }
        }
      ],
      currencies: { v: ["AUD", "USD", "EUR", "GBP", "SGD", "HKD"], s: "pp_acc" },
      leverage: { v: "200", s: "pp_acc", note: "retail 200:1, professional 500:1" },
      stopOut: { v: null, nv: NV_PAGE },
      grp: {
        fx: { contract: { v: "100000", nv: NV_PAGE }, minLot: { v: "0.01", nv: NV_PAGE }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        metals: { contract: { v: null, nv: NV_PAGE }, minLot: { v: "0.01", nv: NV_PAGE }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        energy: { contract: { v: null, nv: "the pip-value page and the cost sheet state different barrels per lot" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        indices: { contract: { v: "1", s: "pp_pip" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        stocks: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {
        EURUSD: { spread: { standard: { v: "0.1", kind: "from", s: "pp_acc" }, razor: { v: "0.0", kind: "from", s: "pp_acc" } } },
        XAUUSD: { contract: { v: "100", s: "pp_cc" }, spread: { "*": { v: "0.25", kind: "avg", s: "pp_cc" } } },
        XAGUSD: { contract: { v: "5000", s: "pp_pip", note: "50 USD per 0.01 move per lot" } },
        USOIL: { alias: "XTIUSD" },
        UKOIL: { alias: "XBRUSD" },
        JP225: { alias: "JPN225", contract: { v: "100", s: "pp_pip", note: "100 JPY per point per lot" } }
      },
      swap: { s: "pp_acc", note: "market rate, shown in the platform; not modelled" }
    },
    {
      id: "vtmarkets",
      name: "VT Markets",
      entity: "VT Markets (rules differ by region)",
      accounts: [
        {
          id: "stp",
          name: "Standard STP",
          beginner: true,
          comm: { fx: { v: "0", s: "vt_comm" }, metals: { v: "0", s: "vt_comm" }, energy: { v: "0", s: "vt_comm" }, indices: { v: "0", s: "vt_comm" }, stocks: { v: null, nv: "differs by symbol" } }
        },
        {
          id: "ecn",
          name: "RAW ECN",
          comm: { fx: { v: "3", ccy: "USD", s: "vt_comm" }, metals: { v: "3", ccy: "USD", s: "vt_comm" }, energy: { v: "3", ccy: "USD", s: "vt_comm" }, indices: { v: null, nv: "VT Markets help pages state 1 USD round turn and 'no commission' \u2013 they disagree" }, stocks: { v: null, nv: "differs by symbol" } }
        }
      ],
      currencies: { v: ["AUD", "USD", "HKD", "GBP", "EUR", "CAD"], s: "vt_open" },
      leverage: { v: "500", s: "vt_open", note: "varies by region" },
      stopOut: { v: null, nv: NV_PAGE },
      grp: {
        fx: { contract: { v: "100000", s: "vt_diff" }, minLot: { v: "0.01", s: "vt_open" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        metals: { contract: { v: null, nv: NV_PAGE }, minLot: { v: "0.01", s: "vt_open" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        energy: { contract: { v: null, nv: NV_PAGE }, minLot: { v: "0.01", s: "vt_open" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        indices: { contract: { v: null, nv: NV_THIRD }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        stocks: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {
        EURUSD: { spread: { stp: { v: "1.3", kind: "from", s: "vt_diff" }, ecn: { v: "0.1", kind: "from", s: "vt_diff" } } },
        XAUUSD: { contract: { v: "100", s: "vt_gold" } },
        US500: { alias: "SPX500" }
      },
      swap: { s: "vt_diff", note: "shown in the platform; not modelled" }
    },
    {
      id: "exness",
      name: "Exness",
      entity: "Exness (rules differ by entity)",
      accounts: [
        {
          id: "standard",
          name: "Standard",
          beginner: true,
          comm: { fx: { v: "0", s: "ex_types" }, metals: { v: "0", s: "ex_types" }, energy: { v: "0", s: "ex_types" }, indices: { v: "0", s: "ex_types" }, stocks: { v: "0", s: "ex_types" } }
        },
        {
          id: "raw",
          name: "Raw Spread",
          comm: { fx: { v: "3.5", ccy: "USD", s: "ex_fx", note: "from 3.5 USD; up to 3.50 USD per side" }, metals: { v: "3.5", ccy: "USD", s: "ex_com" }, energy: { v: null, nv: "commission is set per instrument" }, indices: { v: null, nv: "commission is set per instrument" }, stocks: { v: null, nv: "commission is set per instrument" } }
        }
      ],
      currencies: { v: null, nv: NV_PAGE },
      leverage: { v: "2000", s: "ex_fx", note: "FX majors up to 1:2000, 1:Unlimited if eligible; varies by entity" },
      stopOut: { v: "0", s: "ex_std" },
      grp: {
        fx: { contract: { v: "100000", s: "ex_fx" }, minLot: { v: "0.01", s: "ex_fx" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        metals: { contract: { v: null, nv: NV_PAGE }, minLot: { v: "0.01", s: "ex_com" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        energy: { contract: { v: "1000", s: "ex_terms" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        indices: { contract: { v: "1", s: "ex_terms" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        stocks: { contract: { v: "100", s: "ex_terms" }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {
        EURUSD: { spread: { standard: { v: "0.2", kind: "from", s: "ex_types" }, raw: { v: "0.0", kind: "from", s: "ex_types" } } },
        XAUUSD: { contract: { v: "100", s: "ex_com" } },
        XAGUSD: { contract: { v: "5000", s: "ex_com" }, comm: { raw: { v: "3.5", ccy: "USD", s: "ex_com" } } },
        US500: { minLot: { v: "0.14", s: "ex_idx" }, comm: { raw: { v: "0.125", ccy: "USD", s: "ex_idx" } } },
        NAS100: { alias: "USTEC" }
      },
      swap: { s: "ex_fx", note: "triple swap on Wednesday; rates in the platform; not modelled" }
    },
    {
      id: "fpmarkets",
      name: "FP Markets",
      entity: "FP Markets (global site; EU site for the spread table)",
      accounts: [
        {
          id: "standard",
          name: "Standard",
          beginner: true,
          comm: { fx: { v: "0", s: "fp_eu" }, metals: { v: "0", s: "fp_eu" }, energy: { v: "0", s: "fp_eu" }, indices: { v: "0", s: "fp_eu" }, stocks: { v: "0", s: "fp_eu" } }
        },
        {
          id: "raw",
          name: "Raw",
          comm: {
            fx: { v: "3", ccy: "USD", byCcy: { USD: "3", EUR: "2.75", GBP: "2.25" }, s: "fp_eu" },
            metals: { v: "3", ccy: "USD", byCcy: { USD: "3", EUR: "2.75", GBP: "2.25" }, s: "fp_eu" },
            energy: { v: "0", s: "fp_eu" },
            indices: { v: "0", s: "fp_eu" },
            stocks: { v: "0", s: "fp_eu" }
          }
        }
      ],
      currencies: { v: null, nv: NV_PAGE },
      leverage: { v: "500", s: "fp_types", note: "EU site: 1:30" },
      stopOut: { v: null, nv: NV_PAGE },
      grp: {
        fx: { contract: { v: "100000", nv: NV_PAGE }, minLot: { v: "0.01", s: "fp_types" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        metals: { contract: { v: null, nv: NV_THIRD }, minLot: { v: "0.01", s: "fp_types" }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        energy: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        indices: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        stocks: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {
        EURUSD: { spread: { standard: { v: "1.29", kind: "avg", s: "fp_eu" }, raw: { v: "0.19", kind: "avg", s: "fp_eu" } } },
        AUDUSD: { spread: { standard: { v: "1.53", kind: "avg", s: "fp_eu" }, raw: { v: "0.43", kind: "avg", s: "fp_eu" } } },
        EURGBP: { spread: { standard: { v: "1.37", kind: "avg", s: "fp_eu" }, raw: { v: "0.27", kind: "avg", s: "fp_eu" } } },
        EURJPY: { spread: { standard: { v: "1.98", kind: "avg", s: "fp_eu" }, raw: { v: "0.88", kind: "avg", s: "fp_eu" } } },
        EURCHF: { spread: { standard: { v: "1.72", kind: "avg", s: "fp_eu" }, raw: { v: "0.62", kind: "avg", s: "fp_eu" } } },
        EURAUD: { spread: { standard: { v: "2.62", kind: "avg", s: "fp_eu" }, raw: { v: "1.51", kind: "avg", s: "fp_eu" } } },
        EURCAD: { spread: { standard: { v: "2.87", kind: "avg", s: "fp_eu" }, raw: { v: "1.27", kind: "avg", s: "fp_eu" } } },
        AUDJPY: { spread: { standard: { v: "2.07", kind: "avg", s: "fp_eu" }, raw: { v: "0.97", kind: "avg", s: "fp_eu" } } }
      },
      swap: { s: "fp_types", note: "overnight swaps apply; not modelled" }
    },
    {
      id: "xm",
      name: "XM",
      entity: "XM (Trading Point; account types differ by entity)",
      accounts: [
        {
          id: "ultralow",
          name: "Ultra Low",
          beginner: true,
          comm: { fx: { v: null, nv: NV_PAGE }, metals: { v: null, nv: NV_PAGE }, energy: { v: null, nv: NV_PAGE }, indices: { v: null, nv: NV_PAGE }, stocks: { v: null, nv: NV_PAGE } }
        },
        {
          id: "zero",
          name: "Zero",
          comm: { fx: { v: "3.5", ccy: "USD", per: "usd100k_side", s: "xm_uk" }, metals: { v: null, nv: "the cost sheet names forex only" }, energy: { v: null, nv: NV_PAGE }, indices: { v: null, nv: NV_PAGE }, stocks: { v: null, nv: NV_PAGE } }
        }
      ],
      currencies: { v: null, nv: NV_PAGE },
      leverage: { v: null, nv: NV_PAGE },
      stopOut: { v: null, nv: NV_PAGE },
      grp: {
        fx: { contract: { v: "100000", s: "xm_uk" }, minLot: { v: "0.01", nv: NV_THIRD }, step: { v: "0.01", nv: NV_PAGE }, hours: null },
        metals: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        energy: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        indices: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null },
        stocks: { contract: { v: null, nv: NV_PAGE }, minLot: { v: null, nv: NV_PAGE }, step: { v: null, nv: NV_PAGE }, hours: null }
      },
      sym: {},
      swap: { s: "xm_uk", note: "charged in the platform; not modelled" }
    }
  ];
  var NOT_ADDED = [
    { name: "Admirals", code: "http403", reason: "spec pages refused the request (HTTP 403)" },
    { name: "OANDA", code: "script", reason: "spread and margin tables are filled by script after loading; no values in the page" },
    { name: "IG", code: "login", reason: "contract details per market need a login or a region-specific page" },
    { name: "Plus500", code: "http403", reason: "instrument pages refused the request (HTTP 403)" }
  ];
  function symbol(id) {
    for (var i = 0; i < SYMBOLS.length; i++) if (SYMBOLS[i].id === id) return SYMBOLS[i];
    return null;
  }
  function broker(id) {
    for (var i = 0; i < BROKERS.length; i++) if (BROKERS[i].id === id) return BROKERS[i];
    return null;
  }
  function account(b, id) {
    var br = typeof b === "string" ? broker(b) : b;
    if (!br) return null;
    for (var i = 0; i < br.accounts.length; i++) if (br.accounts[i].id === id) return br.accounts[i];
    return br.accounts[0];
  }
  return {
    VERSION,
    CHECKED,
    SYMBOLS,
    MISSING,
    GROUPS,
    COMMON,
    COMMON_HOURS,
    ESMA,
    SOURCES,
    BROKERS,
    NOT_ADDED,
    symbol,
    broker,
    account
  };
})();
if (typeof module !== "undefined") module.exports = LotwiseBrokers;
