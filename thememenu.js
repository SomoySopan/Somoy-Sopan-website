/* ডার্ক/লাইট থিম বোতাম: ভাসমান গোল বোতামের বদলে মেনুর ভেতরে (ফোনে ☰ মেনু, বড় স্ক্রিনে ⋯ মেনু) */
(function () {
  "use strict";
  var LBL = { auto: "🌓 থিম: স্বয়ংক্রিয়", dark: "🌙 থিম: ডার্ক", light: "☀️ থিম: লাইট" };
  function label() { return LBL[document.documentElement.getAttribute("data-theme")] || LBL.auto; }
  function add(host, cls) {
    if (!host || host.querySelector(".ss-theme-item")) return false;
    var b = document.createElement("button");
    b.type = "button"; b.className = "ss-theme-item " + cls; b.textContent = label();
    b.addEventListener("click", function (e) { e.stopPropagation(); var f = document.getElementById("ssTheme"); if (f) f.click(); });
    host.appendChild(b); return true;
  }
  function init() {
    var a = add(document.getElementById("moreMenu"), "block w-full text-left px-4 py-2.5 hover:bg-brand-50 hover:text-brand-700 whitespace-nowrap border-t border-slate-100");
    var b = add(document.getElementById("mobileMenu"), "block w-full text-left px-5 py-3 font-medium border-t border-slate-100 hover:bg-brand-50");
    if (a || b || document.querySelector(".ss-theme-item")) {
      var st = document.createElement("style");
      st.textContent = "#ssTheme,#ssThemeTip{display:none!important}";
      document.head.appendChild(st);
    }
    new MutationObserver(function () { document.querySelectorAll(".ss-theme-item").forEach(function (x) { x.textContent = label(); }); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    // শব্দ চালু/বন্ধ: ভাসমান বাটনের বদলে একই মেনুতে
    var sa = addSnd(document.getElementById("moreMenu"), "block w-full text-left px-4 py-2.5 hover:bg-brand-50 hover:text-brand-700 whitespace-nowrap border-t border-slate-100");
    var sb = addSnd(document.getElementById("mobileMenu"), "block w-full text-left px-5 py-3 font-medium border-t border-slate-100 hover:bg-brand-50");
    if (sa || sb || document.querySelector(".ss-snd-item")) {
      var s2 = document.createElement("style");
      s2.textContent = "#ssSndBtn{display:none!important}";
      document.head.appendChild(s2);
      sndSync(); setTimeout(sndSync, 800); setTimeout(sndSync, 2500);
    }
  }
  function sndOn() { try { return !!(window.SS_SND && window.SS_SND.enabled()); } catch (e) { return false; } }
  function sndLabel() { return sndOn() ? "🔔 শব্দ: চালু" : "🔕 শব্দ: বন্ধ"; }
  function sndSync() { document.querySelectorAll(".ss-snd-item").forEach(function (x) { x.textContent = sndLabel(); }); }
  function addSnd(host, cls) {
    if (!host || host.querySelector(".ss-snd-item")) return false;
    var b = document.createElement("button");
    b.type = "button"; b.className = "ss-snd-item " + cls; b.textContent = sndLabel();
    b.addEventListener("click", function (e) { e.stopPropagation(); if (window.SS_SND) { window.SS_SND.toggle(); } sndSync(); });
    host.appendChild(b); return true;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
