/* ক্যালকুলেটর মেনু — থ্রি-ডট/মোবাইল মেনুতে "🧮 ক্যালকুলেটর" ও তিনটি সাব-অপশন */
(function () {
  var OPTS = [["simple", "সাধারণ ক্যালকুলেটর"], ["100", "সায়েন্টিফিক ক্যালকুলেটর ১০০ MS"], ["991", "সায়েন্টিফিক ক্যালকুলেটর 991"]];
  var loading = null;
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function ensure() { if (window.SSCalc) return Promise.resolve(); if (!loading) loading = load("calc-engine.js?v=1").then(function () { return load("calc.js?v=1"); }); return loading; }
  function open(m) { ensure().then(function () { window.SSCalc.open(m); }).catch(function () { alert("ক্যালকুলেটর লোড হয়নি — ইন্টারনেট দেখুন।"); loading = null; }); }
  function block(cls) {
    var w = document.createElement("div"); w.className = "ssc-wrap"; var b = document.createElement("button"); b.type = "button"; b.className = cls + " ssc-main"; b.innerHTML = "🧮 ক্যালকুলেটর <span class='ssc-arr'>▸</span>";
    var sub = document.createElement("div"); sub.className = "ssc-sub"; sub.hidden = true;
    OPTS.forEach(function (o) { var a = document.createElement("button"); a.type = "button"; a.className = cls + " ssc-opt"; a.textContent = o[1]; a.onclick = function (e) { e.stopPropagation(); open(o[0]); document.querySelectorAll(".ssc-sub").forEach(function (s) { s.hidden = true; }); var mm = document.getElementById("moreMenu"); if (mm) mm.classList.add("hidden"); }; sub.appendChild(a); });
    b.onclick = function (e) { e.stopPropagation(); sub.hidden = !sub.hidden; b.querySelector(".ssc-arr").textContent = sub.hidden ? "▸" : "▾"; };
    w.appendChild(b); w.appendChild(sub); return w;
  }
  function init() {
    var mm = document.querySelector("#mobileMenu > div"), dm = document.getElementById("moreMenu");
    function tl(cls) { var a = document.createElement("a"); a.href = "tour.html"; a.className = cls + " ssc-tour"; a.textContent = "🏫 কোচিং ঘুরে দেখুন"; return a; }
    if (mm && !mm.querySelector(".ssc-tour")) mm.appendChild(tl("mnav px-3 py-3 rounded-lg hover:bg-brand-50 block"));
    if (dm && !dm.querySelector(".ssc-tour")) dm.appendChild(tl("block w-full text-left px-4 py-2 text-sm hover:bg-slate-50"));
    if (mm && !mm.querySelector(".ssc-wrap")) mm.appendChild(block("mnav px-3 py-3 rounded-lg hover:bg-brand-50 text-left w-full"));
    if (dm && !dm.querySelector(".ssc-wrap")) dm.appendChild(block("block w-full text-left px-4 py-2 text-sm hover:bg-slate-50"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.ssOpenCalc = open;
})();
