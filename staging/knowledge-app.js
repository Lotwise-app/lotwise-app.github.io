/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var KEY = "lw_knowledge";
  function load() {
    var s = null;
    try {
      s = JSON.parse(root.localStorage.getItem(KEY) || "null");
    } catch (e) {
      s = null;
    }
    if (!s || typeof s !== "object") s = {};
    if (!s.done || typeof s.done !== "object") s.done = {};
    if (!s.quiz || typeof s.quiz !== "object") s.quiz = {};
    if (!s.ex || typeof s.ex !== "object") s.ex = {};
    s.v = 1;
    return s;
  }
  function save(s) {
    try {
      root.localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {
    }
  }
  function fill(str, vars) {
    return String(str).replace(/\{([a-z]+)\}/g, function(m, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : m;
    });
  }
  function group(s) {
    var m = /^(-?)(\d+)(\.\d+)?$/.exec(s);
    if (!m) return s;
    return m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (m[3] || "");
  }
  function all(sel, el) {
    return Array.prototype.slice.call((el || document).querySelectorAll(sel));
  }
  var ui = {};
  function readUi() {
    try {
      ui = JSON.parse(document.body.getAttribute("data-kn-ui") || "{}");
    } catch (e) {
      ui = {};
    }
  }
  function paintProgress() {
    var s = load();
    all("[data-slug]").forEach(function(el) {
      var done = !!s.done[el.getAttribute("data-slug")];
      if (el.classList.contains("kn-card")) el.classList.toggle("is-done", done);
      var st = el.querySelector("[data-status]");
      if (st) st.textContent = done ? ui.done || "\u2713" : "";
    });
    var p = document.getElementById("knProgress");
    if (p) {
      var total = Number(p.getAttribute("data-total")) || 0;
      var slugs = all(".kn-card").map(function(c) {
        return c.getAttribute("data-slug");
      });
      var x = slugs.filter(function(k) {
        return !!s.done[k];
      }).length;
      p.textContent = fill(ui.progress || "{x} / {y}", { x, y: total });
      var bar = document.getElementById("knProgressBar");
      if (bar) bar.style.width = (total ? Math.round(x / total * 100) : 0) + "%";
    }
    all("[data-done]").forEach(function(b) {
      var done = !!s.done[b.getAttribute("data-done")];
      b.setAttribute("aria-pressed", done ? "true" : "false");
      b.textContent = done ? ui.done || "\u2713" : ui.markDone || "Done";
    });
  }
  function bindDone() {
    all("[data-done]").forEach(function(b) {
      b.addEventListener("click", function() {
        var s = load(), slug = b.getAttribute("data-done");
        if (s.done[slug]) delete s.done[slug];
        else s.done[slug] = Date.now();
        save(s);
        paintProgress();
      });
    });
  }
  function bindFilter() {
    var btns = all("[data-filter]");
    if (!btns.length) return;
    function apply(level) {
      btns.forEach(function(b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === level ? "true" : "false");
      });
      all(".kn-card").forEach(function(c) {
        c.hidden = level !== "all" && c.getAttribute("data-level") !== level;
      });
      all(".kn-area").forEach(function(a) {
        a.hidden = !a.querySelector(".kn-card:not([hidden])");
      });
    }
    btns.forEach(function(b) {
      b.addEventListener("click", function() {
        apply(b.getAttribute("data-filter"));
      });
    });
  }
  function paintBest(q, s) {
    var area = q.getAttribute("data-quiz"), rec = s.quiz[area], el = q.querySelector("[data-best]");
    if (!el) return;
    if (rec && typeof rec.best === "number") {
      el.textContent = fill(ui.best || "{x} / {y}", { x: rec.best, y: rec.total });
      el.hidden = false;
    }
  }
  function bindQuizzes() {
    var s0 = load();
    all("[data-quiz]").forEach(function(q) {
      paintBest(q, s0);
      var btn = q.querySelector("[data-check]"), out = q.querySelector("[data-score]");
      btn.addEventListener("click", function() {
        var items = all(".kn-q", q), right = 0, missing = 0;
        items.forEach(function(li) {
          if (!li.querySelector("input:checked")) missing += 1;
        });
        if (missing) {
          out.textContent = ui.pick || "?";
          return;
        }
        items.forEach(function(li) {
          var c = Number(li.getAttribute("data-c")), pick = li.querySelector("input:checked"), ok = Number(pick.value) === c;
          if (ok) right += 1;
          li.classList.toggle("is-right", ok);
          li.classList.toggle("is-wrong", !ok);
          all(".kn-opt", li).forEach(function(lab) {
            var v2 = Number(lab.querySelector("input").value);
            lab.classList.toggle("is-right", v2 === c);
            lab.classList.toggle("is-wrong", !ok && lab.querySelector("input") === pick);
          });
          var x = li.querySelector(".kn-qx");
          if (x) {
            x.hidden = false;
            var v = x.querySelector("[data-verdict]");
            if (v) v.textContent = ok ? ui.correct || "\u2713" : ui.wrong || "\u2717";
          }
        });
        out.textContent = fill(ui.score || "{x} / {y}", { x: right, y: items.length });
        var s = load(), area = q.getAttribute("data-quiz"), prev = s.quiz[area];
        var best = prev && typeof prev.best === "number" ? Math.max(prev.best, right) : right;
        s.quiz[area] = { best, last: right, total: items.length, at: Date.now() };
        save(s);
        paintBest(q, s);
      });
    });
  }
  var DEC = /^-?\d+(\.\d+)?$/;
  function bindWidgets() {
    var KC = root.KnowledgeCalc;
    if (!KC) return;
    all("form[data-widget]").forEach(function(f) {
      var fn = f.getAttribute("data-widget"), fixed = {};
      var fx = f.querySelector("[data-fixed]");
      if (fx) {
        try {
          fixed = JSON.parse(fx.getAttribute("data-fixed")) || {};
        } catch (e) {
          fixed = {};
        }
      }
      var err = f.querySelector("[data-err]");
      function recalc() {
        var args = {}, bad = false;
        Object.keys(fixed).forEach(function(k) {
          args[k] = fixed[k];
        });
        all("[data-k]", f).forEach(function(inp) {
          var k = inp.getAttribute("data-k"), v = String(inp.value).trim().replace(",", ".");
          if (inp.tagName === "INPUT") {
            var ok = DEC.test(v);
            inp.setAttribute("aria-invalid", ok ? "false" : "true");
            if (!ok) bad = true;
          }
          args[k] = v;
        });
        var r = bad ? { ok: false } : KC.run(fn, args);
        if (err) err.hidden = !!r.ok;
        all("[data-o]", f).forEach(function(dd) {
          if (!r.ok) {
            dd.textContent = "\u2013";
            return;
          }
          var v = r.out[dd.getAttribute("data-o")], d = Number(dd.getAttribute("data-d")) || 0;
          if (typeof v === "boolean") dd.textContent = v ? ui.yes || "yes" : ui.no || "no";
          else dd.textContent = group(KC.fmt(v, d));
        });
      }
      var sideSel = f.querySelector("select[data-k=side]");
      if (sideSel && KC.mirrorSide) {
        sideSel.addEventListener("change", function() {
          var args = {};
          all("input[data-k]", f).forEach(function(inp) {
            args[inp.getAttribute("data-k")] = String(inp.value).trim().replace(",", ".");
          });
          var moved = KC.mirrorSide(fn, args);
          Object.keys(moved).forEach(function(k) {
            var inp = f.querySelector("input[data-k=" + k + "]");
            if (inp) inp.value = moved[k];
          });
        });
      }
      f.addEventListener("input", recalc);
      f.addEventListener("change", recalc);
      f.addEventListener("submit", function(e) {
        e.preventDefault();
      });
    });
  }
  function init() {
    readUi();
    bindFilter();
    bindDone();
    bindQuizzes();
    bindWidgets();
    paintProgress();
    root.addEventListener("storage", function(e) {
      if (e.key === KEY) paintProgress();
    });
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { load, KEY };
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
