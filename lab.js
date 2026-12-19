/* সময় সোপান — ভিজুয়াল ল্যাব: ছাত্র নিজে ইনপুট দিয়ে ধাপে ধাপে অ্যানিমেশন দেখে শেখে।
   সবকিছু ব্রাউজারেই চলে; কোনো তথ্য কোথাও পাঠানো হয় না। */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯".charAt(+d); }); };
  var root = $("#lab");
  if (!root) return;

  /* ---------- স্টাইল ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".lb-card{display:flex;align-items:center;gap:14px;text-align:left;width:100%;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.06);transition:.15s;cursor:pointer;position:relative}",
    ".lb-card:hover{transform:translateY(-2px);box-shadow:0 8px 20px -8px rgba(20,31,133,.35);border-color:#3a4fd0}",
    ".lb-card[disabled]{opacity:.55;cursor:default;transform:none;box-shadow:none}",
    ".lb-ic{flex:none;width:52px;height:52px;border-radius:14px;display:grid;place-items:center;font-size:26px;background:linear-gradient(135deg,#eef1fd,#fdf3d0)}",
    ".lb-t{font-weight:700;color:#141f85;font-size:17px}.lb-d{font-size:13px;color:#64748b;margin-top:2px}",
    ".lb-tag{position:absolute;top:8px;right:10px;font-size:11px;border-radius:99px;padding:1px 8px;background:#fef3c7;color:#92400e}",
    ".lb-tag.ok{background:#d1fae5;color:#065f46}",
    ".lb-crumb button{color:#2a3bbd;font-weight:600}.lb-crumb span{color:#94a3b8;margin:0 6px}",
    ".lb-box{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:16px}",
    ".lb-in{display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin-bottom:12px}",
    ".lb-in label{font-size:12px;color:#64748b;display:block;margin-bottom:2px}",
    ".lb-in input[type=range]{padding:0;border:0;background:transparent}.lb-in input,.lb-in select{box-sizing:border-box;max-width:100%}.lb-in input,.lb-in select{border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font-size:15px;background:#fff;color:#0f172a;min-width:0}",
    ".lb-btn{border-radius:10px;padding:8px 14px;font-weight:600;background:#141f85;color:#fff;font-size:15px}",
    ".lb-btn.g{background:#f0b000;color:#1a1a1a}.lb-btn.l{background:#e2e8f0;color:#1e293b}",
    ".lb-btn:disabled{opacity:.4}",
    ".lb-view{min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 0;overflow-x:auto}",
    ".lb-note{background:#eef1fd;border-left:4px solid #3a4fd0;border-radius:8px;padding:10px 12px;font-size:15px;min-height:46px;color:#0f172a}",
    ".lb-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}",
    ".lb-bar{height:6px;border-radius:9px;background:#e2e8f0;overflow:hidden;margin-top:10px}.lb-bar>i{display:block;height:100%;background:#f0b000;transition:width .2s}",
    ".lb-bars{display:flex;align-items:flex-end;gap:6px;height:170px;justify-content:center}",
    ".lb-b{width:34px;border-radius:6px 6px 0 0;background:#94a3b8;position:relative;transition:height .25s,background .2s}",
    ".lb-b b{position:absolute;top:-20px;left:0;right:0;text-align:center;font-size:13px;color:#0f172a}",
    ".lb-b.c{background:#f0b000}.lb-b.s{background:#ef4444}.lb-b.d{background:#10b981}",
    ".lb-cells{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
    ".lb-cell{min-width:44px;text-align:center;border:2px solid #cbd5e1;border-radius:10px;padding:6px 4px;font-size:16px;font-weight:700;background:#fff;color:#0f172a;transition:.2s}",
    ".lb-cell small{display:block;font-size:11px;font-weight:400;color:#64748b}",
    ".lb-cell.c{border-color:#f0b000;background:#fff7d6}.lb-cell.f{border-color:#10b981;background:#d1fae5}.lb-cell.x{opacity:.3}.lb-cell.m{border-color:#3a4fd0;background:#eef1fd}",
    ".lb-tb{border-collapse:collapse;font-size:15px}.lb-tb th,.lb-tb td{border:1px solid #cbd5e1;padding:5px 12px;text-align:center}.lb-tb th{background:#eef1fd;color:#141f85}",
    ".lb-tb tr.on td{background:#fff7d6;font-weight:700}",
    ".lb-sw{display:inline-grid;place-items:center;width:56px;height:44px;border-radius:12px;font-weight:800;font-size:20px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;cursor:pointer}",
    ".lb-sw.on{background:#10b981;border-color:#059669;color:#fff}",
    ".lb-gt{padding:6px 12px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;font-weight:700;font-size:14px;color:#0f172a}.lb-gt.on{background:#141f85;color:#fff;border-color:#141f85}",
    "html.dark .lb-card,html.dark .lb-box,html.dark .lb-cell,html.dark .lb-sw,html.dark .lb-gt,html.dark .lb-in input,html.dark .lb-in select{background:#111a2e!important;color:#e5e9f5!important;border-color:#34415f}",
    "html.dark .lb-t,html.dark .lb-tb th{color:#9db0ff}html.dark .lb-d,html.dark .lb-in label,html.dark .lb-cell small{color:#a3aec6}",
    "html.dark .lb-note{background:#16213b;color:#e5e9f5}html.dark .lb-ic{background:#16213b}html.dark .lb-tb th{background:#16213b}html.dark .lb-tb th,html.dark .lb-tb td{border-color:#34415f}",
    "html.dark .lb-cell.c,html.dark .lb-tb tr.on td{background:#4a3b0a!important}html.dark .lb-cell.f{background:#0b3b2e!important}html.dark .lb-cell.m{background:#1b2650!important}",
    "html.dark .lb-b b{color:#e5e9f5}html.dark .lb-sw.on{background:#10b981!important;color:#fff!important}html.dark .lb-gt.on{background:#3a4fd0!important}",
    "@media(max-width:480px){.lb-b{width:26px}.lb-cell{min-width:38px;font-size:14px}}"
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- ধাপ-ইঞ্জিন ---------- */
  function Stepper(box) {
    box.innerHTML = '<div class="lb-view"></div><div class="lb-note"></div>' +
      '<div class="lb-bar"><i style="width:0"></i></div>' +
      '<div class="lb-ctl"><button type="button" class="lb-btn l" data-k="first" aria-label="শুরুতে">⏮</button><button type="button" class="lb-btn l" data-k="prev" aria-label="আগের ধাপ">◀ আগের</button>' +
      '<button type="button" class="lb-btn" data-k="play">▶ চালাও</button><button type="button" class="lb-btn l" data-k="next" aria-label="পরের ধাপ">পরের ▶</button>' +
      '<label class="text-sm" style="display:flex;align-items:center;gap:6px;color:#64748b">গতি <input type="range" min="1" max="5" value="3" data-k="spd" style="width:90px"></label>' +
      '<span class="text-sm" data-k="cnt" style="color:#64748b;margin-left:auto"></span></div>';
    var st = { steps: [], i: 0, t: null }, view = $(".lb-view", box), note = $(".lb-note", box), bar = $(".lb-bar>i", box), cnt = $('[data-k="cnt"]', box), pb = $('[data-k="play"]', box);
    function draw() {
      var s = st.steps[st.i];
      view.innerHTML = s ? s.v : '<p style="color:#94a3b8">ওপরে ইনপুট দিয়ে "দেখাও" চাপুন</p>';
      note.innerHTML = s ? s.n : "";
      var n = st.steps.length;
      bar.style.width = n > 1 ? (st.i / (n - 1) * 100) + "%" : (n ? "100%" : "0");
      cnt.textContent = n ? "ধাপ " + bn(st.i + 1) + " / " + bn(n) : "";
    }
    function stop() { if (st.t) { clearInterval(st.t); st.t = null; } pb.textContent = "▶ চালাও"; }
    function go(i) { st.i = Math.max(0, Math.min(st.steps.length - 1, i)); draw(); }
    function play() {
      if (!st.steps.length) return;
      if (st.t) return stop();
      if (st.i >= st.steps.length - 1) st.i = 0;
      pb.textContent = "⏸ থামাও"; draw();
      var ms = [1800, 1300, 900, 550, 300][(+$('[data-k="spd"]', box).value || 3) - 1];
      st.t = setInterval(function () { if (st.i >= st.steps.length - 1) return stop(); go(st.i + 1); }, ms);
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"); if (!b || b.tagName !== "BUTTON") return;
      var k = b.getAttribute("data-k");
      if (k === "play") play(); else { stop(); if (k === "next") go(st.i + 1); else if (k === "prev") go(st.i - 1); else if (k === "first") go(0); }
    });
    $('[data-k="spd"]', box).addEventListener("change", function () { if (st.t) { stop(); play(); } });
    draw();
    return { load: function (steps) { stop(); st.steps = steps; st.i = 0; draw(); }, stop: stop, go: go, get: function () { return st; } };
  }
  function fld(label, inner) { return "<div><label>" + label + "</label>" + inner + "</div>"; }
  function parseList(txt, max) {
    var a = String(txt).split(/[\s,،]+/).filter(Boolean).map(function (x) { return Number(String(x).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); })); });
    if (!a.length || a.some(function (x) { return !isFinite(x) || x < 1 || x > 99 || x !== Math.floor(x); })) return null;
    return a.slice(0, max);
  }
  function rndList(n) { var a = []; while (a.length < n) a.push(1 + Math.floor(Math.random() * 99)); return a; }

  /* ---------- কাজে লাগানো সহায়ক (নতুন ল্যাব ফাইলগুলোও এগুলো ব্যবহার করে) ---------- */
  function slider(k, label, min, max, step, val) { return '<div style="flex:1 1 150px"><label>' + label + ': <b data-o="' + k + '">' + val + '</b></label><input type="range" data-v="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" style="width:100%"></div>'; }
  function select(k, label, opts, val) { return '<div style="flex:1 1 150px"><label>' + label + '</label><select data-v="' + k + '" style="width:100%">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function numin(k, label, val, min, max, w) { return '<div><label>' + label + '</label><input type="number" data-v="' + k + '" value="' + val + '" min="' + min + '" max="' + max + '" inputmode="decimal" style="width:' + (w || 100) + 'px"></div>'; }
  function live(el, ctl, upd) {
    el.innerHTML = '<div class="lb-in" style="align-items:stretch">' + ctl + '</div><div class="lb-view"></div><div class="lb-note"></div>';
    var v = $(".lb-view", el), n = $(".lb-note", el), o = { stop: function () { if (o.cleanup) o.cleanup(); } };
    function vals() { var r = {}; el.querySelectorAll("[data-v]").forEach(function (x) { r[x.getAttribute("data-v")] = (x.type === "range" || x.type === "number") ? +x.value : x.value; }); return r; }
    function run() {
      if (o.cleanup) { o.cleanup(); o.cleanup = null; }
      var r = upd(vals(), o); v.innerHTML = r.v; n.innerHTML = r.n || "";
      el.querySelectorAll("[data-o]").forEach(function (b) { var i = el.querySelector('[data-v="' + b.getAttribute("data-o") + '"]'); if (i) b.textContent = i.value; });
      if (r.after) r.after(v);
    }
    el.addEventListener("input", run); el.addEventListener("change", run); run(); o.run = run;
    return o;
  }
  /* স্থানাঙ্ক-গ্রিডসহ SVG: X(x), Y(y) দিয়ে বিন্দু বসাও; শেষে "</svg>" নিজে যোগ করো */
  function grid(x0, x1, y0, y1, sx, sy, xl, yl) {
    var L = 38, R = 332, T = 10, B = 226, X = function (x) { return L + (x - x0) / (x1 - x0) * (R - L); }, Y = function (y) { return B - (y - y0) / (y1 - y0) * (B - T); };
    var h = '<svg viewBox="0 0 340 260" width="100%" style="max-width:520px;background:#fff;border:1px solid #e2e8f0;border-radius:12px" role="img">';
    var f = function (n) { return Math.abs(n) >= 1000 ? Math.round(n / 100) / 10 + "k" : (Math.round(n * 100) / 100); };
    for (var x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) h += '<line x1="' + X(x) + '" y1="' + T + '" x2="' + X(x) + '" y2="' + B + '" stroke="#e2e8f0"/><text x="' + X(x) + '" y="' + (B + 13) + '" font-size="9" fill="#64748b" text-anchor="middle">' + f(x) + "</text>";
    for (var y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) h += '<line x1="' + L + '" y1="' + Y(y) + '" x2="' + R + '" y2="' + Y(y) + '" stroke="#e2e8f0"/><text x="' + (L - 4) + '" y="' + (Y(y) + 3) + '" font-size="9" fill="#64748b" text-anchor="end">' + f(y) + "</text>";
    if (x0 <= 0 && x1 >= 0) h += '<line x1="' + X(0) + '" y1="' + T + '" x2="' + X(0) + '" y2="' + B + '" stroke="#475569" stroke-width="1.5"/>';
    if (y0 <= 0 && y1 >= 0) h += '<line x1="' + L + '" y1="' + Y(0) + '" x2="' + R + '" y2="' + Y(0) + '" stroke="#475569" stroke-width="1.5"/>';
    h += '<text x="' + (R) + '" y="256" font-size="11" fill="#141f85" text-anchor="end">' + (xl || "") + '</text><text x="4" y="8" font-size="11" fill="#141f85">' + (yl || "") + "</text>";
    return { h: h, X: X, Y: Y, L: L, R: R, T: T, B: B };
  }
  function inRange(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function n2(x, d) { var m = Math.pow(10, d == null ? 2 : d); return Math.round(x * m) / m; }
  function money(x) { return "৳" + bn(Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")); }

  /* ---------- ল্যাব ১: সংখ্যা পদ্ধতি ---------- */
  function labNum(el) {
    el.innerHTML = '<div class="lb-in">' + fld("কী থেকে কী", '<select id="nM"><option value="d2b">দশমিক → বাইনারি</option><option value="b2d">বাইনারি → দশমিক</option></select>') +
      fld("সংখ্যা", '<input id="nV" value="45" inputmode="numeric" maxlength="16" style="width:150px">') + '<button type="button" class="lb-btn g" id="nGo">দেখাও</button></div><div id="nS"></div>' +
      '<p class="text-xs" style="color:#64748b;margin-top:8px">দশমিক সংখ্যা ০ থেকে ৬৫৫৩৫; বাইনারিতে সর্বোচ্চ ১৬টি অঙ্ক (শুধু 0 ও 1)।</p>';
    var S = Stepper($("#nS", el));
    function go() {
      var m = $("#nM", el).value, v = $("#nV", el).value.trim().replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }), steps = [];
      if (m === "d2b") {
        if (!/^\d{1,5}$/.test(v) || +v > 65535) return S.load([{ v: "", n: "⚠ ০ থেকে ৬৫৫৩৫-এর মধ্যে একটি পূর্ণ সংখ্যা লিখুন।" }]);
        var n = +v, rows = [], q = n;
        if (n === 0) rows.push({ a: 0, q: 0, r: 0 });
        while (q > 0) { rows.push({ a: q, q: Math.floor(q / 2), r: q % 2 }); q = Math.floor(q / 2); }
        var tbl = function (k, done) {
          var h = '<table class="lb-tb"><tr><th>ভাগ</th><th>ভাগফল</th><th>ভাগশেষ</th></tr>';
          for (var i = 0; i <= k; i++) h += '<tr' + (i === k && !done ? ' class="on"' : "") + '><td>' + rows[i].a + ' ÷ 2</td><td>' + rows[i].q + '</td><td><b>' + rows[i].r + '</b></td></tr>';
          h += "</table>";
          if (done) { var bin = rows.slice().reverse().map(function (r) { return r.r; }).join(""); h += '<p style="margin-top:12px;font-size:26px;font-weight:800;color:#059669;letter-spacing:3px">' + bin + '<small style="font-size:13px;color:#64748b;letter-spacing:0"> (২)</small></p>'; }
          return h;
        };
        rows.forEach(function (r, i) { steps.push({ v: tbl(i, false), n: r.a + "-কে ২ দিয়ে ভাগ করলে ভাগফল <b>" + r.q + "</b>, ভাগশেষ <b>" + r.r + "</b>।" + (r.q ? " এবার ভাগফল " + r.q + "-কে আবার ২ দিয়ে ভাগ করব।" : " ভাগফল ০ হয়ে গেছে, তাই থামলাম।") }); });
        var bin = rows.slice().reverse().map(function (r) { return r.r; }).join("");
        steps.push({ v: tbl(rows.length - 1, true), n: "ভাগশেষগুলো <b>নিচ থেকে উপরে</b> পড়লে পাই <b>" + bin + "</b>। অর্থাৎ " + n + " = (" + bin + ")<sub>২</sub>। হেক্সাডেসিমাল: <b>" + n.toString(16).toUpperCase() + "</b>, অক্টাল: <b>" + n.toString(8) + "</b>।" });
      } else {
        if (!/^[01]{1,16}$/.test(v)) return S.load([{ v: "", n: "⚠ শুধু 0 ও 1 দিয়ে সর্বোচ্চ ১৬ অঙ্কের সংখ্যা লিখুন।" }]);
        var L = v.length, sum = 0;
        var cells = function (k) {
          var h = '<div class="lb-cells">';
          for (var i = 0; i < L; i++) h += '<div class="lb-cell' + (i === k ? " c" : i < k ? " f" : "") + '">' + v[i] + '<small>২<sup>' + (L - 1 - i) + '</sup> = ' + Math.pow(2, L - 1 - i) + '</small></div>';
          return h + "</div>";
        };
        steps.push({ v: cells(-1), n: "প্রতিটি অঙ্কের একটি <b>স্থানীয় মান</b> আছে: ডানদিক থেকে ২<sup>০</sup>, ২<sup>১</sup>, ২<sup>২</sup>… বাঁদিক থেকে একে একে যোগ করব।" });
        for (var i = 0; i < L; i++) {
          var w = Math.pow(2, L - 1 - i), c = +v[i] * w; sum += c;
          steps.push({ v: cells(i) + '<p style="margin-top:10px;font-size:18px">যোগফল এখন = <b style="color:#059669">' + sum + '</b></p>', n: "অঙ্ক <b>" + v[i] + "</b> × " + w + " = <b>" + c + "</b>। " + (c ? "যোগ হলো।" : "০ তাই কিছু যোগ হলো না।") + " যোগফল = " + sum });
        }
        steps.push({ v: cells(L) + '<p style="margin-top:10px;font-size:26px;font-weight:800;color:#059669">' + sum + '</p>', n: "(" + v + ")<sub>২</sub> = <b>" + sum + "</b> (দশমিক)।" });
      }
      S.load(steps);
    }
    $("#nGo", el).onclick = go; go();
    return S;
  }

  /* ---------- ল্যাব ২: লজিক গেট ---------- */
  var GATES = {
    AND: { f: function (a, b) { return a & b; }, d: "দুটি ইনপুটই 1 হলে তবেই আউটপুট 1।", two: 1 },
    OR: { f: function (a, b) { return a | b; }, d: "যেকোনো একটি ইনপুট 1 হলেই আউটপুট 1।", two: 1 },
    NOT: { f: function (a) { return a ? 0 : 1; }, d: "ইনপুটের উল্টো মান দেয় (0 হলে 1, 1 হলে 0)।", two: 0 },
    NAND: { f: function (a, b) { return (a & b) ? 0 : 1; }, d: "AND-এর উল্টো: দুটিই 1 হলে 0, নইলে 1।", two: 1 },
    NOR: { f: function (a, b) { return (a | b) ? 0 : 1; }, d: "OR-এর উল্টো: দুটিই 0 হলে তবেই 1।", two: 1 },
    XOR: { f: function (a, b) { return a ^ b; }, d: "ইনপুট দুটি আলাদা হলে 1, একই হলে 0।", two: 1 },
    XNOR: { f: function (a, b) { return (a ^ b) ? 0 : 1; }, d: "XOR-এর উল্টো: ইনপুট দুটি একই হলে 1।", two: 1 }
  };
  function labGate(el) {
    var g = "AND", A = 0, B = 0;
    function draw() {
      var G = GATES[g], out = G.two ? G.f(A, B) : G.f(A), col = function (x) { return x ? "#10b981" : "#94a3b8"; };
      var svg = '<svg viewBox="0 0 320 150" width="100%" style="max-width:360px" role="img" aria-label="' + g + ' গেট">' +
        (G.two ? '<line x1="20" y1="45" x2="110" y2="45" stroke="' + col(A) + '" stroke-width="5"/><line x1="20" y1="105" x2="110" y2="105" stroke="' + col(B) + '" stroke-width="5"/>' +
          '<text x="8" y="40" font-size="15" fill="' + col(A) + '" font-weight="700">A</text><text x="8" y="100" font-size="15" fill="' + col(B) + '" font-weight="700">B</text>'
          : '<line x1="20" y1="75" x2="110" y2="75" stroke="' + col(A) + '" stroke-width="5"/><text x="8" y="70" font-size="15" fill="' + col(A) + '" font-weight="700">A</text>') +
        '<rect x="110" y="25" width="100" height="100" rx="16" fill="#141f85"/><text x="160" y="83" font-size="24" fill="#fff" text-anchor="middle" font-weight="800">' + g + '</text>' +
        '<line x1="210" y1="75" x2="300" y2="75" stroke="' + col(out) + '" stroke-width="5"/><circle cx="300" cy="75" r="11" fill="' + col(out) + '"/>' +
        '<text x="262" y="64" font-size="15" fill="' + col(out) + '" font-weight="700">Y = ' + out + '</text></svg>';
      var rows = "", combos = G.two ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[0], [1]];
      combos.forEach(function (c) { var o = G.two ? G.f(c[0], c[1]) : G.f(c[0]), on = G.two ? (c[0] === A && c[1] === B) : c[0] === A; rows += '<tr' + (on ? ' class="on"' : "") + "><td>" + c[0] + "</td>" + (G.two ? "<td>" + c[1] + "</td>" : "") + "<td>" + o + "</td></tr>"; });
      el.innerHTML = '<div class="lb-in" style="flex-direction:column;align-items:stretch"><div style="display:flex;flex-wrap:wrap;gap:6px">' + Object.keys(GATES).map(function (k) { return '<button type="button" class="lb-gt' + (k === g ? " on" : "") + '" data-g="' + k + '">' + k + "</button>"; }).join("") + "</div>" +
        '<div style="display:flex;gap:10px;align-items:center;margin-top:8px"><span>ইনপুট চাপলে বদলাবে:</span><button type="button" class="lb-sw' + (A ? " on" : "") + '" data-i="A" aria-label="ইনপুট A">A=' + A + "</button>" + (G.two ? '<button type="button" class="lb-sw' + (B ? " on" : "") + '" data-i="B" aria-label="ইনপুট B">B=' + B + "</button>" : "") + "</div></div>" +
        '<div class="lb-view">' + svg + '</div><div class="lb-note"><b>' + g + ":</b> " + G.d + " এখন আউটপুট <b>Y = " + out + "</b>।</div>" +
        '<div style="display:flex;justify-content:center;margin-top:12px"><table class="lb-tb"><tr><th>A</th>' + (G.two ? "<th>B</th>" : "") + "<th>Y</th></tr>" + rows + "</table></div>";
    }
    el.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.g) g = b.dataset.g; else if (b.dataset.i === "A") A = A ? 0 : 1; else if (b.dataset.i === "B") B = B ? 0 : 1; else return;
      draw();
    };
    draw();
    return { stop: function () {} };
  }

  /* ---------- ল্যাব ৩: সর্টিং ---------- */
  function sortSteps(kind, a0) {
    var a = a0.slice(), n = a.length, steps = [], done = {}, cmpN = 0, swN = 0;
    function snap(c, sw, note) { steps.push({ a: a.slice(), c: c || [], sw: !!sw, d: Object.keys(done).map(Number), n: note }); }
    snap([], 0, "শুরুর সাজানো-না-থাকা তালিকা। এবার <b>" + { bubble: "বাবল সর্ট", selection: "সিলেকশন সর্ট", insertion: "ইনসার্শন সর্ট" }[kind] + "</b> চালাব।");
    function swap(i, j, why) { var t = a[i]; a[i] = a[j]; a[j] = t; swN++; snap([i, j], 1, why); }
    if (kind === "bubble") {
      for (var i = 0; i < n - 1; i++) {
        for (var j = 0; j < n - i - 1; j++) {
          cmpN++; var bigger = a[j] > a[j + 1];
          snap([j, j + 1], 0, a[j] + " ও " + a[j + 1] + " তুলনা: " + a[j] + (bigger ? " বড়, তাই জায়গা বদলাব।" : " ছোট বা সমান, তাই কিছু করব না।"));
          if (bigger) swap(j, j + 1, "অদলবদল হলো: এখন " + a[j] + " আর " + a[j + 1] + "।");
        }
        done[n - 1 - i] = 1; snap([], 0, "এই পাসে সবচেয়ে বড় সংখ্যা <b>" + a[n - 1 - i] + "</b> তার ঠিক জায়গায় (সবুজ) পৌঁছেছে।");
      }
    } else if (kind === "selection") {
      for (var i2 = 0; i2 < n - 1; i2++) {
        var m = i2;
        for (var j2 = i2 + 1; j2 < n; j2++) {
          cmpN++; var sm = a[j2] < a[m];
          snap([m, j2], 0, "এ পর্যন্ত ছোট = " + a[m] + "। " + a[j2] + " এর সাথে তুলনা: " + (sm ? a[j2] + " আরও ছোট, নতুন ছোট এটিই।" : "বদলাবে না।"));
          if (sm) m = j2;
        }
        if (m !== i2) swap(i2, m, "সবচেয়ে ছোট " + a[i2] + "-কে " + (i2 + 1) + " নম্বর ঘরে আনা হলো।");
        done[i2] = 1; snap([], 0, a[i2] + " তার ঠিক জায়গায় (সবুজ)।");
      }
    } else {
      done[0] = 1; snap([], 0, "প্রথম সংখ্যা " + a[0] + " একা, তাই ধরে নিই সাজানো।");
      for (var i3 = 1; i3 < n; i3++) {
        var j3 = i3;
        while (j3 > 0) {
          cmpN++; var bg = a[j3 - 1] > a[j3];
          snap([j3 - 1, j3], 0, a[j3 - 1] + " ও " + a[j3] + " তুলনা: " + (bg ? "বাঁয়েরটি বড়, তাই " + a[j3] + "-কে বাঁয়ে সরাব।" : "ঠিক জায়গা পাওয়া গেছে, থামলাম।"));
          if (!bg) break; swap(j3 - 1, j3, "অদলবদল হলো।"); j3--;
        }
        for (var q = 0; q <= i3; q++) done[q] = 1; snap([], 0, "প্রথম " + (i3 + 1) + "টি সংখ্যা এখন সাজানো (সবুজ)।");
      }
    }
    for (var z = 0; z < n; z++) done[z] = 1;
    snap([], 0, "✅ সাজানো শেষ! মোট তুলনা <b>" + cmpN + "</b> বার, অদলবদল <b>" + swN + "</b> বার।");
    return steps;
  }
  function labSort(el) {
    el.innerHTML = '<div class="lb-in">' + fld("পদ্ধতি", '<select id="sK"><option value="bubble">বাবল সর্ট</option><option value="selection">সিলেকশন সর্ট</option><option value="insertion">ইনসার্শন সর্ট</option></select>') +
      fld("সংখ্যা (কমা দিয়ে, ১–৯৯, সর্বোচ্চ ১২টি)", '<input id="sV" value="5, 3, 8, 1, 9, 2" style="width:210px">') +
      '<button type="button" class="lb-btn g" id="sGo">দেখাও</button><button type="button" class="lb-btn l" id="sRn">🎲 এলোমেলো</button></div><div id="sS"></div>';
    var S = Stepper($("#sS", el));
    function bars(s) {
      var mx = Math.max.apply(null, s.a), h = '<div class="lb-bars">';
      s.a.forEach(function (v, i) { h += '<div class="lb-b' + (s.c.indexOf(i) >= 0 ? (s.sw ? " s" : " c") : s.d.indexOf(i) >= 0 ? " d" : "") + '" style="height:' + Math.max(14, v / mx * 150) + 'px"><b>' + v + "</b></div>"; });
      return h + "</div>";
    }
    function go() {
      var a = parseList($("#sV", el).value, 12);
      if (!a) return S.load([{ v: "", n: "⚠ ১ থেকে ৯৯-এর মধ্যে পূর্ণ সংখ্যা কমা দিয়ে লিখুন।" }]);
      S.load(sortSteps($("#sK", el).value, a).map(function (s) { return { v: bars(s), n: s.n }; }));
    }
    $("#sGo", el).onclick = go;
    $("#sRn", el).onclick = function () { $("#sV", el).value = rndList(8).join(", "); go(); };
    go();
    return S;
  }

  /* ---------- ল্যাব ৪: সার্চ ---------- */
  function labSearch(el) {
    el.innerHTML = '<div class="lb-in">' + fld("পদ্ধতি", '<select id="qK"><option value="lin">লিনিয়ার সার্চ</option><option value="bin">বাইনারি সার্চ</option></select>') +
      fld("সংখ্যা (কমা দিয়ে, সর্বোচ্চ ১৪টি)", '<input id="qV" value="7, 12, 19, 25, 31, 44, 58, 63" style="width:230px">') + fld("খুঁজব", '<input id="qT" value="44" inputmode="numeric" style="width:70px">') +
      '<button type="button" class="lb-btn g" id="qGo">দেখাও</button></div><div id="qS"></div>';
    var S = Stepper($("#qS", el));
    function cells(a, o) {
      var h = '<div class="lb-cells">';
      a.forEach(function (v, i) { var c = "lb-cell"; if (o.out && (i < o.lo || i > o.hi)) c += " x"; if (o.mid === i) c += o.found ? " f" : " c"; else if (o.lo === i && o.hi === i) c += " m"; h += '<div class="' + c + '">' + v + "<small>" + (o.tag && o.tag[i] ? o.tag[i] : "ঘর " + i) + "</small></div>"; });
      return h + "</div>";
    }
    function go() {
      var a = parseList($("#qV", el).value, 14), t = +($("#qT", el).value.replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); })), k = $("#qK", el).value, steps = [];
      if (!a || !isFinite(t) || !$("#qT", el).value.trim()) return S.load([{ v: "", n: "⚠ সংখ্যাগুলো ও কাঙ্ক্ষিত সংখ্যা ১–৯৯-এর মধ্যে পূর্ণ সংখ্যা হতে হবে।" }]);
      if (k === "bin") a.sort(function (x, y) { return x - y; });
      if (k === "lin") {
        steps.push({ v: cells(a, {}), n: "তালিকায় <b>" + t + "</b> খুঁজব। প্রথম ঘর থেকে এক এক করে মিলিয়ে দেখব।" });
        var f = -1;
        for (var i = 0; i < a.length; i++) {
          var ok = a[i] === t;
          steps.push({ v: cells(a, { mid: i, found: ok, lo: 0, hi: a.length }), n: "ঘর " + i + "-এর মান " + a[i] + (ok ? " = " + t + " ✅ <b>পাওয়া গেছে!</b>" : " ≠ " + t + "। পরের ঘরে যাই।") });
          if (ok) { f = i; break; }
        }
        steps.push({ v: cells(a, f >= 0 ? { mid: f, found: 1, lo: 0, hi: a.length } : {}), n: f >= 0 ? "ফল: " + t + " আছে ঘর <b>" + f + "</b>-এ। তুলনা লেগেছে " + (f + 1) + " বার।" : "ফল: " + t + " তালিকায় <b>নেই</b>। সব " + a.length + "টি ঘর দেখতে হলো।" });
      } else {
        steps.push({ v: cells(a, {}), n: "বাইনারি সার্চের জন্য তালিকা আগে সাজানো লাগে (আমরা সাজিয়ে নিয়েছি)। <b>" + t + "</b> খুঁজব: প্রতিবার মাঝের ঘর দেখে অর্ধেক বাদ দেব।" });
        var lo = 0, hi = a.length - 1, cnt = 0, hit = -1;
        while (lo <= hi) {
          var mid = Math.floor((lo + hi) / 2); cnt++;
          var tag = {}; tag[lo] = "নিম্ন"; tag[hi] = "উচ্চ"; tag[mid] = "মধ্য";
          var ok2 = a[mid] === t;
          steps.push({ v: cells(a, { lo: lo, hi: hi, mid: mid, out: 1, found: ok2, tag: tag }), n: "ঘর " + lo + " থেকে " + hi + "-এর মাঝে = ঘর " + mid + " (মান " + a[mid] + ")। " + (ok2 ? t + " = " + a[mid] + " ✅ <b>পাওয়া গেছে!</b>" : a[mid] > t ? a[mid] + " > " + t + ", তাই <b>ডানের অংশ বাদ</b>; উচ্চ = " + (mid - 1) : a[mid] + " < " + t + ", তাই <b>বামের অংশ বাদ</b>; নিম্ন = " + (mid + 1)) });
          if (ok2) { hit = mid; break; }
          if (a[mid] > t) hi = mid - 1; else lo = mid + 1;
        }
        steps.push({ v: cells(a, hit >= 0 ? { mid: hit, found: 1, lo: 0, hi: a.length } : {}), n: hit >= 0 ? "ফল: " + t + " আছে ঘর <b>" + hit + "</b>-এ। মাত্র " + cnt + " বার তুলনা লেগেছে!" : "ফল: " + t + " তালিকায় <b>নেই</b>। " + cnt + " বার তুলনা করেই বোঝা গেল।" });
      }
      S.load(steps);
    }
    $("#qGo", el).onclick = go; go();
    return S;
  }

  /* ---------- ক্যাটালগ ---------- */
  var SUBJ = [
    { id: "ict", n: "ICT", i: "💻", d: "সংখ্যা পদ্ধতি, লজিক গেট, সর্টিং, সার্চ" },
    { id: "math", n: "গণিত", i: "📐", d: "জ্যামিতি, গ্রাফ, ত্রিকোণমিতি, সেট", soon: 1 },
    { id: "sci", n: "বিজ্ঞান", i: "🔬", d: "পদার্থ, রসায়ন, জীববিজ্ঞান", soon: 1 },
    { id: "acc", n: "হিসাব ও অর্থনীতি", i: "📊", d: "ডেবিট-ক্রেডিট, চাহিদা-যোগান, সুদ, ব্রেক-ইভেন", soon: 1 }
  ];
  var LABS = [
    { id: "num", s: "ict", t: "সংখ্যা পদ্ধতি রূপান্তর", i: "🔢", d: "দশমিক ↔ বাইনারি, ধাপে ধাপে", f: labNum },
    { id: "gate", s: "ict", t: "লজিক গেট", i: "🔌", d: "AND, OR, NOT, XOR… সত্যক সারণিসহ", f: labGate },
    { id: "sort", s: "ict", t: "সর্টিং অ্যালগরিদম", i: "📊", d: "বাবল, সিলেকশন, ইনসার্শন", f: labSort },
    { id: "srch", s: "ict", t: "লিনিয়ার ও বাইনারি সার্চ", i: "🔎", d: "কোনটি কত দ্রুত, নিজে দেখুন", f: labSearch }
  ];
  var DONE_K = "ss_lab_done";
  function done() { try { return JSON.parse(localStorage.getItem(DONE_K) || "{}"); } catch (e) { return {}; } }
  function mark(id) { var d = done(); d[id] = 1; try { localStorage.setItem(DONE_K, JSON.stringify(d)); } catch (e) {} }

  /* অ্যাডমিনের আপলোড করা ল্যাব (রিসোর্সের মতোই; ধরন = "ভিজুয়াল ল্যাব") */
  var OTHER = { id: "other", n: "অন্যান্য", i: "🧩", d: "অন্যান্য বিষয়ের ল্যাব" };
  function subjOf(i) {
    var t = String(i.subject || "");
    if (/ICT|আইসিটি|কম্পিউটার|তথ্য/i.test(t)) return "ict";
    if (/গণিত|math/i.test(t)) return "math";
    if (/বিজ্ঞান|পদার্থ|রসায়ন|জীব|physics|chem|bio/i.test(t)) return "sci";
    if (/হিসাব|অর্থনীতি|ব্যবসায়|ফিনান্স|ব্যাংকিং/i.test(t)) return "acc";
    return "other";
  }
  function upl() {
    var items = [];
    try { items = (typeof res !== "undefined" && res.items) ? res.items.filter(function (i) { return i.lab; }) : []; } catch (e) {}
    try { items = items.concat((window.SS_BUILTIN || []).filter(function (i) { return i.lab; })); } catch (e) {}
    var own = 0;
    try { own = (typeof clsLockedTo === "function" && clsLockedTo()) || (typeof cf !== "undefined" && cf.n) || 0; } catch (e) {}
    return own ? items.filter(function (i) { return !i.classes || !i.classes.length || i.classes.indexOf(own) >= 0; }) : items;
  }
  function subjects() {
    var u = upl(), has = {}; u.forEach(function (i) { has[subjOf(i)] = 1; });
    var list = SUBJ.map(function (x) { return has[x.id] && x.soon ? Object.assign({}, x, { soon: 0 }) : x; });
    if (has.other) list.push(OTHER);
    return list;
  }
  function dnAll() { try { return typeof lsDoneGet === "function" ? lsDoneGet() : {}; } catch (e) { return {}; } }

  var cur = null; /* চলমান ল্যাবের স্টেপার */
  var cs = null, cl = null;
  var $crumb = $("#lbCrumb"), $grid = $("#lbGrid");
  function crumb(s, l) {
    var h = '<div class="lb-crumb text-sm"><button type="button" data-go="">🧪 সব বিষয়</button>';
    if (s) h += '<span>›</span>' + (l ? '<button type="button" data-go="' + s.id + '">' + esc(s.n) + "</button>" : "<b>" + esc(s.n) + "</b>");
    if (l) h += '<span>›</span><b>' + esc(l.t) + "</b>";
    $crumb.innerHTML = h + "</div>";
  }
  function show(sid, lid, push) {
    if (cur && cur.stop) cur.stop(); cur = null;
    cs = sid; cl = lid;
    var s = subjects().filter(function (x) { return x.id === sid; })[0], l = LABS.filter(function (x) { return x.id === lid; })[0];
    if (push !== false) { try { history.pushState({ lab: [sid || "", lid || ""] }, ""); } catch (e) {} }
    crumb(s, l);
    var dn = done();
    if (l) {
      $grid.className = "";
      $grid.innerHTML = '<div class="lb-box"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span class="lb-ic" style="width:44px;height:44px;font-size:22px">' + l.i + '</span><div><div class="lb-t">' + esc(l.t) + '</div><div class="lb-d">' + esc(l.d) + '</div></div></div><div id="lbMount"></div>' +
        '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="lb-btn l" id="lbDone">' + (dn[l.id] ? "✔ দেখা হয়েছে" : "☐ দেখা শেষ, টিক দিন") + '</button><button type="button" class="lb-btn l" data-go="' + s.id + '">← অন্য ল্যাব</button></div></div>';
      cur = l.f($("#lbMount"));
      $("#lbDone").onclick = function () { mark(l.id); this.textContent = "✔ দেখা হয়েছে"; };
    } else if (s) {
      $grid.className = "grid gap-4 sm:grid-cols-2";
      var dn2 = dnAll();
      var ent = [], n0 = 0;
      LABS.filter(function (x) { return x.s === s.id; }).forEach(function (x) { ent.push({ id: x.id, title: x.t, chapter: "", idx: n0++, h: '<button type="button" class="lb-card" data-go="' + s.id + "/" + x.id + '">' + (dn[x.id] ? '<span class="lb-tag ok">✔ দেখা হয়েছে</span>' : "") + '<span class="lb-ic">' + x.i + '</span><span><div class="lb-t">' + esc(x.t) + window.ssSort.star(x.id) + '</div><div class="lb-d">' + esc(x.d) + "</div></span></button>" }); });
      upl().filter(function (i) { return subjOf(i) === s.id; }).forEach(function (i) { ent.push({ id: i.id, title: i.title, chapter: i.chapter || "", idx: n0++, h: '<button type="button" class="lb-card" data-go="' + s.id + "/u:" + esc(i.id) + '">' + (dn2[i.id] ? '<span class="lb-tag ok">✔ দেখা হয়েছে</span>' : i.access && i.access.ok === false ? '<span class="lb-tag">🔒</span>' : "") + '<span class="lb-ic">🧪</span><span><div class="lb-t">' + esc(i.title) + window.ssSort.star(i.id) + '</div><div class="lb-d">' + esc(i.chapter || i.desc || "ইন্টারঅ্যাক্টিভ ল্যাব") + "</div></span></button>" }); });
      var dd = Object.assign({}, dn2, dn);
      ent = window.ssSort.sort(ent, window.ssSort.mode("lab", "st"), { id: function (x) { return x.id; }, subject: function () { return s.n; }, chapter: function (x) { return x.chapter; }, time: function (x) { return x.idx; }, todo: function (x) { return !dd[x.id]; }, title: function (x) { return x.title; } });
      $grid.innerHTML = window.ssSort.bar("lab", { modes: ["st", "ch", "new", "old", "fav", "todo"], def: "st" }) + ent.map(function (x) { return x.h; }).join("");
    } else {
      $grid.className = "grid gap-4 sm:grid-cols-2";
      var mySub = window.ssSort.mySubject(), myId = mySub ? subjOf({ subject: mySub }) : "";
      var sl = subjects().slice();
      if (window.ssSort.mode("labsub", "st") === "sub" && myId) sl.sort(function (a, b) { return (b.id === myId) - (a.id === myId); });
      $grid.innerHTML = window.ssSort.bar("labsub", { modes: ["st", "sub"], def: "st", subjects: SUBJ.map(function (x) { return x.n; }) }) + sl.map(function (x) {
        var n = LABS.filter(function (y) { return y.s === x.id; }).length + upl().filter(function (i) { return subjOf(i) === x.id; }).length;
        return '<button type="button" class="lb-card" ' + (x.soon ? "disabled" : 'data-go="' + x.id + '"') + ">" + (x.soon ? '<span class="lb-tag">শিগগিরই আসছে</span>' : '<span class="lb-tag ok">' + bn(n) + "টি ল্যাব</span>") + '<span class="lb-ic">' + x.i + '</span><span><div class="lb-t">' + esc(x.n) + '</div><div class="lb-d">' + esc(x.d) + "</div></span></button>";
      }).join("");
    }
  }
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]"); if (!b || b.disabled) return;
    var p = b.getAttribute("data-go").split("/");
    if (p[1] && p[1].indexOf("u:") === 0) {
      var it = upl().filter(function (i) { return i.id === p[1].slice(2); })[0];
      if (it && it.builtin && window.ssOpenBuiltin) { window.ssOpenBuiltin(it); return; }
      if (it && typeof resOpen === "function") exRequireLogin(function () { if (!exNeedVerify(function () { resOpen(it); })) resOpen(it); });
      return;
    }
    show(p[0] || null, p[1] || null);
    var top = root.getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
  });
  window.addEventListener("popstate", function (e) { var l = e.state && e.state.lab; if (l) show(l[0] || null, l[1] || null, false); else show(null, null, false); });
  try { history.replaceState({ lab: ["", ""] }, ""); } catch (e) {}
  show(null, null, false);
  window.ssSortRedraw = window.ssSortRedraw || {}; window.ssSortRedraw.lab = function () { show(cs, null, false); }; window.ssSortRedraw.labsub = window.ssSortRedraw.lab;
  window.ssLabRefresh = function () { if (!cl) show(cs, null, false); };
  window.__lab = { show: show, LABS: LABS, sortSteps: sortSteps, API: { Stepper: Stepper, fld: fld, esc: esc, bn: bn, live: live, slider: slider, select: select, numin: numin, grid: grid, clamp: inRange, r: n2, money: money, parseList: parseList } };
  /* অতিরিক্ত ল্যাব-ফাইলগুলো (lab_*.js) এই সময়ে যোগ হয়; তারপর তালিকা আবার আঁকা হয় */
  window.ssLabReady = function () { LABS.forEach(function (l) { var x = SUBJ.filter(function (y) { return y.id === l.s; })[0]; if (x) x.soon = 0; }); if (!cl) show(cs, null, false); };
})();
