/* সময় সোপান — ঘড়ি ও ক্যালেন্ডার
   • সব পাতার উপরে ডানে ডিজিটাল ঘড়ি (ঢাকার সময়, বাংলা অঙ্কে)
   • শুধু হোম পাতায়: ঘড়ির পাশে আজকের তারিখ — চাপলে মাসের ক্যালেন্ডার খোলে (পরীক্ষা, নোটিশ, শুক্রবারের ফ্রি ক্লাস)
   কোনো ব্যক্তিগত তথ্য ব্যবহার করে না। */
(function () {
  "use strict";
  var anchor = document.getElementById("authBtn") || document.getElementById("menuBtn");
  var host = anchor ? anchor.parentNode : (document.querySelector("header .hd") || document.querySelector("header.fixed > div > div:last-child"));
  if (!host || document.getElementById("ssClock")) return;

  var DIG = "০১২৩৪৫৬৭৮৯", TZ = 6 * 3600 * 1000;
  var bn = function (s) { return String(s).replace(/\d/g, function (d) { return DIG[d]; }); };
  var MONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  var SHORTM = ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
  var DAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  var HEAD = ["শনি", "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র"];       // সপ্তাহ শনিবার থেকে
  var BMONTHS = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];

  var offset = 0;                                         // সার্ভারের সময়ের সাথে ফোনের ঘড়ির পার্থক্য
  var now = function () { return Date.now() + offset; };
  var parts = function (ms) { var d = new Date(ms + TZ); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), w: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes(), s: d.getUTCSeconds() }; };
  var key = function (y, m, d) { return y * 10000 + (m + 1) * 100 + d; };
  var isLeap = function (y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; };

  // বাংলাদেশের সংশোধিত পঞ্জিকা অনুযায়ী বাংলা তারিখ
  function bdate(y, m, d) {
    var Y = (m > 3 || (m === 3 && d >= 14)) ? y : y - 1;
    var n = Math.round((Date.UTC(y, m, d) - Date.UTC(Y, 3, 14)) / 864e5);
    var len = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, isLeap(Y + 1) ? 30 : 29, 30], i = 0;
    while (i < 11 && n >= len[i]) { n -= len[i]; i++; }
    return bn(n + 1) + " " + BMONTHS[i] + " " + bn(Y - 593);
  }
  function period(h) { return h < 4 ? "রাত" : h < 6 ? "ভোর" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 17 ? "বিকেল" : h < 19 ? "সন্ধ্যা" : "রাত"; }
  var two = function (n) { return (n < 10 ? "0" : "") + n; };
  var h12 = function (h) { return h % 12 === 0 ? 12 : h % 12; };

  /* ---------- স্টাইল ---------- */
  var st = document.createElement("style");
  st.textContent =
    ".ss-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;padding:4px 8px;border-radius:10px;background:rgb(var(--b50,238 241 253));color:rgb(var(--b800,20 31 133));font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums;order:-1}" +
    ".ss-chip small{font-size:10px;font-weight:600;opacity:.8}" +
    ".ss-clock b{font-size:13px}.ss-clock .ss-sec{display:none}" +
    "button.ss-cal{border:1px solid rgb(var(--b100,221 227 250));cursor:pointer;min-width:38px}.ss-cal b{font-size:15px}" +
    "@media(min-width:640px){.ss-clock b{font-size:15px}.ss-clock .ss-sec{display:inline}.ss-chip{padding:5px 11px}}" +
    "@media(min-width:1024px){.ss-chip{order:99}.ss-cal{order:98}}" +
    "#ssBar{display:contents}#ssBar.ss-float{display:flex;gap:6px;position:fixed;top:68px;right:8px;z-index:39}#ssBar.ss-float .ss-chip{order:0;background:rgba(255,255,255,.96);border:1px solid rgb(var(--b100,221 227 250));box-shadow:0 2px 8px rgba(15,23,42,.16);padding:3px 8px}" +
    "#ssPanel{position:fixed;z-index:60;top:68px;left:8px;right:8px;max-width:23rem;margin-left:auto;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 18px 40px rgba(15,23,42,.22);padding:14px;max-height:calc(100vh - 80px);overflow-y:auto}" +
    "#ssPanel.ss-hide{display:none}" +
    "#ssPanel .ss-top{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}" +
    "#ssPanel .ss-big{font-size:20px;font-weight:800;color:rgb(var(--b800,20 31 133));line-height:1.2}" +
    "#ssPanel .ss-sub{font-size:12px;color:#64748b;margin-top:2px}" +
    "#ssPanel .ss-x{border:0;background:#f1f5f9;border-radius:999px;width:30px;height:30px;font-size:16px;cursor:pointer;flex:none}" +
    "#ssPanel .ss-nav{display:flex;align-items:center;justify-content:space-between;margin:12px 0 6px;gap:6px}" +
    "#ssPanel .ss-nav button{border:1px solid #e2e8f0;background:#fff;border-radius:10px;padding:5px 11px;font-size:15px;cursor:pointer}" +
    "#ssPanel .ss-nav .ss-t{font-weight:700;font-size:15px;flex:1;text-align:center}" +
    "#ssPanel .ss-g{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}" +
    "#ssPanel .ss-h{font-size:11px;font-weight:700;color:#64748b;padding:3px 0}" +
    "#ssPanel .ss-h.f{color:#047857}" +
    "#ssPanel .ss-d{position:relative;border:0;background:#f8fafc;border-radius:9px;padding:7px 0 9px;font-size:14px;cursor:pointer;color:#0f172a;min-height:38px}" +
    "#ssPanel .ss-d.f{background:#ecfdf5;color:#065f46}" +
    "#ssPanel .ss-d.o{visibility:hidden}" +
    "#ssPanel .ss-d.t{outline:2px solid rgb(var(--b600,42 59 189));font-weight:800}" +
    "#ssPanel .ss-d.s{background:rgb(var(--b700,27 42 166));color:#fff}" +
    "#ssPanel .ss-dots{position:absolute;left:0;right:0;bottom:3px;display:flex;justify-content:center;gap:3px}" +
    "#ssPanel .ss-dots i{width:5px;height:5px;border-radius:50%;display:block}" +
    "#ssPanel .ss-key{display:flex;flex-wrap:wrap;gap:10px;font-size:11px;color:#64748b;margin:8px 0 2px}" +
    "#ssPanel .ss-key i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px}" +
    "#ssPanel .ss-ev{margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px}" +
    "#ssPanel .ss-ev h4{font-size:13px;font-weight:700;margin:0 0 6px}" +
    "#ssPanel .ss-it{display:block;text-decoration:none;color:inherit;border-left:4px solid #94a3b8;background:#f8fafc;border-radius:8px;padding:7px 9px;margin-bottom:6px;font-size:13px;line-height:1.35}" +
    "#ssPanel .ss-it small{display:block;color:#64748b;font-size:11px;margin-top:1px}" +
    "#ssPanel .ss-none{font-size:13px;color:#64748b}";
  document.head.appendChild(st);

  /* ---------- ঘড়ি ---------- */
  var bar = document.createElement("span"); bar.id = "ssBar"; host.appendChild(bar);
  var mq = window.matchMedia ? window.matchMedia("(max-width:639px)") : null;
  function place() { if (mq && mq.matches) { document.body.appendChild(bar); bar.classList.add("ss-float"); } else { host.appendChild(bar); bar.classList.remove("ss-float"); } }
  var clock = document.createElement("span");
  clock.id = "ssClock"; clock.className = "ss-chip ss-clock"; clock.setAttribute("role", "timer"); clock.setAttribute("aria-label", "ঢাকার সময়");
  bar.appendChild(clock);
  var lastMin = -1;
  function tick() {
    var p = parts(now()), line = bn(two(h12(p.h)) + ":" + two(p.mi));
    clock.innerHTML = "<b>" + line + '<span class="ss-sec">:' + bn(two(p.s)) + "</span></b><small>" + period(p.h) + "</small>";
    if (cal && p.mi !== lastMin) { lastMin = p.mi; calChip(); }
  }

  /* ---------- হোম পাতায় তারিখ-চিপ + ক্যালেন্ডার ---------- */
  var isHome = !!document.getElementById("clsPick") || /(^|\/)(index\.html)?$/.test(location.pathname);
  var cal = null, panel = null, view = null, sel = null, events = { ex: [], no: [] }, loaded = false, lastDay = -1;
  if (isHome) {
    cal = document.createElement("button");
    cal.type = "button"; cal.id = "ssCal"; cal.className = "ss-chip ss-cal"; cal.setAttribute("aria-haspopup", "dialog"); cal.setAttribute("aria-expanded", "false");
    bar.appendChild(cal); calChip();
    cal.addEventListener("click", function (e) { e.stopPropagation(); toggle(); });
  }
  function calChip() {
    var p = parts(now());
    cal.setAttribute("aria-label", "আজ " + bn(p.d) + " " + MONTHS[p.m] + " — ক্যালেন্ডার খুলুন");
    cal.innerHTML = "<small>" + SHORTM[p.m] + "</small><b>" + bn(p.d) + "</b>";
    var k = key(p.y, p.m, p.d);
    if (lastDay !== -1 && k !== lastDay && panel && !panel.classList.contains("ss-hide")) render();
    lastDay = k;
  }

  function toggle() {
    if (!panel) {
      panel = document.createElement("div"); panel.id = "ssPanel"; panel.className = "ss-hide"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "ক্যালেন্ডার");
      document.body.appendChild(panel);
      panel.addEventListener("click", onPanel);
      document.addEventListener("click", function (e) { if (!panel.classList.contains("ss-hide") && !panel.contains(e.target) && e.target !== cal && !cal.contains(e.target)) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    }
    if (panel.classList.contains("ss-hide")) {
      var p = parts(now()); view = { y: p.y, m: p.m }; sel = key(p.y, p.m, p.d);
      panel.classList.remove("ss-hide"); cal.setAttribute("aria-expanded", "true"); render(); load();
    } else close();
  }
  function close() { if (panel) panel.classList.add("ss-hide"); if (cal) cal.setAttribute("aria-expanded", "false"); }

  /* ---------- তথ্য: পরীক্ষা ও নোটিশ ---------- */
  function parseBnDate(s) {
    s = String(s || "").replace(/[০-৯]/g, function (c) { return DIG.indexOf(c); }).trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return key(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/); if (m) return key(+m[3], +m[2] - 1, +m[1]);
    m = s.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
    if (m) { var i = MONTHS.indexOf(m[2]); if (i >= 0) return key(+m[3], i, +m[1]); }
    return 0;
  }
  var cacheKey = "ss-cal-v1";
  function load() {
    if (loaded) return; loaded = true;
    try { var c = JSON.parse(sessionStorage.getItem(cacheKey) || "null"); if (c && Date.now() - c.t < 300000) { events = c.e; render(); return; } } catch (e) {}
    var api = typeof CONFIG !== "undefined" && CONFIG && CONFIG.examApi; if (!api) return;
    var url = function (a) { return api + (api.indexOf("?") >= 0 ? "&" : "?") + "action=" + a + "&_=" + Date.now(); };
    var got = 0, done = function () { if (++got < 2) return; try { sessionStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), e: events })); } catch (e) {} render(); };
    fetch(url("list"), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok && d.exams) events.ex = d.exams.map(function (e) { return { id: e.id, title: e.title, s: e.start, e: e.end }; });
    }).catch(function () {}).then(done);
    fetch(url("notices"), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok && d.items) events.no = d.items.map(function (n) { return { title: n.title, type: n.type, k: parseBnDate(n.date) }; }).filter(function (n) { return n.k; });
    }).catch(function () {}).then(done);
  }
  // দিন অনুযায়ী ঘটনা
  function eventsOn(k) {
    var out = [];
    events.ex.forEach(function (e) {
      var a = parts(e.s), b = parts(e.e), ka = key(a.y, a.m, a.d), kb = key(b.y, b.m, b.d);
      if (k < ka || k > kb) return;
      var t = function (p) { return bn(two(h12(p.h)) + ":" + two(p.mi)) + " " + period(p.h); };
      out.push({ kind: "ex", title: e.title, note: ka === kb ? t(a) + " থেকে " + t(b) : k === ka ? "শুরু " + t(a) : k === kb ? "শেষ " + t(b) : "পরীক্ষা চলছে" });
    });
    events.no.forEach(function (n) { if (n.k === k) out.push({ kind: "no", title: n.title, note: n.type || "নোটিশ" }); });
    return out;
  }
  function marks(k) {
    var ex = false, no = false;
    events.ex.forEach(function (e) { var a = parts(e.s), b = parts(e.e); if (k >= key(a.y, a.m, a.d) && k <= key(b.y, b.m, b.d)) ex = true; });
    events.no.forEach(function (n) { if (n.k === k) no = true; });
    return { ex: ex, no: no };
  }
  function upcoming(from, n) {
    var list = [];
    events.ex.forEach(function (e) { var b = parts(e.e); if (key(b.y, b.m, b.d) >= from) { var a = parts(e.s); list.push({ k: Math.max(from, key(a.y, a.m, a.d)), kind: "ex", title: e.title }); } });
    events.no.forEach(function (x) { if (x.k >= from) list.push({ k: x.k, kind: "no", title: x.title }); });
    list.sort(function (a, b) { return a.k - b.k; });
    return list.slice(0, n);
  }
  var kd = function (k) { return { y: Math.floor(k / 10000), m: Math.floor(k / 100) % 100 - 1, d: k % 100 }; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- ছবি ---------- */
  function render() {
    if (!panel) return;
    var t = parts(now()), tk = key(t.y, t.m, t.d), y = view.y, m = view.m;
    var first = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 1) % 7, dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    var h = '<div class="ss-top"><div><div class="ss-big">' + bn(t.d) + " " + MONTHS[t.m] + " " + bn(t.y) + '</div><div class="ss-sub">' + DAYS[t.w] + " • " + bdate(t.y, t.m, t.d) + (t.w === 5 ? " • আজ ফ্রি ক্লাস 🎉" : "") + '</div></div><button type="button" class="ss-x" data-a="x" aria-label="বন্ধ করুন">✕</button></div>';
    h += '<div class="ss-nav"><button type="button" data-a="p" aria-label="আগের মাস">‹</button><div class="ss-t">' + MONTHS[m] + " " + bn(y) + '</div><button type="button" data-a="n" aria-label="পরের মাস">›</button><button type="button" data-a="t">আজ</button></div>';
    h += '<div class="ss-g">' + HEAD.map(function (x, i) { return '<div class="ss-h' + (i === 6 ? " f" : "") + '">' + x + "</div>"; }).join("");
    for (var i = 0; i < first; i++) h += '<div class="ss-d o"></div>';
    for (var d = 1; d <= dim; d++) {
      var k = key(y, m, d), col = (first + d - 1) % 7, mk = marks(k);
      h += '<button type="button" data-k="' + k + '" class="ss-d' + (col === 6 ? " f" : "") + (k === tk ? " t" : "") + (k === sel ? " s" : "") + '">' + bn(d) +
        '<span class="ss-dots">' + (mk.ex ? '<i style="background:#f59e0b"></i>' : "") + (mk.no ? '<i style="background:#ef4444"></i>' : "") + "</span></button>";
    }
    h += '</div><div class="ss-key"><span><i style="background:#f59e0b"></i>পরীক্ষা</span><span><i style="background:#ef4444"></i>নোটিশ</span><span><i style="background:#10b981"></i>শুক্রবার ফ্রি ক্লাস</span></div>';
    // নির্বাচিত দিনের ঘটনা
    var s = kd(sel), sw = new Date(Date.UTC(s.y, s.m, s.d)).getUTCDay(), evs = eventsOn(sel);
    h += '<div class="ss-ev"><h4>' + bn(s.d) + " " + MONTHS[s.m] + ", " + DAYS[sw] + "</h4>";
    if (sw === 5) h += '<div class="ss-it" style="border-color:#10b981">🎉 ফ্রি ক্লাস<small>প্রতি শুক্রবার সব শিক্ষার্থীর জন্য</small></div>';
    h += evs.map(function (e) { return '<a class="ss-it" style="border-color:' + (e.kind === "ex" ? "#f59e0b" : "#ef4444") + '" href="' + (e.kind === "ex" ? "exams.html" : "#notices") + '" data-a="go">' + (e.kind === "ex" ? "📝 " : "📢 ") + esc(e.title) + "<small>" + esc(e.note) + "</small></a>"; }).join("");
    if (!evs.length && sw !== 5) h += '<div class="ss-none">এই দিনে কোনো পরীক্ষা বা নোটিশ নেই।</div>';
    var up = upcoming(tk, 4).filter(function (u) { return u.k !== sel; });
    if (up.length) {
      h += '<h4 style="margin-top:10px">আসন্ন</h4>' + up.map(function (u) { var q = kd(u.k); return '<button type="button" class="ss-it" data-k="' + u.k + '" style="width:100%;text-align:left;border-top:0;border-right:0;border-bottom:0;cursor:pointer;border-color:' + (u.kind === "ex" ? "#f59e0b" : "#ef4444") + '">' + (u.kind === "ex" ? "📝 " : "📢 ") + esc(u.title) + "<small>" + bn(q.d) + " " + MONTHS[q.m] + "</small></button>"; }).join("");
    }
    h += "</div>";
    panel.innerHTML = h;
  }
  function onPanel(e) {
    var b = e.target.closest("[data-a],[data-k]"); if (!b) return;
    var a = b.getAttribute("data-a");
    if (a === "x") return close();
    if (a === "go") { if (b.getAttribute("href") === "#notices") close(); return; }
    if (a === "p") { view.m--; if (view.m < 0) { view.m = 11; view.y--; } return render(); }
    if (a === "n") { view.m++; if (view.m > 11) { view.m = 0; view.y++; } return render(); }
    if (a === "t") { var p = parts(now()); view = { y: p.y, m: p.m }; sel = key(p.y, p.m, p.d); return render(); }
    var k = +b.getAttribute("data-k"); if (k) { sel = k; var q = kd(k); view = { y: q.y, m: q.m }; render(); }
  }

  /* ---------- চালু ---------- */
  place(); if (mq) { if (mq.addEventListener) mq.addEventListener("change", place); else if (mq.addListener) mq.addListener(place); }
  tick(); setInterval(tick, 1000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); });
  // ফোনের ঘড়ি ভুল থাকলেও ঠিক সময় দেখাতে নিজের সার্ভারের Date হেডার দেখে মিলিয়ে নেয়
  try {
    fetch(location.pathname || "/", { method: "HEAD", cache: "no-store" }).then(function (r) {
      var d = r.headers.get("Date"), t = d && Date.parse(d);
      if (t && Math.abs(t - Date.now()) < 24 * 3600 * 1000 && Math.abs(t - Date.now()) > 3000) { offset = t - Date.now(); tick(); }
    }).catch(function () {});
  } catch (e) {}
})();
