/* ডার্ক মোডে লেখা ও ব্যাকগ্রাউন্ড প্রায় একই রং হলে লেখার রং স্বয়ংক্রিয়ভাবে ঠিক করে (লাইট মোডে কিছু বদলায় না) */
(function () {
  "use strict";
  if (window.__ssContrast) return; window.__ssContrast = 1;
  var root = document.documentElement, MIN = 4.5, LIGHT = [229, 233, 245], DARK = [11, 18, 32], BASE = [11, 18, 32];
  var fixed = [];           // [{el, prev, prio}]
  var SKIP = /^(SCRIPT|STYLE|SVG|PATH|IMG|CANVAS|INPUT|TEXTAREA|SELECT|OPTION|NOSCRIPT|IFRAME|VIDEO|AUDIO|HEAD|META|LINK)$/i;

  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);
    return [p[0], p[1], p[2], p.length > 3 && !isNaN(p[3]) ? p[3] : 1];
  }
  function lum(c) { var a = [c[0], c[1], c[2]].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b), hi = Math.max(x, y), lo = Math.min(x, y); return (hi + 0.05) / (lo + 0.05); }
  function bgOf(el) {           // মিশ্রিত ব্যাকগ্রাউন্ড; নিশ্চিত না হলে null (ছবি/গ্র্যাডিয়েন্ট)
    var layers = [], n = el;
    while (n && n.nodeType === 1) {
      var cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none") {
        if (/url\(/.test(cs.backgroundImage)) return null;
        var gm = cs.backgroundImage.match(/rgba?\([^)]+\)/g);          // গ্র্যাডিয়েন্ট: রঙগুলোর গড়
        if (!gm) return null;
        var sum = [0, 0, 0], k = 0;
        gm.forEach(function (g) { var q = parse(g); if (q && q[3] > 0.5) { sum[0] += q[0]; sum[1] += q[1]; sum[2] += q[2]; k++; } });
        if (!k) return null;
        layers.push([sum[0] / k, sum[1] / k, sum[2] / k, 1]); break;
      }
      var c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
      n = n.parentElement;
    }
    var out = BASE.slice();
    for (var i = layers.length - 1; i >= 0; i--) { var l = layers[i], a = l[3]; out = [l[0] * a + out[0] * (1 - a), l[1] * a + out[1] * (1 - a), l[2] * a + out[2] * (1 - a)]; }
    return out;
  }
  function hasText(el) { for (var i = 0; i < el.childNodes.length; i++) { var c = el.childNodes[i]; if (c.nodeType === 3 && c.nodeValue.trim()) return true; } return false; }

  function check(el) {
    if (SKIP.test(el.tagName) || el.__cfx || !hasText(el)) return;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return;
    var fg = parse(cs.color); if (!fg) return;
    var bg = bgOf(el); if (!bg) return;
    var a = fg[3]; var eff = [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a)];
    if (ratio(eff, bg) >= MIN) return;
    var pick = ratio(LIGHT, bg) >= ratio(DARK, bg) ? LIGHT : DARK;
    var sat = Math.max(fg[0], fg[1], fg[2]) - Math.min(fg[0], fg[1], fg[2]);
    if (sat > 50 && a >= 0.99) {                                   // রঙিন লেখা: একই রং ধরে হালকা/গাঢ় করি
      for (var t = 0.1; t <= 1.001; t += 0.1) {
        var mx = [fg[0] + (pick[0] - fg[0]) * t, fg[1] + (pick[1] - fg[1]) * t, fg[2] + (pick[2] - fg[2]) * t];
        if (ratio(mx, bg) >= MIN) { pick = [Math.round(mx[0]), Math.round(mx[1]), Math.round(mx[2])]; break; }
      }
    }
    fixed.push({ el: el, prev: el.style.getPropertyValue("color"), prio: el.style.getPropertyPriority("color") });
    el.__cfx = 1;
    el.style.setProperty("color", "rgb(" + pick.join(",") + ")", "important");
  }
  function restore() {
    fixed.forEach(function (f) { try { if (f.prev) f.el.style.setProperty("color", f.prev, f.prio); else f.el.style.removeProperty("color"); f.el.__cfx = 0; } catch (e) {} });
    fixed = [];
  }

  function unfix(el) {
    for (var i = 0; i < fixed.length; i++) if (fixed[i].el === el) { var f = fixed[i]; if (f.prev) el.style.setProperty("color", f.prev, f.prio); else el.style.removeProperty("color"); el.__cfx = 0; fixed.splice(i, 1); return; }
  }
  var queue = [], busy = false;
  function enqueue(node) { if (node && node.nodeType === 1) queue.push(node); if (!busy) { busy = true; setTimeout(pump, 150); } }
  function pump() {
    var t0 = Date.now(); busy = false;
    if (!root.classList.contains("dark")) { queue = []; return; }
    while (queue.length && Date.now() - t0 < 12) {
      var n = queue.shift(); if (!n.isConnected) continue;
      check(n); var kids = n.getElementsByTagName("*");
      for (var i = 0; i < kids.length; i++) check(kids[i]);
    }
    if (queue.length) { busy = true; setTimeout(pump, 30); }
  }
  function full() { restore(); if (root.classList.contains("dark") && document.body) enqueue(document.body); }

  var wasDark = root.classList.contains("dark");
  new MutationObserver(function () { var d = root.classList.contains("dark"); if (d !== wasDark) { wasDark = d; setTimeout(full, 80); } }).observe(root, { attributes: true, attributeFilter: ["class"] });
  function watch() {
    if (!document.body) return;
    new MutationObserver(function (ms) {
      if (!root.classList.contains("dark")) return;
      ms.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(enqueue);
        else if (m.target.nodeType === 1) { if (m.target.__cfx) unfix(m.target); enqueue(m.target); }
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    full();
    setTimeout(full, 2500); setTimeout(full, 6000);     // দেরিতে লোড হওয়া অংশের জন্য
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
