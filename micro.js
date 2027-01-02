/* micro.js — ১০টি মাইক্রো-অ্যানিমেশন (সাইট + অ্যাডমিন)। মূল কোড বদলায় না; সব ডেলিগেটেড। */
(function () {
  "use strict";
  if (window.__mc) return; window.__mc = 1;
  var D = document, RM = matchMedia("(prefers-reduced-motion:reduce)").matches, FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var last = { x: innerWidth / 2, y: innerHeight, t: null };
  D.addEventListener("pointerdown", function (e) { last.x = e.clientX; last.y = e.clientY; last.t = e.target; }, true);


  /* গতি: খোলা (সবার জন্য এক) তথ্য ব্রাউজারে অল্প সময় ক্যাশ — আগে দেখিয়ে পেছনে নতুনটা আনে। ব্যক্তিগত/টোকেনসহ অনুরোধ কখনো নয়। */
  (function () {
    var of0 = window.fetch; if (!of0 || !window.localStorage) return;
    var TTL = { notices: 120, progs: 300, list: 45, fb_public: 600, honor: 600 };
    /* পুরোনো জমা কত সময় পর্যন্ত সঙ্গে সঙ্গে দেখানো হবে (ব্যাকগ্রাউন্ডে নতুনটি এনে রাখে; বদলালে পরের বার নতুন দেখায়) */
    var MAXS = { notices: 1800, progs: 86400, list: 600, fb_public: 7200, honor: 86400 };
    window.fetch = function (input, init) {
      try {
        var u = new URL(typeof input === "string" ? input : input.url, location.href), a = u.searchParams.get("action"), m = (init && init.method || "GET").toUpperCase();
        if (m !== "GET" || u.hostname !== "script.google.com" || !TTL[a]) return of0.apply(this, arguments);
        var ok = true; u.searchParams.forEach(function (v, k) { if (k !== "action" && k !== "_") ok = false; });
        if (!ok) return of0.apply(this, arguments);
        var key = "ss_c_" + a, c = null; try { c = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
        var age = c ? (Date.now() - c.t) / 1000 : 1e9, args = arguments, self = this;
        var net = function () { return of0.apply(self, args).then(function (r) { r.clone().text().then(function (tx) { if (tx && tx.length < 400000 && /"ok"\s*:\s*true/.test(tx.slice(0, 200))) { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), b: tx })); } catch (e) {} } }).catch(function () {}); return r; }); };
        if (c && age < MAXS[a]) { if (age > TTL[a] / 3) net().catch(function () {}); return Promise.resolve(new Response(c.b, { status: 200, headers: { "Content-Type": "application/json" } })); }
        return net().catch(function (er) { if (c) return new Response(c.b, { status: 200, headers: { "Content-Type": "application/json" } }); throw er; });
      } catch (e) { return of0.apply(this, arguments); }
    };
  })();
  /* গতি: ছবি লেজি-লোড (স্ক্রলের কাছাকাছি এলে নামে) */
  function lazyImgs(root) {
    (root.querySelectorAll ? root.querySelectorAll("img:not([loading])") : []).forEach(function (im) {
      if (im.closest("#ssSplash,header,#bnBar") || im.getAttribute("fetchpriority") === "high") return;
      im.loading = "lazy"; im.decoding = "async";
    });
  }
  lazyImgs(D); new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.tagName === "IMG") lazyImgs({ querySelectorAll: function () { return [n]; } }); else lazyImgs(n); } }); }); }).observe(D.documentElement, { childList: true, subtree: true });

  /* ২ স্কেলেটন হ্যান্ডঅফ: নতুন কনটেন্ট ধীরে ফুটে ওঠে */
  var roots = "#view,#examGrid,#crGrid,#resGrid,#rtGrid,#lsGrid,#programCards,#programSoon,#mentors,#sheetBody";
  function watch(el) {
    if (el.__mcw) return; el.__mcw = 1;
    new MutationObserver(function (ms) {
      if (RM) return;
      ms.forEach(function (m) {
        var i = 0;
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1 || n.classList.contains("ss-sk") || n.classList.contains("ss-skw") || n.classList.contains("mc-pill") || n.classList.contains("mc-tip") || n.classList.contains("mc-drop")) return;
          if (n.querySelector && n.querySelector(".ss-sk") && !n.classList.contains("ss-skw")) return;
          n.style.setProperty("--mc-i", Math.min(i++, 8)); n.classList.add("mc-in");
          setTimeout(function () { n.classList.remove("mc-in"); }, 900);
        });
      });
    }).observe(el, { childList: true });
  }
  function scan() { D.querySelectorAll(roots).forEach(watch); }

  /* ৩ ট্যাব পিল */
  function pill() {
    var nav = D.getElementById("tabs"); if (!nav || RM) return;
    var row = nav.firstElementChild; if (!row) return;
    var p = nav.querySelector(".mc-pill") || nav.appendChild(Object.assign(D.createElement("div"), { className: "mc-pill" }));
    function place() {
      var a = row.querySelector(".font-bold"); if (!a) { p.style.opacity = 0; return; }
      var r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
      p.style.opacity = 1; p.style.width = (r.width - 8) + "px"; p.style.left = "0"; p.style.transform = "translateX(" + (r.left - n.left + 4) + "px)";
    }
    place(); if (!row.__mcp) { row.__mcp = 1; new MutationObserver(function () { requestAnimationFrame(place); }).observe(row, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }); addEventListener("resize", place); }
  }

  /* ৪ টগল স্কোয়াশ */
  D.addEventListener("change", function (e) {
    var t = e.target; if (!t || t.type !== "checkbox") return;
    var el = t.closest("label") && t.closest("label").querySelector("input") === t ? t : t;
    el.classList.remove("mc-sq"); void el.offsetWidth; el.classList.add("mc-sq"); setTimeout(function () { el.classList.remove("mc-sq"); }, 400);
  }, true);

  /* ৫ উৎস-সচেতন মেনু/শিট */
  function orgAnim(el) {
    if (!el || RM) return; var r = el.getBoundingClientRect();
    el.style.transformOrigin = (last.x - r.left) + "px " + (last.y - r.top) + "px";
    el.classList.remove("mc-org"); void el.offsetWidth; el.classList.add("mc-org"); setTimeout(function () { el.classList.remove("mc-org"); }, 400);
  }
  function watchOpen(id, inner) {
    var el = D.getElementById(id); if (!el || el.__mco) return; el.__mco = 1;
    var was = el.classList.contains("hidden");
    new MutationObserver(function () { var now = el.classList.contains("hidden"); if (was && !now) orgAnim(inner ? el.querySelector(inner) || el : el); was = now; }).observe(el, { attributes: true, attributeFilter: ["class"] });
  }

  /* ৬ ম্যাগনেটিক */
  if (FINE && !RM) D.addEventListener("pointermove", function (e) {
    var b = e.target.closest && e.target.closest("a.rounded-full,button.rounded-full,[data-mag]");
    if (last.mag && last.mag !== b) { last.mag.style.transform = ""; last.mag = null; }
    if (!b || b.closest("nav,#tabs,#bnBar")) return;
    b.classList.add("mc-mag"); var r = b.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
    b.style.transform = "translate(" + (dx * 10).toFixed(1) + "px," + (dy * 8).toFixed(1) + "px)"; last.mag = b;
  }, { passive: true });
  D.addEventListener("pointerleave", function () { if (last.mag) { last.mag.style.transform = ""; last.mag = null; } }, true);

  /* ৭ বাটন → প্রগ্রেস: ক্লিকের পর নেটওয়ার্ক শুরু হলে বাটনে প্রগ্রেস, শেষে ✓ */
  var lastBtn = null, lastT = 0, inflight = new Map();
  D.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button,input[type=submit]");
    if (b && !b.closest("#tabs,#bnBar,nav") && !b.dataset.noprog && (b.type === "submit" || /সাবমিট|জমা|পাঠান|আবেদন|সংরক্ষণ|সেভ|যোগ|আপডেট|হালনাগাদ|অনুমোদন|প্রকাশ|নিশ্চিত|তৈরি|পরিবর্তন|বাতিল|প্রত্যাখ্যান|যাচাই|দিন|করুন|save|add|update|approve|publish|create|confirm|apply|submit|send/iu.test(b.textContent || b.value || ""))) { lastBtn = b; lastT = Date.now(); }
  }, true);
  var of = window.fetch;
  if (of && !RM) window.fetch = function () {
    var b = lastBtn && Date.now() - lastT < 500 ? lastBtn : null, p = of.apply(this, arguments);
    if (b && !b.classList.contains("mc-busy")) {
      lastBtn = null; b.classList.add("mc-busy");
      var done = function (ok) { b.classList.add("mc-full"); setTimeout(function () { b.classList.remove("mc-busy", "mc-full"); if (ok) { b.classList.add("mc-ok"); setTimeout(function () { b.classList.remove("mc-ok"); }, 750); } }, 240); };
      p.then(function (r) { done(r && r.ok !== false); }, function () { done(false); });
    }
    return p;
  };

  /* ৮ গতি-হেলান */
  D.addEventListener("scroll", function (e) {
    var c = e.target; if (!c.classList || !c.classList.contains("ss-car") || RM) return;
    var x = c.scrollLeft, v = x - (c.__lx || x); c.__lx = x;
    c.style.setProperty("--mc-tilt", Math.max(-9, Math.min(9, v * -0.35)).toFixed(1) + "deg");
    clearTimeout(c.__lt); c.__lt = setTimeout(function () { c.style.setProperty("--mc-tilt", "0deg"); }, 90);
  }, true);

  /* ৯ ধরে রাখলে নিশ্চিত (মুছে ফেলার বাটন) */
  var DEL = /মুছ|ডিলিট|🗑|delete/iu, passUntil = 0, HOLD = 600;
  var oc = window.confirm; window.confirm = function () { return Date.now() < passUntil ? true : oc.apply(window, arguments); };
  function tip(b, msg) { var t = D.createElement("div"); t.className = "mc-tip"; t.textContent = msg; var r = b.getBoundingClientRect(); t.style.left = Math.max(8, r.left) + "px"; t.style.top = Math.max(8, r.top - 34) + "px"; D.body.appendChild(t); setTimeout(function () { t.remove(); }, 1400); }
  function isDel(b) { return b && b.tagName === "BUTTON" && !b.closest("#tabs,nav") && DEL.test((b.textContent || "").slice(0, 40) + " " + (b.getAttribute("aria-label") || "")) && !/ধরে রাখুন/.test(b.textContent); }
  var hold = null;
  D.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest("button"); if (!isDel(b) || b.__pass) return;
    b.classList.add("mc-hold"); void b.offsetWidth; b.classList.add("mc-fill");
    hold = { b: b, t: setTimeout(function () { b.classList.remove("mc-fill"); b.__pass = 1; b.__skip = 1; passUntil = Date.now() + 2500; b.click(); b.__pass = 0; hold = null; setTimeout(function () { b.__skip = 0; }, 1200); }, HOLD) };
  }, true);
  function cancel() { if (hold) { clearTimeout(hold.t); hold.b.classList.remove("mc-fill"); hold = null; } }
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { D.addEventListener(n, cancel, true); });
  D.addEventListener("contextmenu", function (e) { if (isDel(e.target.closest && e.target.closest("button"))) e.preventDefault(); }, true);
  D.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button"); if (!isDel(b) || b.__pass) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (b.__skip) { b.__skip = 0; return; } tip(b, "মুছতে ধরে রাখুন");
  }, true);

  /* ১০ লিকুইড হার্ট */
  D.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button,[data-like]"); if (!b || RM) return;
    if (!/[❤♥🤍💖]/u.test((b.textContent || "").slice(0, 12)) && !b.hasAttribute("data-like")) return;
    var r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    b.classList.remove("mc-heart"); void b.offsetWidth; b.classList.add("mc-heart");
    for (var i = 0; i < 9; i++) { var d = D.createElement("i"), a = Math.PI * 2 * i / 9 + Math.random() * .5, k = 22 + Math.random() * 26; d.className = "mc-drop"; d.style.left = cx + "px"; d.style.top = cy + "px"; d.style.setProperty("--dx", Math.cos(a) * k + "px"); d.style.setProperty("--dy", Math.sin(a) * k - 10 + "px"); D.body.appendChild(d); setTimeout(function (x) { x.remove(); }, 800, d); }
  }, true);

  function init() { scan(); watchOpen("mobileMenu"); watchOpen("sheet", "#sheetBody"); }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
  setTimeout(init, 1200); setTimeout(init, 3500);
})();
