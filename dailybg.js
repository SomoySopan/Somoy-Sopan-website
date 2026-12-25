/* প্রতিদিন বদলানো ব্যাকগ্রাউন্ড ছবি (অ্যাডমিন প্যানেল থেকে আপলোড) */
(function () {
  try {
    var api = (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; if (!api) return;
    var KEY = "ss_bg_list";
    function pick(list) {
      if (!list || !list.length) return;
      var day = Math.floor((Date.now() + 6 * 3600 * 1000) / 86400000);
      var url = list[day % list.length];
      var img = new Image();
      img.onload = function () {
        var el = document.getElementById("ssBg");
        if (!el) { el = document.createElement("div"); el.id = "ssBg"; document.body.insertBefore(el, document.body.firstChild); }
        el.style.backgroundImage = 'url("' + url + '")';
        document.documentElement.classList.add("ss-dbg");
        requestAnimationFrame(function () { el.classList.add("on"); });
      };
      img.src = url;
    }
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (cached && cached.list) pick(cached.list);
    fetch(api + (api.indexOf("?") > -1 ? "&" : "?") + "action=bg&_=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) return;
        try { localStorage.setItem(KEY, JSON.stringify({ list: d.list || [] })); } catch (e) {}
        if (!cached || JSON.stringify(cached.list) !== JSON.stringify(d.list || [])) {
          if (!d.list || !d.list.length) { var el = document.getElementById("ssBg"); if (el) el.remove(); document.documentElement.classList.remove("ss-dbg"); }
          else pick(d.list);
        }
      }).catch(function () {});
  } catch (e) {}
})();
