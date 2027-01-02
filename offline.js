/* অফলাইন/অনলাইন বার্তা: নেট না থাকলে সংরক্ষিত তথ্য দেখানোর কথা জানায়; ফিরলে "নতুন তথ্য নিন" বাটন */
(function () {
  "use strict";
  var bar = null, was = false;
  function show(html, bg) {
    if (!bar) { bar = document.createElement("div"); bar.style.cssText = "position:fixed;left:8px;right:8px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147483100;border-radius:12px;padding:10px 14px;font:600 13px system-ui,'Noto Sans Bengali',sans-serif;color:#fff;text-align:center;box-shadow:0 6px 20px #0006"; document.body.appendChild(bar); }
    bar.style.background = bg; bar.innerHTML = html; bar.style.display = "block";
  }
  function off() { was = true; show("📴 ইন্টারনেট নেই — জমা করা তথ্য দেখানো হচ্ছে", "#b45309"); }
  function on() {
    if (!was) return; show("✅ ইন্টারনেট ফিরেছে — <u style='cursor:pointer'>🔄 নতুন তথ্য নিন</u>", "#15803d");
    bar.onclick = function () { location.reload(); }; setTimeout(function () { if (bar) bar.style.display = "none"; }, 9000);
  }
  function init() { window.addEventListener("offline", off); window.addEventListener("online", on); if (navigator.onLine === false) off(); }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
