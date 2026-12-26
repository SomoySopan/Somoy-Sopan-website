/* ভাসমান "অ্যাপ ইনস্টল" বাটন — ইনস্টল করা থাকলে বা অ্যাপ হিসেবে খুললে দেখায় না */
(function () {
  "use strict";
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true || /[?&]src=app/.test(location.search);
  if (standalone) return;
  try { if (localStorage.getItem("ss_adm_installed") === "1") return; } catch (e) {}
  var ev = null;
  window.addEventListener("beforeinstallprompt", function (e) { ev = e; });
  window.addEventListener("appinstalled", function () { try { localStorage.setItem("ss_adm_installed", "1"); } catch (e) {} var b = document.getElementById("ssInstBtn"); if (b) b.remove(); closeM(); });

  var ua = navigator.userAgent || "";
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|Line/.test(ua);
  var isAndroid = /Android/.test(ua);

  var css = document.createElement("style");
  css.textContent = "#ssInstBtn{position:fixed;right:18px;bottom:calc(168px + env(safe-area-inset-bottom));z-index:49;display:flex;align-items:center;gap:6px;height:46px;padding:0 14px 0 12px;border-radius:9999px;border:2px solid #f0b000;background:#141f85;color:#fff;font:700 13px/1 system-ui,sans-serif;box-shadow:0 6px 16px rgba(20,31,133,.4);cursor:pointer}" +
    "#ssInstBtn svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
    "#ssInstM{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}" +
    "#ssInstM .bx{background:#fff;width:100%;max-width:440px;border-radius:20px 20px 0 0;padding:20px 20px 28px;font-family:system-ui,sans-serif;color:#1f2937}" +
    "#ssInstM h3{margin:0 0 10px;font-size:19px;color:#141f85}#ssInstM ol{margin:0 0 14px;padding-left:22px;line-height:1.8;font-size:15px}" +
    "#ssInstM button{width:100%;padding:12px;border-radius:12px;background:#141f85;color:#fff;font-weight:700;border:0;font-size:15px}";
  document.head.appendChild(css);

  var b = document.createElement("button");
  b.id = "ssInstBtn"; b.type = "button"; b.setAttribute("aria-label", "অ্যাপ ইনস্টল করুন");
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg><span>অ্যাডমিন অ্যাপ ইনস্টল</span>';
  document.body.appendChild(b);

  function closeM() { var m = document.getElementById("ssInstM"); if (m) m.remove(); }
  function modal(title, steps) {
    closeM();
    var m = document.createElement("div"); m.id = "ssInstM";
    m.innerHTML = '<div class="bx" role="dialog" aria-label="অ্যাপ ইনস্টল"><h3>📲 ' + title + '</h3><ol>' + steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ol><button type="button" id="ssInstX">বুঝেছি</button></div>';
    m.addEventListener("click", function (e) { if (e.target === m || e.target.id === "ssInstX") closeM(); });
    document.body.appendChild(m);
  }
  b.addEventListener("click", function () {
    if (ev) {
      ev.prompt();
      var p = ev; ev = null;
      Promise.resolve(p.userChoice).then(function (c) { if (c && c.outcome === "accepted") { try { localStorage.setItem("ss_adm_installed", "1"); } catch (e) {} b.remove(); } }).catch(function () {});
      return;
    }
    if (isIOS) {
      if (!isSafari) return modal("Safari-তে খুলুন", ["এই পাতার লিংক কপি করুন", "<b>Safari</b> ব্রাউজারে লিংকটি খুলুন", "তারপর এই বাটনে আবার চাপুন"]);
      return modal("iPhone-এ অ্যাপ ইনস্টল", ["নিচের মেনু থেকে <b>Share</b> (⬆️ তীর চিহ্ন) চাপুন", "স্ক্রল করে <b>Add to Home Screen</b> বাছুন", "ওপরে ডানে <b>Add</b> চাপুন — হোম স্ক্রিনে \"সময় সোপান\" অ্যাপ চলে আসবে"]);
    }
    if (isAndroid) return modal("অ্যাপ ইনস্টল করুন", ["ব্রাউজারের ডানদিকের ওপরের <b>⋮</b> মেনু চাপুন", "<b>Install app</b> বা <b>Add to Home screen</b> বাছুন", "<b>Install</b> চাপুন — হোম স্ক্রিনে অ্যাপ চলে আসবে"]);
    modal("অ্যাপ ইনস্টল করুন", ["ঠিকানা-বারের ডানদিকে <b>ইনস্টল (⊕)</b> আইকন খুঁজুন, অথবা ব্রাউজার মেনু খুলুন", "<b>Install সময় সোপান</b> বা <b>Add to Home screen</b> বাছুন", "Chrome বা Edge ব্রাউজারে সবচেয়ে ভালো কাজ করে"]);
  });
})();
