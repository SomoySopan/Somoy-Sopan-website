/* থিম বদলের সূর্যগ্রহণ অ্যানিমেশন (লাইট ⇄ ডার্ক), ~১.৫ সেকেন্ড, পূর্ণ স্ক্রিন */
(function () {
  "use strict";
  if (window.__tfx2) return; window.__tfx2 = 1;
  var h = document.documentElement, D = document;
  if (!window.requestAnimationFrame) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isDark = function () { return h.classList.contains("dark"); };
  var last = isDark(), busy = false, T = 1500;
  var LIGHT = [244, 241, 232], DARK = [7, 9, 15];
  function sm(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(",") + ")"; }
  var N = 110, P = [], S = [], i;
  for (i = 0; i < N; i++) P.push({ a: Math.random() * 6.283, r: 0.15 + Math.random() * 0.95, v: 0.6 + Math.random() * 0.8, h: Math.random() });
  for (i = 0; i < 70; i++) S.push({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.2, p: Math.random() * 6 });
  function render(c, w, ht, u, ts) {
    var cx = w / 2, cy = ht / 2, R = Math.min(w, ht) * 0.13, bg = sm(0.3, 0.65, u);
    c.fillStyle = mix(LIGHT, DARK, bg); c.fillRect(0, 0, w, ht);
    var sg = 1 - sm(0.4, 0.6, u);
    if (sg > 0.01) { var g = c.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 2.6); g.addColorStop(0, "rgba(255,226,120," + (0.95 * sg) + ")"); g.addColorStop(1, "rgba(255,200,80,0)"); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 2.6, 0, 6.283); c.fill(); c.fillStyle = "rgba(255,214,90," + sg + ")"; c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.fill(); }
    var star = sm(0.6, 1, u);
    if (star > 0.01) S.forEach(function (s) { c.fillStyle = "rgba(255,255,255," + (star * (0.35 + 0.45 * Math.sin(ts / 400 + s.p))) + ")"; c.beginPath(); c.arc(s.x * w, s.y * ht, s.s, 0, 6.283); c.fill(); });
    var mp = sm(0, 0.45, u), mx = cx - (1 - mp) * R * 3.4, dk = sm(0.3, 0.46, u), m = Math.round(200 - 195 * dk);
    c.fillStyle = "rgb(" + m + "," + (m + 2) + "," + (m + 6) + ")"; c.beginPath(); c.arc(mx, cy, R * 1.04, 0, 6.283); c.fill();
    var ring = sm(0.38, 0.5, u) * (1 - 0.65 * sm(0.85, 1, u));
    if (ring > 0.01) { c.strokeStyle = "rgba(255,255,255," + ring * 0.9 + ")"; c.lineWidth = 2; c.shadowColor = "rgba(255,255,255,.8)"; c.shadowBlur = 14; c.beginPath(); c.arc(cx, cy, R * 1.06, 0, 6.283); c.stroke(); c.shadowBlur = 0; }
    var pa = sm(0.38, 0.5, u) * (1 - sm(0.7, 0.92, u));
    if (pa > 0.01) P.forEach(function (p) { var r = R * 1.2 + p.r * Math.max(w, ht) * 0.55 * sm(0.38, 0.9, u) * p.v, a = p.a + u * 3.2 * p.v, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, a2 = a - 0.18, x2 = cx + Math.cos(a2) * (r - 6), y2 = cy + Math.sin(a2) * (r - 6); c.strokeStyle = "hsla(" + (25 + 250 * sm(0.4, 0.85, u) * (0.5 + p.h * 0.5)) + ",90%,62%," + pa * 0.85 + ")"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x, y); c.stroke(); });
  }
  function play(toDark) {
    if (busy || reduce) return; busy = true;
    var cv = D.createElement("canvas"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = innerWidth, ht = innerHeight;
    cv.width = w * dpr; cv.height = ht * dpr; cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:2147483600;pointer-events:none";
    D.body.appendChild(cv); var c = cv.getContext("2d"); c.scale(dpr, dpr); var t0 = 0;
    (function f(ts) {
      if (!t0) t0 = ts; var t = Math.min(1, (ts - t0) / T), u = toDark ? t : 1 - t;
      c.clearRect(0, 0, w, ht); render(c, w, ht, u, ts);
      cv.style.opacity = t > 0.8 ? String(1 - sm(0.8, 1, t)) : "1";
      if (t < 1) requestAnimationFrame(f); else { cv.remove(); busy = false; }
    })(performance.now());
  }
  new MutationObserver(function () { var d = isDark(); if (d !== last) { last = d; if (D.body) play(d); } }).observe(h, { attributes: true, attributeFilter: ["class", "data-theme"] });
})();
