/* সময় সোপান — সর্ট ও প্রিয় (⭐) সহায়ক। সবকিছু শিক্ষার্থীর নিজের ফোনে (localStorage) থাকে। */
(function () {
  var K_FAV = "ss_fav", K_SUB = "ss_pref_sub", K_MODE = "ss_sort_";
  function jget(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(t) { var m = String(t || "").replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }).match(/\d+/); return m ? +m[0] : 9999; }
  function ts(v) { if (v == null || v === "") return 0; if (typeof v === "number") return v; var t = Date.parse(v); return isNaN(t) ? 0 : t; }

  var MODES = [
    ["st", "🔖 সাধারণ ক্রম"],
    ["ch", "📚 অধ্যায় অনুযায়ী"],
    ["new", "🆕 নতুন আগে"],
    ["old", "🕰️ পুরোনো আগে"],
    ["fav", "⭐ প্রিয় আগে"],
    ["sub", "🎯 আমার বিষয় আগে"],
    ["todo", "👀 না-দেখা / না-দেওয়া আগে"]
  ];

  var S = {
    fav: function () { return jget(K_FAV, {}); },
    isFav: function (id) { return !!S.fav()[id]; },
    toggleFav: function (id) { var f = S.fav(); if (f[id]) delete f[id]; else f[id] = 1; jset(K_FAV, f); return !!f[id]; },
    mySubject: function () { return jget(K_SUB, ""); },
    setSubject: function (s) { jset(K_SUB, s || ""); },
    mode: function (scope, def) { return jget(K_MODE + scope, def || "ch"); },
    setMode: function (scope, m) { jset(K_MODE + scope, m); },
    star: function (id) { var on = S.isFav(id); return '<span role="button" tabindex="0" data-fav="' + esc(id) + '" aria-label="প্রিয়" style="cursor:pointer;font-size:22px;line-height:1;padding:4px 6px;color:' + (on ? "#f0b000" : "#94a3b8") + '">' + (on ? "★" : "☆") + "</span>"; },
    /* মেনু: scope = পাতার নাম; subjects = বিষয়ের তালিকা; modes = ব্যবহারযোগ্য ধরন */
    bar: function (scope, o) {
      o = o || {}; var modes = (o.modes || ["st", "ch", "new", "old", "fav", "sub", "todo"]);
      var cur = S.mode(scope, o.def); if (modes.indexOf(cur) < 0) cur = modes[0];
      var h = '<div class="ss-sort" data-sortscope="' + esc(scope) + '" style="grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0"><label style="font-size:13px;color:#475569;font-weight:600">↕ সাজান:</label><select data-sortsel style="padding:6px 10px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font:inherit;font-size:14px">';
      MODES.forEach(function (m) { if (modes.indexOf(m[0]) >= 0) h += '<option value="' + m[0] + '"' + (m[0] === cur ? " selected" : "") + ">" + m[1] + "</option>"; });
      h += "</select>";
      if (o.subjects && o.subjects.length && modes.indexOf("sub") >= 0) {
        var ms = S.mySubject();
        h += '<select data-sortsub style="padding:6px 10px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;font:inherit;font-size:14px"><option value="">আমার বিষয়: বাছুন</option>' + o.subjects.map(function (s) { return '<option value="' + esc(s) + '"' + (s === ms ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") + "</select>";
      }
      return h + "</div>";
    },
    /* items: ক্রমানুযায়ী সাজানো তালিকা। g = সহায়ক ফাংশনের অবজেক্ট */
    sort: function (items, mode, g) {
      g = g || {};
      if (mode === "st") return items.slice();
      var id = g.id || function (i) { return i.id; }, sub = g.subject || function (i) { return i.subject; }, ch = g.chapter || function (i) { return i.chapter; },
        tm = g.time || function (i) { return ts(i.created || i.date || i.start || i.addedAt || i.ts); }, todo = g.todo || function () { return false; }, title = g.title || function (i) { return i.title; };
      var my = S.mySubject(), fav = S.fav();
      var idx = items.map(function (it, n) { return [it, n]; });
      function cmp(a, b) {
        var x = a[0], y = b[0], r = 0;
        if (mode === "new") r = tm(y) - tm(x);
        else if (mode === "old") r = tm(x) - tm(y);
        else if (mode === "fav") r = (fav[id(y)] ? 1 : 0) - (fav[id(x)] ? 1 : 0);
        else if (mode === "sub") r = (my && sub(y) === my ? 1 : 0) - (my && sub(x) === my ? 1 : 0);
        else if (mode === "todo") r = (todo(y) ? 1 : 0) - (todo(x) ? 1 : 0);
        else r = (num(ch(x)) - num(ch(y))) || String(ch(x) || "").localeCompare(String(ch(y) || ""), "bn");
        if (r) return r;
        if (mode !== "ch") { r = (num(ch(x)) - num(ch(y))); if (r) return r; }
        return String(title(x) || "").localeCompare(String(title(y) || ""), "bn") || a[1] - b[1];
      }
      return idx.sort(cmp).map(function (p) { return p[0]; });
    },
    num: num, ts: ts
  };
  /* ⭐ চাপ ও মেনু বদল — একবারই বাঁধা; পাতা আবার আঁকার ফাংশন window.ssSortRedraw[scope] */
  window.ssSortRedraw = window.ssSortRedraw || {};
  document.addEventListener("click", function (e) {
    var st = e.target.closest && e.target.closest("[data-fav]");
    if (!st) return;
    e.preventDefault(); e.stopPropagation();
    var on = S.toggleFav(st.getAttribute("data-fav"));
    st.textContent = on ? "★" : "☆"; st.style.color = on ? "#f0b000" : "#94a3b8";
        [].forEach.call(document.querySelectorAll(".ss-sort [data-sortsel]"), function (b) { if (b.value === "fav") { var sc = b.parentNode.getAttribute("data-sortscope"); if (window.ssSortRedraw[sc]) window.ssSortRedraw[sc](); } });
  }, true);
  document.addEventListener("change", function (e) {
    var t = e.target; if (!t.closest) return; var box = t.closest(".ss-sort"); if (!box) return;
    var sc = box.getAttribute("data-sortscope");
    if (t.hasAttribute("data-sortsel")) S.setMode(sc, t.value);
    else if (t.hasAttribute("data-sortsub")) { S.setSubject(t.value); if (t.value) S.setMode(sc, "sub"); }
    else return;
    if (window.ssSortRedraw[sc]) window.ssSortRedraw[sc]();
  });
  window.ssSort = S;
})();
