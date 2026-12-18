/* ভিজুয়াল ল্যাব — গণিত */
(function () {
  "use strict";
  var L = window.__lab; if (!L) return;
  var A = L.API, live = A.live, slider = A.slider, grid = A.grid, r = A.r, bn = A.bn, esc = A.esc, Stepper = A.Stepper, fld = A.fld;
  var $ = function (s, e) { return (e || document).querySelector(s); };
  function add(id, t, i, d, f) { L.LABS.push({ id: id, s: "math", t: t, i: i, d: d, f: f }); }
  var C1 = "#141f85", C2 = "#f0b000", OK = "#10b981", BAD = "#ef4444";

  /* ১. রৈখিক ফাংশন y = mx + c */
  add("m_lin", "রৈখিক ফাংশনের গ্রাফ", "📈", "y = mx + c: ঢাল ও ছেদক বদলে দেখুন", function (el) {
    return live(el, slider("m", "ঢাল m", -5, 5, 0.5, 1) + slider("c", "y-ছেদক c", -8, 8, 1, 2), function (v) {
      var g = grid(-10, 10, -10, 10, 2, 2, "x", "y"), pts = "";
      pts = g.X(-10) + "," + g.Y(-10 * v.m + v.c) + " " + g.X(10) + "," + g.Y(10 * v.m + v.c);
      var h = g.h + '<defs><clipPath id="cp"><rect x="' + g.L + '" y="' + g.T + '" width="' + (g.R - g.L) + '" height="' + (g.B - g.T) + '"/></clipPath></defs><polyline clip-path="url(#cp)" points="' + pts + '" fill="none" stroke="' + C1 + '" stroke-width="3"/>' +
        '<circle cx="' + g.X(0) + '" cy="' + g.Y(v.c) + '" r="5" fill="' + C2 + '"/>';
      var xi = v.m === 0 ? null : -v.c / v.m;
      if (xi !== null && Math.abs(xi) <= 10) h += '<circle cx="' + g.X(xi) + '" cy="' + g.Y(0) + '" r="5" fill="' + OK + '"/>';
      var n = "সমীকরণ: <b>y = " + (v.m === 1 ? "" : v.m === -1 ? "−" : r(v.m)) + (v.m === 0 ? "" : "x") + (v.c === 0 ? (v.m === 0 ? "0" : "") : (v.m === 0 ? "" : v.c > 0 ? " + " : " − ") + (v.m === 0 ? r(v.c) : Math.abs(v.c))) + "</b>। " +
        (v.m > 0 ? "ঢাল ধনাত্মক, তাই রেখা <b>ওপরের দিকে</b> ওঠে।" : v.m < 0 ? "ঢাল ঋণাত্মক, তাই রেখা <b>নিচের দিকে</b> নামে।" : "ঢাল ০, তাই রেখা <b>অনুভূমিক</b>।") + " সোনালি বিন্দু = y-ছেদক (০, " + v.c + ")" + (xi === null ? "।" : "; সবুজ বিন্দু = x-ছেদক (" + r(xi) + ", ০)।");
      return { v: h + "</svg>", n: n };
    });
  });

  /* ২. দ্বিঘাত ফাংশন */
  add("m_quad", "দ্বিঘাত ফাংশনের গ্রাফ", "〰️", "y = ax² + bx + c: পরাবৃত্ত ও মূল", function (el) {
    return live(el, slider("a", "a", -3, 3, 0.5, 1) + slider("b", "b", -6, 6, 1, 0) + slider("c", "c", -8, 8, 1, -4), function (v) {
      var g = grid(-8, 8, -10, 10, 2, 2, "x", "y"), pts = [];
      for (var x = -8; x <= 8.001; x += 0.2) pts.push(g.X(x) + "," + g.Y(v.a * x * x + v.b * x + v.c));
      var h = g.h + '<defs><clipPath id="cp2"><rect x="' + g.L + '" y="' + g.T + '" width="' + (g.R - g.L) + '" height="' + (g.B - g.T) + '"/></clipPath></defs><polyline clip-path="url(#cp2)" points="' + pts.join(" ") + '" fill="none" stroke="' + C1 + '" stroke-width="3"/>';
      var n;
      if (v.a === 0) n = "a = ০ হলে এটি আর দ্বিঘাত নয়, <b>রৈখিক</b> সমীকরণ হয়ে যায়।";
      else {
        var D = v.b * v.b - 4 * v.a * v.c, vx = -v.b / (2 * v.a), vy = v.a * vx * vx + v.b * vx + v.c;
        h += '<circle cx="' + g.X(vx) + '" cy="' + g.Y(vy) + '" r="5" fill="' + C2 + '"/>';
        n = "পরাবৃত্ত <b>" + (v.a > 0 ? "ওপরমুখী (a > 0)" : "নিচমুখী (a < 0)") + "</b>। শীর্ষবিন্দু (সোনালি) = (" + r(vx) + ", " + r(vy) + ")। নিশ্চায়ক D = b² − 4ac = " + D + "। ";
        if (D > 0) { var r1 = (-v.b + Math.sqrt(D)) / (2 * v.a), r2 = (-v.b - Math.sqrt(D)) / (2 * v.a); h += [r1, r2].map(function (q) { return Math.abs(q) <= 8 ? '<circle cx="' + g.X(q) + '" cy="' + g.Y(0) + '" r="5" fill="' + OK + '"/>' : ""; }).join(""); n += "D > ০, তাই <b>দুটি ভিন্ন বাস্তব মূল</b>: x = " + r(r1) + " ও " + r(r2) + " (সবুজ বিন্দু)।"; }
        else if (D === 0) { h += '<circle cx="' + g.X(vx) + '" cy="' + g.Y(0) + '" r="5" fill="' + OK + '"/>'; n += "D = ০, তাই <b>দুটি সমান মূল</b>: x = " + r(vx) + " (রেখা x-অক্ষকে ছুঁয়ে আছে)।"; }
        else n += "D < ০, তাই <b>কোনো বাস্তব মূল নেই</b> (রেখা x-অক্ষকে কাটে না)।";
      }
      return { v: h + "</svg>", n: n };
    });
  });

  /* ৩. পিথাগোরাসের উপপাদ্য */
  add("m_pyth", "পিথাগোরাসের উপপাদ্য", "📐", "বাহুর ওপর বর্গক্ষেত্রের ক্ষেত্রফল মিলিয়ে দেখুন", function (el) {
    function sq(U, V, P) { var dx = V[0] - U[0], dy = V[1] - U[1], nx = -dy, ny = dx; if ((P[0] - U[0]) * nx + (P[1] - U[1]) * ny > 0) { nx = -nx; ny = -ny; } return [U, V, [V[0] + nx, V[1] + ny], [U[0] + nx, U[1] + ny]]; }
    return live(el, slider("a", "ভূমি a", 1, 12, 1, 3) + slider("b", "লম্ব b", 1, 12, 1, 4), function (v) {
      var a = v.a, b = v.b, c = Math.sqrt(a * a + b * b), P = [0, 0], Q = [a, 0], R = [0, b];
      var shapes = [[sq(P, Q, R), "#bfdbfe", "a² = " + a * a], [sq(P, R, Q), "#bbf7d0", "b² = " + b * b], [sq(Q, R, P), "#fde68a", "c² = " + r(c * c)]];
      var all = [P, Q, R]; shapes.forEach(function (s) { s[0].forEach(function (p) { all.push(p); }); });
      var x0 = Math.min.apply(null, all.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, all.map(function (p) { return p[0]; })), y0 = Math.min.apply(null, all.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, all.map(function (p) { return p[1]; }));
      var sc = Math.min(300 / (x1 - x0), 230 / (y1 - y0)), ox = 10 + (300 - sc * (x1 - x0)) / 2, oy = 10 + (230 - sc * (y1 - y0)) / 2;
      var T = function (p) { return (ox + (p[0] - x0) * sc).toFixed(1) + "," + (oy + (y1 - p[1]) * sc).toFixed(1); };
      var h = '<svg viewBox="0 0 320 250" width="100%" style="max-width:480px">';
      shapes.forEach(function (s) { var cx = s[0].reduce(function (t, p) { return t + p[0]; }, 0) / 4, cy = s[0].reduce(function (t, p) { return t + p[1]; }, 0) / 4; h += '<polygon points="' + s[0].map(T).join(" ") + '" fill="' + s[1] + '" stroke="#475569"/><text x="' + T([cx, cy]).split(",")[0] + '" y="' + (+T([cx, cy]).split(",")[1] + 4) + '" font-size="12" text-anchor="middle" font-weight="700" fill="#0f172a">' + s[2] + "</text>"; });
      h += '<polygon points="' + [P, Q, R].map(T).join(" ") + '" fill="' + C1 + '" fill-opacity=".85" stroke="' + C1 + '"/></svg>';
      var cc = r(c, 3), whole = Math.abs(c - Math.round(c)) < 1e-9;
      return { v: h, n: "<b>a² + b² = c²</b> → " + a * a + " + " + b * b + " = <b>" + (a * a + b * b) + "</b>, তাই c = √" + (a * a + b * b) + " = <b>" + cc + "</b>। দুই ছোট বর্গের ক্ষেত্রফলের যোগফল (নীল + সবুজ) বড় বর্গের (হলুদ) সমান।" + (whole ? " 🎉 এটি একটি <b>পিথাগোরীয় ত্রয়ী</b> (" + a + ", " + b + ", " + Math.round(c) + ")।" : "") };
    });
  });

  /* ৪. ত্রিভুজের কোণ */
  add("m_tri", "ত্রিভুজের তিন কোণের সমষ্টি", "🔺", "দুই কোণ বদলান, তৃতীয়টি নিজে বের হবে", function (el) {
    return live(el, slider("A", "∠A (ডিগ্রি)", 10, 160, 1, 60) + slider("B", "∠B (ডিগ্রি)", 10, 160, 1, 50), function (v) {
      var Ad = v.A, Bd = v.B, Cd = 180 - Ad - Bd;
      if (Cd < 5) return { v: '<p style="color:#b45309;text-align:center">⚠ ∠A + ∠B খুব বড় হয়ে গেছে। ত্রিভুজ হতে হলে তিন কোণ মিলে ১৮০° হতে হবে, তাই ∠A + ∠B < ১৮০° রাখুন।</p>', n: "∠C = ১৮০° − ∠A − ∠B এখন ঋণাত্মক বা প্রায় শূন্য।" };
      var rad = Math.PI / 180, AB = 220, AC = AB * Math.sin(Bd * rad) / Math.sin(Cd * rad), Cx = AC * Math.cos(Ad * rad), Cy = AC * Math.sin(Ad * rad);
      var minx = Math.min(0, Cx), maxx = Math.max(AB, Cx), sc = Math.min(1, 280 / (maxx - minx), 200 / Cy), ox = 20 + (280 - (maxx - minx) * sc) / 2 - minx * sc, oy = 225;
      var P = function (x, y) { return [ox + x * sc, oy - y * sc]; }, a = P(0, 0), b = P(AB, 0), c = P(Cx, Cy);
      var h = '<svg viewBox="0 0 320 250" width="100%" style="max-width:480px"><polygon points="' + [a, b, c].map(function (p) { return p.join(","); }).join(" ") + '" fill="#eef1fd" stroke="' + C1 + '" stroke-width="3"/>' +
        '<text x="' + (a[0] - 4) + '" y="' + (a[1] + 16) + '" font-size="13" font-weight="700" text-anchor="end">A ' + Ad + "°</text>" +
        '<text x="' + (b[0] + 4) + '" y="' + (b[1] + 16) + '" font-size="13" font-weight="700">B ' + Bd + "°</text>" +
        '<text x="' + c[0] + '" y="' + (c[1] - 8) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + OK + '">C ' + Cd + "°</text></svg>";
      var big = Math.max(Ad, Bd, Cd), kind = Ad === Bd && Bd === Cd ? "সমবাহু" : (Ad === Bd || Bd === Cd || Ad === Cd) ? "সমদ্বিবাহু" : "বিষমবাহু", ang = big === 90 ? "সমকোণী" : big > 90 ? "স্থূলকোণী" : "সূক্ষ্মকোণী";
      return { v: h, n: "∠A + ∠B + ∠C = " + Ad + "° + " + Bd + "° + " + Cd + "° = <b>১৮০°</b>। ত্রিভুজটি <b>" + ang + "</b> ও <b>" + kind + "</b>।" };
    });
  });

  /* ৫. ইউনিট সার্কেল ও ত্রিকোণমিতি */
  add("m_trig", "ত্রিকোণমিতি: ইউনিট বৃত্ত", "⭕", "sin, cos, tan কোণের সাথে কীভাবে বদলায়", function (el) {
    return live(el, slider("t", "কোণ θ (ডিগ্রি)", 0, 360, 1, 30), function (v) {
      var th = v.t * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th), cx = 160, cy = 120, R = 90, px = cx + R * cs, py = cy - R * sn;
      var tn = Math.abs(cs) < 1e-9 ? null : sn / cs;
      var h = '<svg viewBox="0 0 320 250" width="100%" style="max-width:480px"><line x1="20" y1="' + cy + '" x2="300" y2="' + cy + '" stroke="#94a3b8"/><line x1="' + cx + '" y1="15" x2="' + cx + '" y2="225" stroke="#94a3b8"/><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="' + C1 + '" stroke-width="2"/>' +
        '<line x1="' + px + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '" stroke="' + BAD + '" stroke-width="4"/><line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + cy + '" stroke="' + OK + '" stroke-width="4"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + px + '" y2="' + py + '" stroke="' + C2 + '" stroke-width="3"/><circle cx="' + px + '" cy="' + py + '" r="6" fill="' + C2 + '"/>' +
        '<path d="M ' + (cx + 22) + " " + cy + " A 22 22 0 " + (v.t > 180 ? 1 : 0) + " 0 " + (cx + 22 * cs) + " " + (cy - 22 * sn) + '" fill="none" stroke="' + C2 + '" stroke-width="2"/>' +
        '<text x="' + (px + (cs >= 0 ? 8 : -8)) + '" y="' + ((cy + py) / 2) + '" font-size="11" fill="' + BAD + '" text-anchor="' + (cs >= 0 ? "start" : "end") + '" font-weight="700">sin</text><text x="' + ((cx + px) / 2) + '" y="' + (cy + (sn >= 0 ? 14 : -6)) + '" font-size="11" fill="' + OK + '" text-anchor="middle" font-weight="700">cos</text></svg>';
      var q = v.t === 0 || v.t % 90 === 0 ? "অক্ষের ওপর" : v.t < 90 ? "১ম চতুর্ভাগ (সব ধনাত্মক)" : v.t < 180 ? "২য় চতুর্ভাগ (শুধু sin ধনাত্মক)" : v.t < 270 ? "৩য় চতুর্ভাগ (শুধু tan ধনাত্মক)" : "৪র্থ চতুর্ভাগ (শুধু cos ধনাত্মক)";
      return { v: h, n: "θ = <b>" + v.t + "°</b> → <span style='color:" + BAD + "'>sin θ = <b>" + r(sn, 3) + "</b></span>, <span style='color:" + OK + "'>cos θ = <b>" + r(cs, 3) + "</b></span>, tan θ = <b>" + (tn === null ? "অসংজ্ঞায়িত" : r(tn, 3)) + "</b>। বিন্দুটি " + q + "। মনে রাখুন: sin² θ + cos² θ = " + r(sn * sn + cs * cs, 3) + "।" };
    });
  });

  /* ৬. গসাগু ও লসাগু (ইউক্লিডীয় পদ্ধতি) */
  add("m_hcf", "গসাগু ও লসাগু (ভাগ পদ্ধতি)", "➗", "ইউক্লিডের অ্যালগরিদম ধাপে ধাপে", function (el) {
    el.innerHTML = '<div class="lb-in">' + fld("প্রথম সংখ্যা", '<input id="hA" value="48" inputmode="numeric" style="width:100px">') + fld("দ্বিতীয় সংখ্যা", '<input id="hB" value="18" inputmode="numeric" style="width:100px">') + '<button type="button" class="lb-btn g" id="hGo">দেখাও</button></div><div id="hS"></div>';
    var S = Stepper($("#hS", el));
    function go() {
      var a = +$("#hA", el).value, b = +$("#hB", el).value;
      if (!(a >= 1 && b >= 1 && a <= 99999 && b <= 99999) || a !== Math.floor(a) || b !== Math.floor(b)) return S.load([{ v: "", n: "⚠ ১ থেকে ৯৯৯৯৯-এর মধ্যে দুটি পূর্ণ সংখ্যা লিখুন।" }]);
      var x = Math.max(a, b), y = Math.min(a, b), rows = [], steps = [];
      while (y > 0) { rows.push({ x: x, y: y, q: Math.floor(x / y), r: x % y }); var t = x % y; x = y; y = t; }
      var hcf = x, lcm = a / hcf * b;
      var tbl = function (k) { var h = '<table class="lb-tb"><tr><th>ভাজ্য</th><th>ভাজক</th><th>ভাগফল</th><th>ভাগশেষ</th></tr>'; for (var i = 0; i <= k; i++) h += "<tr" + (i === k ? ' class="on"' : "") + "><td>" + rows[i].x + "</td><td>" + rows[i].y + "</td><td>" + rows[i].q + "</td><td><b>" + rows[i].r + "</b></td></tr>"; return h + "</table>"; };
      rows.forEach(function (q, i) { steps.push({ v: tbl(i), n: q.x + " ÷ " + q.y + " = " + q.q + ", ভাগশেষ <b>" + q.r + "</b>।" + (q.r ? " এবার ভাজক " + q.y + " ভাজ্য হবে, আর ভাগশেষ " + q.r + " ভাজক হবে।" : " ভাগশেষ ০ হয়ে গেছে, তাই এখানেই থামি।") }); });
      steps.push({ v: tbl(rows.length - 1) + '<p style="margin-top:12px;font-size:20px">গসাগু = <b style="color:#059669">' + hcf + '</b> &nbsp; লসাগু = <b style="color:#059669">' + lcm + "</b></p>", n: "শেষ ভাজক <b>" + hcf + "</b>-ই গসাগু (গ.সা.গু)। লসাগু = (" + a + " × " + b + ") ÷ " + hcf + " = <b>" + lcm + "</b>।" });
      S.load(steps);
    }
    $("#hGo", el).onclick = go; go(); return S;
  });

  /* ৭. গ্রাফ ট্রাভার্সাল BFS / DFS */
  add("m_graph", "গ্রাফ ভ্রমণ: BFS ও DFS", "🕸️", "কোন নোড কখন দেখা হয়, কিউ ও স্ট্যাকসহ", function (el) {
    var POS = { A: [160, 30], B: [70, 90], C: [250, 90], D: [40, 170], E: [160, 150], F: [280, 170], G: [160, 215] };
    var ADJ = { A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "E", "F"], D: ["B", "G"], E: ["B", "C", "G"], F: ["C", "G"], G: ["D", "E", "F"] };
    el.innerHTML = '<div class="lb-in">' + fld("পদ্ধতি", '<select id="gK"><option value="bfs">BFS (প্রস্থ-অগ্রাধিকার, কিউ)</option><option value="dfs">DFS (গভীরতা-অগ্রাধিকার, স্ট্যাক)</option></select>') + fld("শুরুর নোড", '<select id="gS">' + Object.keys(POS).map(function (k) { return "<option>" + k + "</option>"; }).join("") + "</select>") + '<button type="button" class="lb-btn g" id="gGo">দেখাও</button></div><div id="gV"></div>';
    var S = Stepper($("#gV", el));
    function svg(vis, cur, fr) {
      var h = '<svg viewBox="0 0 320 240" width="100%" style="max-width:420px">';
      Object.keys(ADJ).forEach(function (u) { ADJ[u].forEach(function (w) { if (u < w) h += '<line x1="' + POS[u][0] + '" y1="' + POS[u][1] + '" x2="' + POS[w][0] + '" y2="' + POS[w][1] + '" stroke="#94a3b8" stroke-width="2"/>'; }); });
      Object.keys(POS).forEach(function (k) { var f = k === cur ? C2 : vis.indexOf(k) >= 0 ? "#6ee7b7" : "#fff", st = fr.indexOf(k) >= 0 ? "#3a4fd0" : "#475569"; h += '<circle cx="' + POS[k][0] + '" cy="' + POS[k][1] + '" r="17" fill="' + f + '" stroke="' + st + '" stroke-width="' + (fr.indexOf(k) >= 0 ? 4 : 2) + '"/><text x="' + POS[k][0] + '" y="' + (POS[k][1] + 5) + '" text-anchor="middle" font-weight="800" fill="#0f172a">' + k + "</text>"; });
      return h + "</svg>";
    }
    function go() {
      var st = $("#gS", el).value, bfs = $("#gK", el).value === "bfs", vis = [], steps = [], seen = {}, fr = [st];
      steps.push({ v: svg([], "", fr) + '<p style="margin-top:6px">' + (bfs ? "কিউ" : "স্ট্যাক") + ": [ " + fr.join(", ") + " ]</p>", n: "শুরু: <b>" + st + "</b>-কে " + (bfs ? "কিউতে" : "স্ট্যাকে") + " রাখলাম। প্রতিবার " + (bfs ? "<b>সামনের</b>" : "<b>ওপরের</b>") + " নোডটি বের করে দেখব এবং তার প্রতিবেশীদের যোগ করব।" });
      if (bfs) seen[st] = 1;
      while (fr.length) {
        var u = bfs ? fr.shift() : fr.pop();
        if (!bfs && vis.indexOf(u) >= 0) continue;
        vis.push(u); var nb = ADJ[u].slice().sort(), added = [];
        if (bfs) nb.forEach(function (w) { if (!seen[w]) { seen[w] = 1; fr.push(w); added.push(w); } });
        else nb.slice().reverse().forEach(function (w) { if (vis.indexOf(w) < 0) { fr.push(w); added.push(w); } });
        steps.push({ v: svg(vis, u, fr) + '<p style="margin-top:6px">' + (bfs ? "কিউ" : "স্ট্যাক") + ": [ " + fr.join(", ") + " ] &nbsp; দেখা হয়েছে: " + vis.join(" → ") + "</p>", n: "<b>" + u + "</b>-কে দেখলাম (সোনালি)। " + (added.length ? "নতুন প্রতিবেশী <b>" + added.join(", ") + "</b>-কে " + (bfs ? "কিউর পেছনে" : "স্ট্যাকে") + " যোগ করলাম।" : "নতুন কোনো প্রতিবেশী যোগ করার নেই।") });
      }
      steps.push({ v: svg(vis, "", []) + '<p style="margin-top:6px;font-weight:700;color:#059669">ভ্রমণক্রম: ' + vis.join(" → ") + "</p>", n: "✅ সব নোড দেখা হয়েছে। " + (bfs ? "BFS কাছের নোডগুলো আগে দেখে (স্তরে স্তরে)।" : "DFS একটি পথে যতটা সম্ভব গভীরে গিয়ে তারপর ফেরে।") });
      S.load(steps);
    }
    $("#gGo", el).onclick = go; go(); return S;
  });

  /* ৮. সেট ও ভেন চিত্র */
  add("m_set", "সেট ও ভেন চিত্র", "🔵", "সংযোগ, ছেদ, বিয়োগ ও পূরক সেট", function (el) {
    return live(el, '<div style="flex:1 1 200px"><label>সেট A (কমা দিয়ে)</label><input data-v="A" value="1, 2, 3, 4, 5, 6" style="width:100%"></div><div style="flex:1 1 200px"><label>সেট B</label><input data-v="B" value="4, 5, 6, 7, 8" style="width:100%"></div>' +
      '<div style="flex:1 1 160px"><label>প্রক্রিয়া</label><select data-v="op" style="width:100%"><option value="u">A ∪ B (সংযোগ)</option><option value="i">A ∩ B (ছেদ)</option><option value="ab">A − B</option><option value="ba">B − A</option><option value="ca">A′ (A-এর পূরক)</option><option value="sd">A △ B (প্রতিসম অন্তর)</option></select></div>', function (v) {
      var pa = function (t) { return Array.from(new Set(String(t).split(/[\s,،]+/).filter(Boolean).map(Number).filter(function (x) { return isFinite(x) && x >= 0 && x <= 99 && x === Math.floor(x); }))).sort(function (a, b) { return a - b; }); };
      var a = pa(v.A), b = pa(v.B);
      if (a.length > 12 || b.length > 12) return { v: "", n: "⚠ প্রতি সেটে সর্বোচ্চ ১২টি সংখ্যা (০–৯৯) দিন।" };
      var U = Array.from(new Set(a.concat(b, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))).sort(function (x, y) { return x - y; }).filter(function (x) { return U0(x); });
      function U0() { return true; }
      var inA = function (x) { return a.indexOf(x) >= 0; }, inB = function (x) { return b.indexOf(x) >= 0; };
      var onlyA = a.filter(function (x) { return !inB(x); }), both = a.filter(inB), onlyB = b.filter(function (x) { return !inA(x); }), out = U.filter(function (x) { return !inA(x) && !inB(x); });
      var hl = { u: [1, 1, 1, 0], i: [0, 1, 0, 0], ab: [1, 0, 0, 0], ba: [0, 0, 1, 0], ca: [0, 0, 1, 1], sd: [1, 0, 1, 0] }[v.op], col = "#fde68a", base = "#fff";
      var txt = function (arr, x, y) { var s = arr.join(", "); return '<text x="' + x + '" y="' + y + '" font-size="12" text-anchor="middle" fill="#0f172a" font-weight="700">' + (s.length > 14 ? s.slice(0, 13) + "…" : s) + "</text>"; };
      var h = '<svg viewBox="0 0 320 220" width="100%" style="max-width:460px"><defs><clipPath id="clA"><circle cx="125" cy="105" r="70"/></clipPath></defs><rect x="5" y="5" width="310" height="210" rx="10" fill="' + (hl[3] ? col : base) + '" stroke="#475569"/><text x="14" y="22" font-size="12" font-weight="700" fill="#475569">U</text>' +
        '<circle cx="125" cy="105" r="70" fill="' + (hl[0] ? col : base) + '" stroke="' + C1 + '" stroke-width="2"/><circle cx="195" cy="105" r="70" fill="' + (hl[2] ? col : base) + '" stroke="#b45309" stroke-width="2"/>' +
        '<circle cx="195" cy="105" r="70" clip-path="url(#clA)" fill="' + (hl[1] ? col : base) + '" stroke="#475569" stroke-width="1"/>' +
        '<circle cx="125" cy="105" r="70" fill="none" stroke="' + C1 + '" stroke-width="2"/><circle cx="195" cy="105" r="70" fill="none" stroke="#b45309" stroke-width="2"/>' +
        '<text x="70" y="40" font-size="14" font-weight="800" fill="' + C1 + '">A</text><text x="250" y="40" font-size="14" font-weight="800" fill="#b45309">B</text>' + txt(onlyA, 92, 108) + txt(both, 160, 108) + txt(onlyB, 228, 108) + txt(out, 160, 200) + "</svg>";
      var res = { u: a.concat(onlyB), i: both, ab: onlyA, ba: onlyB, ca: onlyB.concat(out), sd: onlyA.concat(onlyB) }[v.op].slice().sort(function (x, y) { return x - y; });
      var nm = { u: "A ∪ B", i: "A ∩ B", ab: "A − B", ba: "B − A", ca: "A′ (সার্বিক সেট U = A ∪ B ∪ {১..১০})", sd: "A △ B" }[v.op];
      return { v: h, n: "A = {" + a.join(", ") + "}, B = {" + b.join(", ") + "}। <b>" + nm + " = {" + res.join(", ") + "}</b> (হলুদ অংশ)। n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = " + a.length + " + " + b.length + " − " + both.length + " = <b>" + (a.length + b.length - both.length) + "</b>।" };
    });
  });

  if (window.ssLabReady) window.ssLabReady();
})();
