/* অ্যাডমিন প্যানেলের নতুন চেহারা: ওপরের বারে লোগো-চিপ (শুধু সাজসজ্জা) */
(function () {
  "use strict";
  try {
    var h = document.querySelector("#app>header>div"), l = h && h.querySelector(".min-w-0");
    if (!h || !l || h.querySelector(".t2-logo")) return;
    var w = document.createElement("div"); w.className = "flex items-center gap-2.5 min-w-0";
    var img = document.createElement("img"); img.className = "t2-logo"; img.alt = ""; img.src = "icon-192.png?v=2";
    l.parentNode.insertBefore(w, l); w.appendChild(img); w.appendChild(l);
  } catch (e) {}
})();
