/* অ্যাডমিনের বাছা ব্যানারের রং বসায় */
(function () {
  try {
    var api = (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; if (!api) return;
    var col = null;
    var apply = function () {
      if (!col) return;
      document.querySelectorAll('div[role="status"].bg-gold-500').forEach(function (el) {
        if (col.bg) { el.style.setProperty("background", col.bg, "important"); }
        if (col.fg) { el.style.setProperty("color", col.fg, "important"); el.querySelectorAll("a,button").forEach(function (x) { x.style.color = col.fg; }); }
      });
    };
    fetch(api + (api.indexOf("?") > -1 ? "&" : "?") + "action=banner&_=" + Math.floor(Date.now() / 60000), { cache: "no-store" })
      .then(function (r) { return r.json(); }).then(function (d) { if (d && d.on && (d.bg || d.fg)) { col = { bg: d.bg, fg: d.fg }; apply(); } }).catch(function () {});
    new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
