/* NUAC শিক্ষার্থীর জন্য সাইটের নাম: সাইন-ইন করা ভর্তিকৃত NUAC শিক্ষার্থী হেডার/ফুটার/হিরোতে
   "NUAC — National University Admission Coaching" দেখে। অন্য সবাই ও সাইন-ইনের আগে "সময় সোপান"।
   শুধু ওই ডিভাইসে একটি ছোট চিহ্ন (ss_prog) থাকে যাতে পেজ খুলতেই নাম ঠিক থাকে; লগআউটে মুছে যায়। */
(function () {
  "use strict";
  var FULL = "National University Admission Coaching", FLAG = "ss_prog", on = false, ORIG = "__nuacOrig";
  var title0 = document.title;
  function flag(v) { try { if (v) localStorage.setItem(FLAG, "NUAC"); else localStorage.removeItem(FLAG); } catch (e) {} }
  function has() { try { return localStorage.getItem(FLAG) === "NUAC"; } catch (e) { return false; } }
  function targets() {
    var out = [], roots = document.querySelectorAll("header, footer, #home h1");
    roots.forEach(function (r) {
      r.querySelectorAll("span,p,a,b,h1,div").forEach(function (el) {
        if (el.children.length && !(el.children.length === 1 && el.firstElementChild.classList.contains("ss-brand"))) return;
        var t = (el.textContent || "").trim();
        if (el.id === "ssClock" || el.id === "ssCal") return;
        if (t === "সময় সোপান" || t === "সময় সোপান") out.push([el, r.tagName === "FOOTER" ? FULL + " (NUAC)" : "NUAC"]);
        else if (/^স্বপ্ন থেকে সাফল্যে/.test(t) && t.length < 80) out.push([el, FULL]);
      });
    });
    return out;
  }
  function apply() {
    on = true;
    targets().forEach(function (x) {
      var el = x[0]; if (el[ORIG] === undefined) el[ORIG] = el.innerHTML;
      el.textContent = x[1]; el.setAttribute("data-nuac", "1");
      if (/NUAC/.test(x[1]) || x[1] === FULL) { el.style.fontFamily = "inherit"; el.style.letterSpacing = "0"; }
    });
    document.title = "NUAC — " + FULL;
  }
  function revert() {
    if (!on) return; on = false;
    document.querySelectorAll("[data-nuac]").forEach(function (el) {
      if (el[ORIG] !== undefined) { el.innerHTML = el[ORIG]; delete el[ORIG]; }
      el.removeAttribute("data-nuac"); el.style.fontFamily = ""; el.style.letterSpacing = "";
    });
    document.title = title0;
  }
  window.nuacIs = function () { return on; };
  function tick() {
    var a; try { a = typeof au !== "undefined" ? au : null; } catch (e) { a = null; }
    if (!a) return;
    if (a.user && a.profile) {
      if (a.profile.prog === "NUAC") { flag(true); apply(); } else { flag(false); revert(); }
    } else if (a.ready && !a.user) { flag(false); revert(); }
  }
  function boot() {
    if (has()) { setTimeout(apply, 0); setTimeout(apply, 700); }
    setInterval(tick, 800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
