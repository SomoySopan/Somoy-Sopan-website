/* সময় সোপান — লোডিং চিহ্ন: লোগোর মতো ঘড়ির দাগগুলো একটার পর একটা জ্বলে ঘোরে।
   "লোড হচ্ছে…" লেখার ওপরে ও পুরনো ঘুরন্ত বৃত্তের (animate-spin) জায়গায় নিজে নিজে বসে। */
(function () {
  "use strict";
  if (window.ssTickLoader) return;
  var N = 60, DUR = 1.5;
  var cs = document.currentScript, base = "";
  try { base = cs && cs.src ? cs.src.replace(/[^\/?#]*([?#].*)?$/, "") : ""; } catch (e) {}
  var CX = 168.4, CY = 209.6, R1 = 268, R2 = 304;
  function ticks() {
    var h = "";
    for (var i = 0; i < N; i++) {
      var maj = i % 5 === 0, r1 = maj ? R1 - 22 : R1 - 6, a = (i / N) * Math.PI * 2;
      h += '<line class="ss-tk" x1="' + (CX + Math.sin(a) * r1).toFixed(1) + '" y1="' + (CY - Math.cos(a) * r1).toFixed(1) + '" x2="' + (CX + Math.sin(a) * R2).toFixed(1) + '" y2="' + (CY - Math.cos(a) * R2).toFixed(1) + '" stroke-width="' + (maj ? 12 : 6) + '" style="animation-delay:-' + (DUR - (i / N) * DUR).toFixed(3) + 's"/>';
    }
    return h;
  }
  var TK = ticks();
  window.ssTickLoader = function (px) {
    var z = px || 56;
    return '<span class="ss-tl" role="status" aria-label="লোড হচ্ছে" style="width:' + z + (typeof z === "number" ? "px" : "") + ";height:" + z + (typeof z === "number" ? "px" : "") + '"><svg viewBox="-180 -160 740 740" width="100%" height="100%" stroke="currentColor" aria-hidden="true"><image href="' + base + 'logo-mark.png" x="0" y="0" width="520" height="501"/>' + TK + "</svg></span>";
  };
  var st = document.createElement("style");
  st.textContent = ".ss-tl{display:block;margin:0 auto 8px;color:#2a3cbe;background:#fff;border-radius:22%;box-shadow:0 2px 8px rgba(15,23,90,.18);overflow:hidden}"
    + ".ss-tk{opacity:.22;animation:sstk " + DUR + "s linear infinite}"
    + "@keyframes sstk{0%{opacity:1}40%{opacity:.22}100%{opacity:.22}}"
    + ".ss-lt{font-size:0!important;line-height:0!important}"
    + ".ss-tl.ss-sp{margin:0 auto;width:100%;height:100%}"
    + "@media (prefers-reduced-motion:reduce){.ss-tk{animation-duration:3s}}";
  (document.head || document.documentElement).appendChild(st);

  var RE = /(^|[\s,])লোড হচ্ছে/;
  function textOnly(el) { return el.childNodes.length === 1 && el.firstChild.nodeType === 3; }
  function fixEl(el) {
    if (el.nodeType !== 1 || el.getAttribute("data-tl")) return;
    if (el.classList && el.classList.contains("animate-spin")) {
      el.setAttribute("data-tl", "1"); el.classList.remove("animate-spin");
      el.style.border = "0"; el.style.background = "none";
      el.innerHTML = window.ssTickLoader("100%").replace('class="ss-tl"', 'class="ss-tl ss-sp"');
      return;
    }
    var tg = el.tagName;
    if ((tg === "P" || tg === "DIV" || tg === "SPAN") && textOnly(el)) {
      var t = el.textContent;
      if (t.length < 80 && RE.test(t) && t.indexOf("আপলোড") < 0) {
        el.setAttribute("data-tl", "1");
        var tn = el.firstChild, sp = document.createElement("span");
        sp.className = "ss-lt"; sp.setAttribute("data-tl", "1"); el.replaceChild(sp, tn); sp.appendChild(tn);   // "লোড হচ্ছে…" লেখা দেখা যাবে না (স্ক্রিন-রিডারের জন্য থাকে)
        el.insertAdjacentHTML("afterbegin", window.ssTickLoader(el.className.indexOf("py-") > -1 ? 56 : 40));
      }
    }
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    fixEl(root);
    var q = root.querySelectorAll ? root.querySelectorAll("p,div,span,.animate-spin") : [];
    for (var i = 0; i < q.length; i++) fixEl(q[i]);
  }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      for (var j = 0; j < m.addedNodes.length; j++) scan(m.addedNodes[j]);
      if (m.type === "characterData" && m.target.parentNode) fixEl(m.target.parentNode);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) scan(document.body); else document.addEventListener("DOMContentLoaded", function () { scan(document.body); });
})();
