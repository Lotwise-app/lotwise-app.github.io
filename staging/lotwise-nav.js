/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof document === "undefined") return;
  var menu = document.getElementById("lwMenu");
  var burger = document.getElementById("lwBurger");
  if (!menu || !burger) return;
  var closeBtn = document.getElementById("lwMenuClose");
  var more = menu.querySelector(".lw-more");
  var moreBtn = document.getElementById("lwMoreBtn");
  var scrim = null;
  var mq = window.matchMedia ? window.matchMedia("(max-width: 1199px)") : null;
  function isDrawer() {
    return mq ? mq.matches : window.innerWidth < 1200;
  }
  function focusables() {
    return Array.prototype.slice.call(menu.querySelectorAll("a[href],button:not([disabled]),select,input")).filter(function(n) {
      return n.offsetParent !== null || n.getClientRects().length > 0;
    });
  }
  function setMenuA11y() {
    if (isDrawer()) {
      menu.setAttribute("role", "dialog");
      menu.setAttribute("aria-modal", "true");
      menu.setAttribute("aria-label", burger.getAttribute("aria-label") || "Menu");
    } else {
      menu.removeAttribute("role");
      menu.removeAttribute("aria-modal");
      menu.removeAttribute("aria-label");
      if (menu.classList.contains("open")) closeDrawer(false);
    }
  }
  function openDrawer() {
    if (!scrim) {
      scrim = document.createElement("div");
      scrim.className = "lw-scrim";
      scrim.addEventListener("click", function() {
        closeDrawer(true);
      });
      document.body.appendChild(scrim);
    }
    scrim.hidden = false;
    menu.classList.add("open");
    document.body.classList.add("lw-menu-open");
    burger.setAttribute("aria-expanded", "true");
    var cur = menu.querySelector('.lw-nav a[aria-current="page"]') || focusables()[0];
    setTimeout(function() {
      if (closeBtn) closeBtn.focus();
      else if (cur) cur.focus();
    }, 0);
  }
  function closeDrawer(restoreFocus) {
    menu.classList.remove("open");
    document.body.classList.remove("lw-menu-open");
    burger.setAttribute("aria-expanded", "false");
    if (scrim) scrim.hidden = true;
    if (restoreFocus) burger.focus();
  }
  burger.addEventListener("click", function() {
    if (menu.classList.contains("open")) closeDrawer(true);
    else openDrawer();
  });
  if (closeBtn) closeBtn.addEventListener("click", function() {
    closeDrawer(true);
  });
  menu.addEventListener("click", function(e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a && menu.classList.contains("open")) closeDrawer(false);
  });
  function setMore(open) {
    if (!more || !moreBtn) return;
    more.classList.toggle("open", open);
    moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (moreBtn) {
    moreBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      var open = !more.classList.contains("open");
      setMore(open);
      if (open) {
        var first = more.querySelector(".lw-more-menu a");
        if (first && e.detail === 0) first.focus();
      }
    });
    more.addEventListener("keydown", function(e) {
      var links = Array.prototype.slice.call(more.querySelectorAll(".lw-more-menu a"));
      var i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setMore(true);
        (links[i + 1] || links[0]).focus();
      } else if (e.key === "ArrowUp" && i >= 0) {
        e.preventDefault();
        (links[i - 1] || links[links.length - 1]).focus();
      }
    });
    more.addEventListener("focusout", function(e) {
      if (!isDrawer() && e.relatedTarget && !more.contains(e.relatedTarget)) setMore(false);
    });
    document.addEventListener("click", function(e) {
      if (more.classList.contains("open") && !more.contains(e.target)) setMore(false);
    });
  }
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      if (more && more.classList.contains("open") && !isDrawer()) {
        setMore(false);
        if (moreBtn) moreBtn.focus();
        return;
      }
      if (menu.classList.contains("open")) {
        e.preventDefault();
        closeDrawer(true);
      }
      return;
    }
    if (e.key === "Tab" && menu.classList.contains("open")) {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  setMenuA11y();
  if (mq) {
    if (mq.addEventListener) mq.addEventListener("change", setMenuA11y);
    else if (mq.addListener) mq.addListener(setMenuA11y);
  }
  window.LotwiseNav = { open: openDrawer, close: closeDrawer };
})();
