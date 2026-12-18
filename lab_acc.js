/* ভিজুয়াল ল্যাব — হিসাববিজ্ঞান ও অর্থনীতি */
(function () {
  "use strict";
  var L = window.__lab; if (!L) return;
  var A = L.API, live = A.live, slider = A.slider, numin = A.numin, grid = A.grid, r = A.r, bn = A.bn, esc = A.esc, money = A.money, Stepper = A.Stepper, fld = A.fld;
  var $ = function (s, e) { return (e || document).querySelector(s); };
  function add(id, t, i, d, f) { L.LABS.push({ id: id, s: "acc", t: t, i: i, d: d, f: f }); }
  var C1 = "#141f85", C2 = "#f0b000", OK = "#10b981", BAD = "#ef4444";

  /* ১. চাহিদা ও যোগান */
  add("a_sd", "চাহিদা-যোগান রেখা ও ভারসাম্য", "⚖️", "চাহিদা বা যোগান সরালে দাম ও পরিমাণ কীভাবে বদলায়", function (el) {
    return live(el, slider("d", "চাহিদা বাড়ল (+) / কমল (−)", -30, 30, 5, 0) + slider("s", "যোগান বাড়ল (+) / কমল (−)", -30, 30, 5, 0) + slider("p", "আপনার ধরা দাম", 5, 95, 5, 80), function (v) {
      var D = function (p) { return 100 + v.d - p; }, S = function (p) { return p - 20 + v.s; }, Pe = (120 + v.d - v.s) / 2, Qe = D(Pe);
      var g = grid(0, 130, 0, 100, 20, 20, "পরিমাণ (Q)", "দাম (P)"), dd = [], ss = [];
      for (var p = 0; p <= 100; p += 2) { var q1 = D(p), q2 = S(p); if (q1 >= 0 && q1 <= 130) dd.push(g.X(q1) + "," + g.Y(p)); if (q2 >= 0 && q2 <= 130) ss.push(g.X(q2) + "," + g.Y(p)); }
      var h = g.h + '<polyline points="' + dd.join(" ") + '" fill="none" stroke="' + C1 + '" stroke-width="3"/><polyline points="' + ss.join(" ") + '" fill="none" stroke="' + BAD + '" stroke-width="3"/><text x="' + (dd.length ? dd[dd.length - 1].split(",")[0] : 60) + '" y="' + (g.Y(2) - 4) + '" font-size="11" fill="' + C1 + '" font-weight="700">চাহিদা</text><text x="' + (ss.length ? ss[ss.length - 1].split(",")[0] : 250) + '" y="' + (g.Y(98) + 12) + '" font-size="11" fill="' + BAD + '" font-weight="700">যোগান</text>';
      if (Pe > 0 && Pe < 100 && Qe > 0) h += '<line x1="' + g.L + '" y1="' + g.Y(Pe) + '" x2="' + g.X(Qe) + '" y2="' + g.Y(Pe) + '" stroke="#475569" stroke-dasharray="4 3"/><line x1="' + g.X(Qe) + '" y1="' + g.Y(Pe) + '" x2="' + g.X(Qe) + '" y2="' + g.B + '" stroke="#475569" stroke-dasharray="4 3"/><circle cx="' + g.X(Qe) + '" cy="' + g.Y(Pe) + '" r="6" fill="' + C2 + '" stroke="#92400e"/>';
      var qd = Math.max(0, D(v.p)), qs = Math.max(0, S(v.p));
      h += '<line x1="' + g.L + '" y1="' + g.Y(v.p) + '" x2="' + g.R + '" y2="' + g.Y(v.p) + '" stroke="' + OK + '" stroke-width="1.5" stroke-dasharray="2 3"/>';
      var res = qd > qs ? "চাহিদা (" + qd + ") &gt; যোগান (" + qs + ") ⇒ <b>ঘাটতি " + (qd - qs) + "</b> একক, দাম বাড়ার চাপ" : qs > qd ? "যোগান (" + qs + ") &gt; চাহিদা (" + qd + ") ⇒ <b>উদ্বৃত্ত " + (qs - qd) + "</b> একক, দাম কমার চাপ" : "চাহিদা = যোগান, ঠিক ভারসাম্য!";
      var shift = (v.d > 0 ? "চাহিদা বাড়ায় ডানে সরেছে " : v.d < 0 ? "চাহিদা কমায় বামে সরেছে " : "") + (v.s > 0 ? "যোগান বাড়ায় ডানে সরেছে" : v.s < 0 ? "যোগান কমায় বামে সরেছে" : "");
      return { v: h + "</svg>", n: "ভারসাম্য (সোনালি বিন্দু): <b>দাম = " + r(Pe, 1) + ", পরিমাণ = " + r(Qe, 1) + "</b>। " + (shift ? "(" + shift + ")। " : "") + "সবুজ ডটেড রেখায় দাম <b>" + v.p + "</b> ধরলে: " + res + "।" };
    });
  });

  /* ২. ডেবিট-ক্রেডিট ও রেওয়ামিল */
  var ACC = { "নগদ": "A", "আসবাবপত্র": "A", "মজুদ পণ্য": "A", "দেনাদার": "A", "পাওনাদার": "L", "ব্যাংক ঋণ": "L", "মূলধন": "E", "বিক্রয়": "I", "বেতন ব্যয়": "X", "উত্তোলন": "W" };
  var TYPE = { A: "সম্পদ", L: "দায়", E: "মালিকানা স্বত্ব", I: "আয়", X: "ব্যয়", W: "উত্তোলন" };
  var TX = [
    ["মালিক নগদ টাকা দিয়ে ব্যবসা শুরু করলেন", "নগদ", "মূলধন"], ["নগদে আসবাবপত্র কেনা হলো", "আসবাবপত্র", "নগদ"], ["ধারে পণ্য ক্রয়", "মজুদ পণ্য", "পাওনাদার"], ["নগদে পণ্য বিক্রয়", "নগদ", "বিক্রয়"], ["ধারে পণ্য বিক্রয়", "দেনাদার", "বিক্রয়"],
    ["বেতন পরিশোধ (নগদ)", "বেতন ব্যয়", "নগদ"], ["পাওনাদারকে নগদ পরিশোধ", "পাওনাদার", "নগদ"], ["দেনাদারের কাছ থেকে নগদ আদায়", "নগদ", "দেনাদার"], ["ব্যাংক ঋণ পাওয়া গেল (নগদ)", "নগদ", "ব্যাংক ঋণ"], ["মালিকের ব্যক্তিগত উত্তোলন (নগদ)", "উত্তোলন", "নগদ"]
  ];
  add("a_dc", "ডেবিট-ক্রেডিট ও রেওয়ামিল", "📒", "লেনদেন যোগ করুন, খতিয়ান ও রেওয়ামিল মিলতে দেখুন", function (el) {
    var list = [];
    el.innerHTML = '<div class="lb-in">' + fld("লেনদেন", '<select id="dT" style="max-width:260px">' + TX.map(function (t, i) { return '<option value="' + i + '">' + t[0] + "</option>"; }).join("") + "</select>") + fld("টাকা", '<input id="dA" type="number" value="10000" min="1" max="9999999" style="width:110px">') + '<button type="button" class="lb-btn g" id="dAdd">➕ যোগ করুন</button><button type="button" class="lb-btn l" id="dUn">↩ শেষটি মুছুন</button><button type="button" class="lb-btn l" id="dClr">🗑 সব মুছুন</button></div><div class="lb-view" id="dV" style="align-items:stretch"></div><div class="lb-note" id="dN"></div>';
    function draw() {
      var t = TX[+$("#dT", el).value], amt = Math.max(1, Math.round(+$("#dA", el).value || 0)), bal = {}, jr = "";
      Object.keys(ACC).forEach(function (k) { bal[k] = [0, 0]; });
      list.forEach(function (e, i) { bal[TX[e.t][1]][0] += e.a; bal[TX[e.t][2]][1] += e.a; jr += "<tr><td>" + bn(i + 1) + "</td><td style='text-align:left'>" + TX[e.t][1] + " ডেবিট</td><td style='text-align:left'>" + TX[e.t][2] + " ক্রেডিট</td><td>" + money(e.a) + "</td></tr>"; });
      var pv = '<div style="background:#fff7d6;border-radius:10px;padding:8px 10px;margin-bottom:10px;color:#0f172a"><b>নির্বাচিত লেনদেন:</b> ' + t[0] + " — <b style='color:" + C1 + "'>" + t[1] + " (" + TYPE[ACC[t[1]]] + ") ডেবিট</b> " + money(amt) + ", <b style='color:" + BAD + "'>" + t[2] + " (" + TYPE[ACC[t[2]]] + ") ক্রেডিট</b> " + money(amt) + "</div>";
      var td = 0, tc = 0, rows = "";
      Object.keys(ACC).forEach(function (k) { var d = bal[k][0], c = bal[k][1]; if (!d && !c) return; var net = d - c, dr = net > 0 ? net : 0, cr = net < 0 ? -net : 0; td += dr; tc += cr; rows += "<tr><td style='text-align:left'>" + k + "</td><td>" + (dr ? money(dr) : "") + "</td><td>" + (cr ? money(cr) : "") + "</td></tr>"; });
      var asset = 0, liab = 0, eq = 0; Object.keys(ACC).forEach(function (k) { var net = bal[k][0] - bal[k][1], ty = ACC[k]; if (ty === "A") asset += net; else if (ty === "L") liab -= net; else if (ty === "E") eq -= net; else if (ty === "I") eq -= net; else eq -= net; });
      $("#dV", el).innerHTML = pv + (list.length ? '<table class="lb-tb" style="width:100%;margin-bottom:10px"><tr><th>#</th><th>ডেবিট</th><th>ক্রেডিট</th><th>টাকা</th></tr>' + jr + "</table>" + '<table class="lb-tb" style="width:100%"><tr><th>রেওয়ামিল: হিসাবের নাম</th><th>ডেবিট</th><th>ক্রেডিট</th></tr>' + rows + "<tr class='on'><td style='text-align:left'>মোট</td><td>" + money(td) + "</td><td>" + money(tc) + "</td></tr></table>" : '<p style="color:#94a3b8;text-align:center">"➕ যোগ করুন" চেপে লেনদেন জমান।</p>');
      $("#dN", el).innerHTML = list.length ? (td === tc ? "✅ <b>রেওয়ামিল মিলেছে</b> (ডেবিট = ক্রেডিট = " + money(td) + ")। হিসাব সমীকরণ: সম্পদ " + money(asset) + " = দায় " + money(liab) + " + মালিকানা স্বত্ব (মূলধন + আয় − ব্যয় − উত্তোলন) " + money(eq) + "।" : "⚠ মেলেনি") : "প্রতিটি লেনদেনে <b>একটি হিসাব ডেবিট, একটি ক্রেডিট</b> হয় এবং দুই দিকের টাকা সমান থাকে। সম্পদ ও ব্যয় ডেবিটে বাড়ে; দায়, মূলধন ও আয় ক্রেডিটে বাড়ে।";
    }
    el.addEventListener("input", function (e) { if (e.target.id === "dT" || e.target.id === "dA") draw(); });
    $("#dAdd", el).onclick = function () { if (list.length >= 30) return; list.push({ t: +$("#dT", el).value, a: Math.max(1, Math.round(+$("#dA", el).value || 0)) }); draw(); };
    $("#dUn", el).onclick = function () { list.pop(); draw(); };
    $("#dClr", el).onclick = function () { list = []; draw(); };
    draw(); return { stop: function () {} };
  });

  /* ৩. ব্রেক-ইভেন */
  add("a_bep", "ব্রেক-ইভেন বিন্দু", "🏪", "কত একক বিক্রি করলে লাভ শুরু হবে", function (el) {
    return live(el, slider("F", "স্থির খরচ (৳)", 1000, 100000, 1000, 20000) + slider("P", "একক বিক্রয়মূল্য (৳)", 10, 500, 5, 100) + slider("V", "একক পরিবর্তনশীল খরচ (৳)", 5, 400, 5, 60) + slider("q", "আপনার বিক্রয় (একক)", 0, 3000, 10, 600), function (v) {
      var cm = v.P - v.V;
      if (cm <= 0) return { v: '<p style="color:#b45309;text-align:center">⚠ বিক্রয়মূল্য পরিবর্তনশীল খরচের চেয়ে বেশি না হলে কখনোই লাভ হবে না। মূল্য বাড়ান বা খরচ কমান।</p>', n: "একক প্রতি অবদান = মূল্য − পরিবর্তনশীল খরচ = " + cm + " (ঋণাত্মক/শূন্য)।" };
      var bep = v.F / cm, xmax = Math.max(bep * 2, v.q * 1.1, 50), g = grid(0, xmax, 0, Math.max(v.P * xmax, v.F + v.V * xmax) * 1.02, xmax / 5, Math.max(v.P * xmax, v.F + v.V * xmax) / 5, "একক", "টাকা");
      var yM = Math.max(v.P * xmax, v.F + v.V * xmax) * 1.02;
      var h = g.h + '<polyline points="' + g.X(0) + "," + g.Y(0) + " " + g.X(xmax) + "," + g.Y(v.P * xmax) + '" fill="none" stroke="' + OK + '" stroke-width="3"/><polyline points="' + g.X(0) + "," + g.Y(v.F) + " " + g.X(xmax) + "," + g.Y(v.F + v.V * xmax) + '" fill="none" stroke="' + BAD + '" stroke-width="3"/><line x1="' + g.X(0) + '" y1="' + g.Y(v.F) + '" x2="' + g.X(xmax) + '" y2="' + g.Y(v.F) + '" stroke="#94a3b8" stroke-dasharray="4 3"/>' +
        '<circle cx="' + g.X(bep) + '" cy="' + g.Y(bep * v.P) + '" r="6" fill="' + C2 + '" stroke="#92400e"/><line x1="' + g.X(v.q) + '" y1="' + g.T + '" x2="' + g.X(v.q) + '" y2="' + g.B + '" stroke="' + C1 + '" stroke-dasharray="2 3"/><text x="' + (g.L + 4) + '" y="' + (g.T + 24) + '" font-size="11" fill="' + OK + '" font-weight="700">আয়</text><text x="' + (g.L + 36) + '" y="' + (g.T + 24) + '" font-size="11" fill="' + BAD + '" font-weight="700">মোট খরচ</text></svg>';
      var prof = cm * v.q - v.F;
      return { v: h, n: "ব্রেক-ইভেন = স্থির খরচ ÷ (মূল্য − পরিবর্তনশীল খরচ) = " + v.F + " ÷ " + cm + " = <b>" + r(bep, 1) + " একক</b> (বিক্রয় ৳" + Math.round(bep * v.P) + ")। " + v.q + " একক বিক্রি করলে " + (prof >= 0 ? "<b style='color:#059669'>লাভ ৳" + Math.round(prof) + "</b>" : "<b style='color:#dc2626'>ক্ষতি ৳" + Math.round(-prof) + "</b>") + "। (সোনালি বিন্দুর পর থেকেই লাভ)" };
    });
  });

  /* ৪. সরল ও চক্রবৃদ্ধি সুদ */
  add("a_int", "সরল ও চক্রবৃদ্ধি সুদ", "💰", "সময়ের সাথে দুই পদ্ধতির পার্থক্য", function (el) {
    return live(el, slider("P", "আসল (৳)", 1000, 100000, 1000, 10000) + slider("r", "সুদের হার (% বার্ষিক)", 1, 20, 0.5, 8) + slider("n", "সময় (বছর)", 1, 30, 1, 10), function (v) {
      var si = [], ci = [], xs = []; for (var y = 0; y <= v.n; y++) { si.push(v.P * (1 + v.r / 100 * y)); ci.push(v.P * Math.pow(1 + v.r / 100, y)); }
      var ymax = ci[v.n] * 1.05, g = grid(0, v.n, 0, ymax, Math.max(1, Math.round(v.n / 5)), ymax / 5, "বছর", "মোট টাকা");
      var pl = function (a) { return a.map(function (q, i) { return g.X(i) + "," + g.Y(q); }).join(" "); };
      var h = g.h + '<polyline points="' + pl(si) + '" fill="none" stroke="' + C1 + '" stroke-width="3"/><polyline points="' + pl(ci) + '" fill="none" stroke="' + C2 + '" stroke-width="3"/><text x="' + (g.L + 6) + '" y="' + (g.T + 14) + '" font-size="11" fill="' + C1 + '" font-weight="700">সরল</text><text x="' + (g.L + 40) + '" y="' + (g.T + 14) + '" font-size="11" fill="#b45309" font-weight="700">চক্রবৃদ্ধি</text></svg>';
      return { v: h, n: "সরল: A = P(1 + rn) = " + money(si[v.n]) + " (সুদ " + money(si[v.n] - v.P) + ")। চক্রবৃদ্ধি: A = P(1 + r)ⁿ = <b>" + money(ci[v.n]) + "</b> (সুদ " + money(ci[v.n] - v.P) + ")। পার্থক্য = <b>" + money(ci[v.n] - si[v.n]) + "</b>। সময় বাড়লে চক্রবৃদ্ধি আরও দ্রুত বাড়ে!" };
    });
  });

  /* ৫. চাহিদার স্থিতিস্থাপকতা */
  add("a_elas", "চাহিদার দাম-স্থিতিস্থাপকতা", "📉", "দাম বদলালে চাহিদা কতটা বদলায়", function (el) {
    el.innerHTML = '<div class="lb-in">' + numin("p1", "পুরোনো দাম", 10, 1, 100000) + numin("q1", "পুরোনো চাহিদা", 100, 1, 1000000) + numin("p2", "নতুন দাম", 8, 1, 100000) + numin("q2", "নতুন চাহিদা", 130, 1, 1000000) + '<button type="button" class="lb-btn g" id="eGo">দেখাও</button></div><div id="eS"></div>';
    var S = Stepper($("#eS", el)), val = function (k) { return +$('[data-v="' + k + '"]', el).value; };
    function go() {
      var p1 = val("p1"), q1 = val("q1"), p2 = val("p2"), q2 = val("q2");
      if (!(p1 > 0 && q1 > 0 && p2 > 0 && q2 > 0) || p1 === p2) return S.load([{ v: "", n: "⚠ চারটি ধনাত্মক সংখ্যা দিন এবং নতুন দাম পুরোনো দামের চেয়ে আলাদা রাখুন।" }]);
      var dq = (q2 - q1) / q1 * 100, dp = (p2 - p1) / p1 * 100, E = dq / dp, ae = Math.abs(E), tr1 = p1 * q1, tr2 = p2 * q2;
      var kind = ae > 1 ? "স্থিতিস্থাপক (ভোক্তা দামের প্রতি সংবেদনশীল)" : ae < 1 ? "অস্থিতিস্থাপক (ভোক্তা কম সংবেদনশীল)" : "একক স্থিতিস্থাপক";
      var box = function (t, c) { return '<div style="font-size:20px;text-align:center;padding:14px;border-radius:12px;background:' + c + ';min-width:200px;color:#0f172a">' + t + "</div>"; };
      S.load([
        { v: box("চাহিদার শতকরা পরিবর্তন<br><b>%ΔQ = (" + q2 + " − " + q1 + ") ÷ " + q1 + " × ১০০ = " + r(dq, 1) + "%</b>", "#dbeafe"), n: "প্রথমে দেখি <b>চাহিদা</b> শতকরা কত বদলাল। ঋণাত্মক মানে কমেছে, ধনাত্মক মানে বেড়েছে।" },
        { v: box("দামের শতকরা পরিবর্তন<br><b>%ΔP = (" + p2 + " − " + p1 + ") ÷ " + p1 + " × ১০০ = " + r(dp, 1) + "%</b>", "#fde68a"), n: "এবার <b>দাম</b> শতকরা কত বদলাল দেখি।" },
        { v: box("স্থিতিস্থাপকতা E = %ΔQ ÷ %ΔP<br><b>" + r(dq, 1) + " ÷ " + r(dp, 1) + " = " + r(E, 2) + "</b>", "#d1fae5"), n: "চাহিদা সূত্র অনুযায়ী দাম ও চাহিদা উল্টো দিকে চলে, তাই E সাধারণত ঋণাত্মক। আমরা পরম মান |E| = <b>" + r(ae, 2) + "</b> ধরি।" },
        { v: box("|E| = " + r(ae, 2) + (ae > 1 ? " &gt; ১" : ae < 1 ? " &lt; ১" : " = ১") + "<br><b>" + kind + "</b>", ae > 1 ? "#fecaca" : "#bbf7d0"), n: "|E| " + (ae > 1 ? "১-এর বেশি" : ae < 1 ? "১-এর কম" : "ঠিক ১") + ", তাই চাহিদা <b>" + kind + "</b>।" },
        { v: box("মোট আয় (দাম × পরিমাণ)<br>আগে: " + p1 + " × " + q1 + " = <b>" + r(tr1, 1) + "</b><br>পরে: " + p2 + " × " + q2 + " = <b>" + r(tr2, 1) + "</b>", "#e9d5ff"), n: "দাম " + (dp < 0 ? "কমিয়ে" : "বাড়িয়ে") + " মোট আয় " + (tr2 > tr1 ? "<b>বেড়েছে</b>" : tr2 < tr1 ? "<b>কমেছে</b>" : "একই আছে") + "। নিয়ম: স্থিতিস্থাপক চাহিদায় দাম কমালে আয় বাড়ে; অস্থিতিস্থাপক চাহিদায় দাম বাড়ালে আয় বাড়ে।" }
      ]);
    }
    $("#eGo", el).onclick = go; go(); return S;
  });

  /* ৬. অবচয় */
  add("a_dep", "অবচয়: সরলরৈখিক ও হ্রাসকৃত জের", "🏭", "সম্পদের মূল্য বছরে বছরে কমার হিসাব", function (el) {
    return live(el, slider("C", "ক্রয়মূল্য (৳)", 10000, 1000000, 10000, 200000) + slider("S", "ধ্বংসাবশেষ মূল্য (৳)", 0, 100000, 5000, 20000) + slider("n", "আয়ুষ্কাল (বছর)", 2, 10, 1, 5) + slider("p", "হ্রাসকৃত জের হার (%)", 5, 50, 5, 20), function (v) {
      var S = Math.min(v.S, v.C - 1000), dl = (v.C - S) / v.n, sl = [v.C], rb = [v.C];
      for (var y = 1; y <= v.n; y++) { sl.push(v.C - dl * y); rb.push(rb[y - 1] * (1 - v.p / 100)); }
      var g = grid(0, v.n, 0, v.C * 1.05, 1, v.C / 5, "বছর", "বইমূল্য"), pl = function (a) { return a.map(function (q, i) { return g.X(i) + "," + g.Y(q); }).join(" "); };
      var h = g.h + '<polyline points="' + pl(sl) + '" fill="none" stroke="' + C1 + '" stroke-width="3"/><polyline points="' + pl(rb) + '" fill="none" stroke="' + C2 + '" stroke-width="3"/><text x="' + (g.L + 6) + '" y="' + (g.T + 14) + '" font-size="11" fill="' + C1 + '" font-weight="700">সরলরৈখিক</text><text x="' + (g.L + 70) + '" y="' + (g.T + 14) + '" font-size="11" fill="#b45309" font-weight="700">হ্রাসকৃত জের</text></svg>';
      var rows = '<table class="lb-tb" style="margin-top:10px;width:100%;max-width:520px"><tr><th>বছর</th><th>সরল: অবচয়</th><th>সরল: বইমূল্য</th><th>হ্রাস: অবচয়</th><th>হ্রাস: বইমূল্য</th></tr>';
      for (var i = 1; i <= v.n; i++) rows += "<tr><td>" + bn(i) + "</td><td>" + money(dl) + "</td><td>" + money(sl[i]) + "</td><td>" + money(rb[i - 1] - rb[i]) + "</td><td>" + money(rb[i]) + "</td></tr>";
      return { v: h + rows + "</table>", n: "সরলরৈখিক: বার্ষিক অবচয় = (ক্রয়মূল্য − ধ্বংসাবশেষ) ÷ আয়ুষ্কাল = (" + money(v.C) + " − " + money(S) + ") ÷ " + v.n + " = <b>" + money(dl) + "</b> (প্রতি বছর সমান)। হ্রাসকৃত জেরে প্রতি বছর <b>আগের বছরের বইমূল্যের " + v.p + "%</b> অবচয় ধরা হয়, তাই প্রথম দিকে অবচয় বেশি, পরে কম।" };
    });
  });

  if (window.ssLabReady) window.ssLabReady();
})();
