/* লগইন বাটন: মোবাইল/ইমেইল ও পাসওয়ার্ড না দেওয়া পর্যন্ত আঙুল/মাউস থেকে সরে যায়।
   শুধু অ্যানিমেশন — যাচাই সার্ভারে আগের মতোই হয়। মূল সাইটের স্ক্রিপ্টে হাত দেওয়া হয়নি। */
(function () {
  "use strict";
  if (window.__ssRun) return; window.__ssRun = 1;
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LOGIN = /(লগ\s*ইন|লগইন|সাইন\s*ইন|log\s*in|sign\s*in)/i, SKIP = /(গুগল|google|নিবন্ধন|সাইন\s*আপ|রেজিস্ট|sign\s*up|register|নতুন|অ্যাকাউন্ট খুল|ভুলে)/i;
  var tracked = new WeakSet(), hintEl = null, hintT = 0, moves = 0;

  var st = document.createElement("style");
  st.textContent = ".ss-ra{transition:transform .26s cubic-bezier(.3,1.4,.5,1),background-color .25s,color .25s,box-shadow .25s,opacity .25s;will-change:transform;position:relative;z-index:3}"
    + ".ss-ra.ss-off{background:#cbd2e6!important;color:#6a7396!important;border-color:#cbd2e6!important;box-shadow:none!important;cursor:not-allowed}"
    + "html.dark .ss-ra.ss-off{background:#2b3560!important;color:#8e99c7!important;border-color:#2b3560!important}"
    + "#ssRaHint{position:fixed;left:50%;bottom:110px;transform:translate(-50%,10px);z-index:99999;background:#0b1450;color:#fff;border:1px solid #f0b000;border-radius:14px;padding:9px 14px;font-size:13px;max-width:86vw;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}"
    + "#ssRaHint.on{opacity:1;transform:translate(-50%,0)}";
  (document.head || document.documentElement).appendChild(st);

  function hint() {
    if (!hintEl) { hintEl = document.createElement("div"); hintEl.id = "ssRaHint"; hintEl.setAttribute("role", "status"); document.body.appendChild(hintEl); }
    hintEl.textContent = "বাটনটি ধরতে আগে মোবাইল/ইমেইল ও পাসওয়ার্ড লিখুন 🙂";
    hintEl.classList.add("on"); clearTimeout(hintT); hintT = setTimeout(function () { hintEl.classList.remove("on"); }, 2600);
  }
  function box(btn) { return btn.closest("form") || btn.closest("[role=dialog]") || btn.closest(".rounded-2xl") || btn.parentElement; }
  function fields(btn) {
    var b = box(btn); if (!b) return [];
    return [].slice.call(b.querySelectorAll("input")).filter(function (i) {
      var t = (i.type || "text").toLowerCase();
      return !/^(hidden|checkbox|radio|submit|button|file)$/.test(t) && i.offsetParent !== null && !i.disabled;
    });
  }
  function ok(btn) {
    var f = fields(btn); if (!f.length) return true;
    var hasPw = f.some(function (i) { return i.type === "password"; });
    if (!hasPw) return true;                       // পাসওয়ার্ডবিহীন ধাপে (যেমন OTP) বাটন স্বাভাবিক
    return f.every(function (i) { return String(i.value || "").trim().length > 0; });
  }
  function reset(btn) { btn.style.transform = ""; }
  function refresh(btn) {
    var good = ok(btn);
    btn.classList.toggle("ss-off", !good);
    btn.setAttribute("aria-disabled", good ? "false" : "true");
    if (good) reset(btn);
  }
  function flee(btn, px, py) {
    if (REDUCE) { hint(); return; }
    var now = Date.now(); if (btn.__fl && now - btn.__fl < 180) return; btn.__fl = now;
    var b = box(btn), R = b.getBoundingClientRect(), tr0 = btn.style.transform, tn0 = btn.style.transition;
    btn.style.transition = "none"; btn.style.transform = "none";            // আসল জায়গা মাপি
    var r = btn.getBoundingClientRect(); void btn.offsetWidth;
    btn.style.transform = tr0; void btn.offsetWidth; btn.style.transition = tn0;
    var ox = r.left, oy = r.top, best = null, bd = -1;
    var pad = 6, vw = window.innerWidth, vh = window.innerHeight;
    for (var k = 0; k < 14; k++) {
      var nx = R.left + pad + Math.random() * Math.max(1, R.width - r.width - pad * 2);
      var ny = R.top + pad + Math.random() * Math.max(1, R.height - r.height - pad * 2);
      nx = Math.min(Math.max(nx, 6), vw - r.width - 6); ny = Math.min(Math.max(ny, 6), vh - r.height - 6);
      var dx = nx + r.width / 2 - px, dy = ny + r.height / 2 - py, d = dx * dx + dy * dy;
      if (d > bd) { bd = d; best = [nx, ny]; }
    }
    btn.style.transform = "translate(" + Math.round(best[0] - ox) + "px," + Math.round(best[1] - oy) + "px)";
    if (++moves % 3 === 1) hint();
  }
  function track(btn) {
    if (tracked.has(btn)) return; tracked.add(btn); btn.classList.add("ss-ra"); refresh(btn);
    function guard(e) {
      if (ok(btn)) return;
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      var p = e.touches && e.touches[0] ? e.touches[0] : e;
      flee(btn, p.clientX || 0, p.clientY || 0);
    }
    btn.addEventListener("pointerdown", guard, true);
    btn.addEventListener("touchstart", guard, { capture: true, passive: false });
    btn.addEventListener("click", function (e) { if (!ok(btn)) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); hint(); } }, true);
    var b = box(btn);
    if (b) {
      b.addEventListener("submit", function (e) { if (!ok(btn)) { e.preventDefault(); e.stopPropagation(); hint(); } }, true);
      b.addEventListener("keydown", function (e) { if (e.key === "Enter" && !ok(btn) && e.target && e.target.tagName === "INPUT") { e.preventDefault(); e.stopPropagation(); hint(); } }, true);
      b.addEventListener("input", function () { refresh(btn); }, true);
      b.addEventListener("change", function () { refresh(btn); }, true);
      // কম্পিউটারে মাউস কাছে এলেই পালায়
      if (!REDUCE) b.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse" || ok(btn)) return;
        var r = btn.getBoundingClientRect(), m = 70;
        if (e.clientX > r.left - m && e.clientX < r.right + m && e.clientY > r.top - m && e.clientY < r.bottom + m) flee(btn, e.clientX, e.clientY);
      });
    }
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    var bs = root.tagName === "BUTTON" ? [root] : [].slice.call(root.querySelectorAll("button,input[type=submit]"));
    bs.forEach(function (b) {
      if (tracked.has(b)) return;
      var t = (b.textContent || b.value || "").replace(/\s+/g, " ").trim();
      if (!t || t.length > 30 || !LOGIN.test(t) || SKIP.test(t)) return;
      if (b.id === "authBtn" || b.closest("header,#bnBar")) return;            // হেডারের "সাইন ইন" বাটন নয়
      if (b.type !== "submit") { var sib = b.parentElement && [].slice.call(b.parentElement.querySelectorAll("button")).some(function (x) { return x !== b && SKIP.test(x.textContent || ""); }); if (sib) return; }   // লগইন/নিবন্ধন ট্যাব বাটন নয়
      var f = box(b); if (!f || !f.querySelector("input[type=password]")) return;  // পাসওয়ার্ড ঘর থাকলে তবেই
      track(b);
    });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(scan); }); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", function () { scan(document.body); });
  setInterval(function () { if (document.body) scan(document.body); }, 1500);
})();
