/* অ্যাডমিন: চালু/বন্ধ-ধরনের চেকবক্স স্বয়ংক্রিয়ভাবে টগল সুইচে বদলায় */
(function () {
  "use strict";
  var st = document.createElement("style");
  st.textContent = "input.tg-sw{-webkit-appearance:none;appearance:none;flex:none;position:relative;width:50px!important;height:28px!important;border-radius:999px;background:#dc2626;border:0;outline:0;cursor:pointer;transition:background .18s;box-shadow:inset 0 1px 3px rgba(0,0,0,.25);margin:0}"
    + "input.tg-sw::before{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.35);transition:transform .18s}"
    + "input.tg-sw:checked{background:#16a34a}input.tg-sw:checked::before{transform:translateX(22px)}"
    + "input.tg-sw:focus-visible{box-shadow:0 0 0 3px rgba(27,42,166,.35)}input.tg-sw:disabled{opacity:.5}"
    + "label.tg-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px}";
  document.head.appendChild(st);
  var RE = /(দেখান|দেখানো|চালু|বন্ধ|সক্রিয়|নিষ্ক্রিয়|প্রকাশ|লুকান|আছে\?|অন\b|অফ\b|সক্রিয়|হবে\b)/;
  var SKIP = /(নির্বাচন|সব বাছাই|সবাই|সিলেক্ট)/;
  function one(cb) {
    if (cb.__tg || cb.classList.contains("tg-sw") || cb.type !== "checkbox") return;
    var lb = cb.closest("label"); if (!lb) return;
    if (cb.hasAttribute("data-hs") || cb.hasAttribute("data-pick") || cb.dataset.noTg !== undefined) return;
    var t = (lb.textContent || "").replace(/\s+/g, " ").trim();
    if (!t || t.length > 90 || SKIP.test(t) || !RE.test(t)) return;
    cb.__tg = 1; cb.classList.add("tg-sw"); lb.classList.add("tg-row");
    if (cb.nextSibling === null && lb.firstElementChild === cb) { lb.appendChild(cb); }   // সুইচ ডানে
    else if (lb.firstElementChild === cb) lb.appendChild(cb);
  }
  function scan(root) { (root || document).querySelectorAll("input[type=checkbox]").forEach(one); }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.matches && n.matches("input[type=checkbox]")) one(n); else scan(n); } }); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { scan(); }); else scan();
})();
