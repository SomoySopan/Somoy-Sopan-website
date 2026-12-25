/* লাইট ↔ নাইট বদলের সময় নরম ট্রানজিশন */
(function () {
  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var h = document.documentElement, t;
    var sig = function () { return (h.classList.contains("dark") ? "d" : "l") + "|" + (h.getAttribute("data-theme") || ""); };
    var last = sig();
    new MutationObserver(function () {
      var s = sig(); if (s === last) return; last = s;
      h.classList.add("ss-tt");
      clearTimeout(t); t = setTimeout(function () { h.classList.remove("ss-tt"); }, 550);
    }).observe(h, { attributes: true, attributeFilter: ["class", "data-theme"] });
  } catch (e) {}
})();
