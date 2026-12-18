/* ভিজুয়াল ল্যাব — বিজ্ঞান (পদার্থ, রসায়ন, জীববিজ্ঞান) */
(function () {
  "use strict";
  var L = window.__lab; if (!L) return;
  var A = L.API, live = A.live, slider = A.slider, select = A.select, grid = A.grid, r = A.r, bn = A.bn, Stepper = A.Stepper;
  var $ = function (s, e) { return (e || document).querySelector(s); };
  function add(id, t, i, d, f) { L.LABS.push({ id: id, s: "sci", t: t, i: i, d: d, f: f }); }
  var C1 = "#141f85", C2 = "#f0b000", OK = "#10b981", BAD = "#ef4444";

  /* ১. ওহমের সূত্র ও বর্তনী */
  add("s_ohm", "ওহমের সূত্র ও বর্তনী", "⚡", "ভোল্টেজ, রোধ, সিরিজ ও প্যারালাল", function (el) {
    return live(el, slider("V", "ভোল্টেজ V (ভোল্ট)", 1, 24, 1, 12) + slider("R1", "রোধ R₁ (ওহম)", 1, 100, 1, 20) + slider("R2", "রোধ R₂ (ওহম)", 1, 100, 1, 30) + select("k", "সংযোগ", [["one", "একটি রোধ"], ["ser", "সিরিজ (শ্রেণি)"], ["par", "প্যারালাল (সমান্তরাল)"]], "ser"), function (v) {
      var V = v.V, R1 = v.R1, R2 = v.R2, req, I, notes, h;
      var dots = function (path, I, n) { var dur = r(Math.max(0.6, 6 / Math.max(I, 0.05)), 2), o = ""; for (var i = 0; i < n; i++) o += '<circle r="4.5" fill="' + C2 + '"><animateMotion dur="' + dur + 's" begin="-' + r(dur * i / n, 2) + 's" repeatCount="indefinite" path="' + path + '"/></circle>'; return o; };
      var res = function (x, y, lab) { return '<path d="M ' + x + " " + y + " l 8 0 l 6 -10 l 12 20 l 12 -20 l 12 20 l 6 -10 l 8 0" + '" fill="none" stroke="#b45309" stroke-width="3"/><text x="' + (x + 32) + '" y="' + (y - 16) + '" font-size="11" font-weight="700" text-anchor="middle">' + lab + "</text>"; };
      var bat = '<line x1="40" y1="88" x2="40" y2="104" stroke="#0f172a" stroke-width="3"/><line x1="30" y1="104" x2="50" y2="104" stroke="#0f172a" stroke-width="6"/><text x="56" y="100" font-size="11" font-weight="700">' + V + "V</text>";
      var wire = function (d) { return '<path d="' + d + '" fill="none" stroke="#475569" stroke-width="2.5"/>'; };
      if (v.k === "one") {
        req = R1; I = V / req;
        h = wire("M40 88 V40 H105 M175 40 H290 V160 H40 V104") + res(105, 40, "R₁ = " + R1 + "Ω") + bat + dots("M40 100 V40 H290 V160 H40 Z", I, 4);
        notes = "V = IR থেকে I = V ÷ R = " + V + " ÷ " + R1 + " = <b>" + r(I, 3) + " A</b>।";
      } else if (v.k === "ser") {
        req = R1 + R2; I = V / req;
        h = wire("M40 88 V40 H70 M140 40 H190 M260 40 H290 V160 H40 V104") + res(70, 40, "R₁ = " + R1 + "Ω") + res(190, 40, "R₂ = " + R2 + "Ω") + bat + dots("M40 100 V40 H290 V160 H40 Z", I, 5);
        notes = "সিরিজে <b>একই বিদ্যুৎ</b> দুই রোধ দিয়ে যায়। R = R₁ + R₂ = " + R1 + " + " + R2 + " = <b>" + req + " Ω</b>। I = " + V + " ÷ " + req + " = <b>" + r(I, 3) + " A</b>। ভোল্টেজ ভাগ: V₁ = " + r(I * R1, 2) + "V, V₂ = " + r(I * R2, 2) + "V।";
      } else {
        req = R1 * R2 / (R1 + R2); I = V / req; var I1 = V / R1, I2 = V / R2;
        h = wire("M40 88 V40 H130 V50 M130 150 V160 H40 V104 M130 40 H230 V50 M230 150 V160 H130 M230 40 H290 V160 H230") + '<path d="M130 50 V80 M130 120 V150" stroke="#475569" stroke-width="2.5"/><path d="M230 50 V80 M230 120 V150" stroke="#475569" stroke-width="2.5"/>' +
          '<path d="M130 80 l0 6 l-10 6 l20 12 l-20 12 l10 6 l0 6" fill="none" stroke="#b45309" stroke-width="3"/><text x="104" y="105" font-size="11" font-weight="700" text-anchor="end">R₁=' + R1 + '</text><path d="M230 80 l0 6 l-10 6 l20 12 l-20 12 l10 6 l0 6" fill="none" stroke="#b45309" stroke-width="3"/><text x="254" y="105" font-size="11" font-weight="700">R₂=' + R2 + "</text>" + bat +
          dots("M40 100 V40 H130 V160 H40 Z", I1, 3) + dots("M130 40 H230 V160 H130 Z", I2, 3);
        notes = "প্যারালালে <b>একই ভোল্টেজ</b> দুই শাখায়, কিন্তু বিদ্যুৎ ভাগ হয়: I₁ = " + r(I1, 3) + " A, I₂ = " + r(I2, 3) + " A। 1/R = 1/R₁ + 1/R₂ ⇒ R = <b>" + r(req, 2) + " Ω</b> (সবসময় ছোট রোধটির চেয়ে কম)। মোট I = <b>" + r(I, 3) + " A</b>।";
      }
      return { v: '<svg viewBox="0 0 320 190" width="100%" style="max-width:480px;background:#fff;border:1px solid #e2e8f0;border-radius:12px">' + h + "</svg>", n: notes + " ক্ষমতা P = VI = <b>" + r(V * I, 2) + " W</b>। (সোনালি বিন্দুর গতি বিদ্যুতের মান বোঝায়)" };
    });
  });

  /* ২. প্রাসের গতি */
  add("s_proj", "প্রাসের গতি", "🏀", "কোণ ও বেগ বদলে পাল্লা, উচ্চতা ও সময় দেখুন", function (el) {
    var raf = 0;
    return live(el, slider("v", "বেগ v₀ (মি/সে)", 5, 50, 1, 25) + slider("a", "কোণ θ (ডিগ্রি)", 5, 85, 1, 45) + select("g", "কোথায়", [["9.8", "পৃথিবী (9.8)"], ["3.7", "মঙ্গল (3.7)"], ["1.6", "চাঁদ (1.6)"]], "9.8") + '<div><label>&nbsp;</label><button type="button" class="lb-btn g" id="pFire">🚀 ছুড়ুন</button></div>', function (v, o) {
      var g = +v.g, th = v.a * Math.PI / 180, T = 2 * v.v * Math.sin(th) / g, Rg = v.v * v.v * Math.sin(2 * th) / g, H = Math.pow(v.v * Math.sin(th), 2) / (2 * g);
      var Rmax = v.v * v.v / g, gr = grid(0, Rmax * 1.05, 0, Rmax * 0.55, Math.max(1, Math.round(Rmax / 5 / 5) * 5 || 1), Math.max(1, Math.round(Rmax * .55 / 5 / 5) * 5 || 1), "দূরত্ব (মি)", "উচ্চতা (মি)");
      var pts = []; for (var i = 0; i <= 60; i++) { var t = T * i / 60; pts.push(gr.X(v.v * Math.cos(th) * t) + "," + gr.Y(v.v * Math.sin(th) * t - 0.5 * g * t * t)); }
      var svg = gr.h + '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + C1 + '" stroke-width="2" stroke-dasharray="5 4"/><circle id="pBall" cx="' + gr.X(0) + '" cy="' + gr.Y(0) + '" r="7" fill="' + C2 + '" stroke="#92400e"/></svg>';
      return {
        v: svg, n: "সময় T = 2v₀ sinθ ÷ g = <b>" + r(T, 2) + " সে</b>; পাল্লা R = v₀² sin2θ ÷ g = <b>" + r(Rg, 1) + " মি</b>; সর্বোচ্চ উচ্চতা H = (v₀ sinθ)² ÷ 2g = <b>" + r(H, 1) + " মি</b>। পরীক্ষা করুন: <b>৪৫°</b>-এ পাল্লা সবচেয়ে বেশি, আর θ ও (৯০° − θ) কোণে পাল্লা সমান!",
        after: function (view) {
          var b = $("#pFire", el); if (!b) return;
          b.onclick = function () {
            cancelAnimationFrame(raf); var t0 = performance.now(), ball = $("#pBall", view), dur = Math.max(1200, Math.min(4000, T * 450));
            (function step(now) { var f = Math.min(1, (now - t0) / dur), t = T * f; ball.setAttribute("cx", gr.X(v.v * Math.cos(th) * t)); ball.setAttribute("cy", gr.Y(v.v * Math.sin(th) * t - 0.5 * g * t * t)); if (f < 1) raf = requestAnimationFrame(step); })(t0);
          };
          o.cleanup = function () { cancelAnimationFrame(raf); };
        }
      };
    });
  });

  /* ৩. মুক্তভাবে পড়ন্ত বস্তু */
  add("s_fall", "মুক্তভাবে পড়ন্ত বস্তু", "🍎", "সময়ের সাথে অবস্থান ও বেগ", function (el) {
    return live(el, slider("h", "উচ্চতা (মি)", 5, 100, 5, 45) + slider("p", "সময় (পতনের % )", 0, 100, 1, 40) + select("g", "কোথায়", [["9.8", "পৃথিবী"], ["3.7", "মঙ্গল"], ["1.6", "চাঁদ"]], "9.8"), function (v) {
      var g = +v.g, T = Math.sqrt(2 * v.h / g), t = T * v.p / 100, d = 0.5 * g * t * t, vel = g * t;
      var H = 200, y = 20 + d / v.h * H, ticks = "";
      for (var k = 0; k <= 8; k++) { var tt = T * k / 8, dd = 0.5 * g * tt * tt; ticks += '<line x1="130" y1="' + (20 + dd / v.h * H) + '" x2="150" y2="' + (20 + dd / v.h * H) + '" stroke="#94a3b8"/>'; }
      var h = '<svg viewBox="0 0 320 250" width="100%" style="max-width:400px"><line x1="140" y1="20" x2="140" y2="220" stroke="#475569" stroke-width="3"/>' + ticks + '<line x1="60" y1="220" x2="260" y2="220" stroke="#7c4a1e" stroke-width="5"/><circle cx="140" cy="' + y + '" r="11" fill="' + BAD + '"/>' +
        '<line x1="175" y1="' + y + '" x2="175" y2="' + Math.min(235, y + vel / (g * T) * 60 + 2) + '" stroke="' + OK + '" stroke-width="4"/><text x="185" y="' + (y + 4) + '" font-size="11" fill="' + OK + '" font-weight="700">v = ' + r(vel, 1) + '</text><text x="20" y="30" font-size="11" fill="#475569">উচ্চতা ' + v.h + ' মি</text></svg>';
      return { v: h, n: "t = <b>" + r(t, 2) + " সে</b> সময়ে অতিক্রান্ত দূরত্ব h = ½gt² = <b>" + r(d, 1) + " মি</b>, বেগ v = gt = <b>" + r(vel, 1) + " মি/সে</b>। মাটিতে পৌঁছাতে মোট সময় T = √(2h/g) = <b>" + r(T, 2) + " সে</b>। লক্ষ করুন: প্রতি সমান সময়ে দূরত্ব বাড়ছে (দাগগুলো নিচে ঘন)।" };
    });
  });

  /* ৪. আলোর প্রতিসরণ */
  add("s_snell", "আলোর প্রতিসরণ (স্নেলের সূত্র)", "🌈", "মাধ্যম বদলালে আলো কীভাবে বাঁকে", function (el) {
    var M = [["1.00", "বায়ু (1.00)"], ["1.33", "পানি (1.33)"], ["1.50", "কাচ (1.50)"], ["2.42", "হীরা (2.42)"]];
    return live(el, slider("a", "আপতন কোণ (ডিগ্রি)", 0, 89, 1, 40) + select("n1", "ওপরের মাধ্যম", M, "1.50") + select("n2", "নিচের মাধ্যম", M, "1.00"), function (v) {
      var n1 = +v.n1, n2 = +v.n2, th1 = v.a * Math.PI / 180, s2 = n1 * Math.sin(th1) / n2, cx = 160, cy = 120, Ln = 100;
      var h = '<svg viewBox="0 0 320 240" width="100%" style="max-width:460px"><rect x="0" y="0" width="320" height="120" fill="' + (n1 > 1 ? "#dbeafe" : "#f8fafc") + '"/><rect x="0" y="120" width="320" height="120" fill="' + (n2 > 1 ? "#dbeafe" : "#f8fafc") + '"/><line x1="0" y1="120" x2="320" y2="120" stroke="#475569" stroke-width="2"/><line x1="160" y1="10" x2="160" y2="230" stroke="#94a3b8" stroke-dasharray="5 4"/>' +
        '<line x1="' + (cx - Ln * Math.sin(th1)) + '" y1="' + (cy - Ln * Math.cos(th1)) + '" x2="' + cx + '" y2="' + cy + '" stroke="' + C2 + '" stroke-width="4"/>';
      var n;
      if (s2 > 1) { h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Ln * Math.sin(th1)) + '" y2="' + (cy - Ln * Math.cos(th1)) + '" stroke="' + BAD + '" stroke-width="4"/>'; n = "n₁ sinθ₁ = " + r(n1 * Math.sin(th1), 3) + " যা n₂ = " + n2 + "-এর চেয়ে বেশি, তাই প্রতিসরণ সম্ভব নয়। 🔁 <b>পূর্ণ অভ্যন্তরীণ প্রতিফলন</b> ঘটছে! আলো পুরোটাই ফিরে যাচ্ছে (লাল রেখা)।"; }
      else { var th2 = Math.asin(s2); h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Ln * Math.sin(th2)) + '" y2="' + (cy + Ln * Math.cos(th2)) + '" stroke="' + BAD + '" stroke-width="4"/>'; n = "n₁ sinθ₁ = n₂ sinθ₂ ⇒ sinθ₂ = " + r(n1, 2) + " × " + r(Math.sin(th1), 3) + " ÷ " + r(n2, 2) + " = " + r(s2, 3) + " ⇒ প্রতিসরণ কোণ θ₂ = <b>" + r(th2 * 180 / Math.PI, 1) + "°</b>। " + (n2 > n1 ? "ঘন মাধ্যমে আলো <b>অভিলম্বের দিকে</b> বাঁকে।" : n2 < n1 ? "হালকা মাধ্যমে আলো <b>অভিলম্ব থেকে দূরে</b> বাঁকে।" : "মাধ্যম একই, তাই আলো সোজা চলে।"); }
      if (n1 > n2) n += " সংকট কোণ = <b>" + r(Math.asin(n2 / n1) * 180 / Math.PI, 1) + "°</b> (এর বেশি হলে পূর্ণ প্রতিফলন)।";
      return { v: h + '<text x="168" y="20" font-size="11" fill="#475569">অভিলম্ব</text></svg>', n: n + " (সোনালি = আপতিত রশ্মি, লাল = প্রতিসৃত/প্রতিফলিত রশ্মি)" };
    });
  });

  /* ৫. পরমাণুর গঠন (বোর মডেল) */
  var EL = [["H", "হাইড্রোজেন", 1], ["He", "হিলিয়াম", 4], ["Li", "লিথিয়াম", 7], ["Be", "বেরিলিয়াম", 9], ["B", "বোরন", 11], ["C", "কার্বন", 12], ["N", "নাইট্রোজেন", 14], ["O", "অক্সিজেন", 16], ["F", "ফ্লোরিন", 19], ["Ne", "নিয়ন", 20], ["Na", "সোডিয়াম", 23], ["Mg", "ম্যাগনেসিয়াম", 24], ["Al", "অ্যালুমিনিয়াম", 27], ["Si", "সিলিকন", 28], ["P", "ফসফরাস", 31], ["S", "সালফার", 32], ["Cl", "ক্লোরিন", 35], ["Ar", "আর্গন", 40], ["K", "পটাশিয়াম", 39], ["Ca", "ক্যালসিয়াম", 40]];
  add("s_atom", "পরমাণুর গঠন ও ইলেকট্রন বিন্যাস", "⚛️", "প্রোটন, নিউট্রন, ইলেকট্রন ও শক্তিস্তর (Z = ১–২০)", function (el) {
    return live(el, slider("z", "পারমাণবিক সংখ্যা Z", 1, 20, 1, 11), function (v) {
      var z = v.z, e = EL[z - 1], sh = [], left = z, cap = [2, 8, 8, 2];
      for (var i = 0; i < cap.length && left > 0; i++) { var k = Math.min(cap[i], left); sh.push(k); left -= k; }
      var cx = 160, cy = 120, h = '<svg viewBox="0 0 320 240" width="100%" style="max-width:420px"><circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + BAD + '"/><text x="' + cx + '" y="' + (cy + 4) + '" font-size="11" fill="#fff" text-anchor="middle" font-weight="700">' + z + "p " + (e[2] - z) + "n</text>";
      sh.forEach(function (n, i) { var R = 38 + i * 26; h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#94a3b8"/>'; for (var j = 0; j < n; j++) { var ang = 2 * Math.PI * j / n - Math.PI / 2; h += '<circle cx="' + (cx + R * Math.cos(ang)) + '" cy="' + (cy + R * Math.sin(ang)) + '" r="5" fill="' + C1 + '"/>'; } });
      h += '<text x="10" y="22" font-size="20" font-weight="800" fill="' + C1 + '">' + e[0] + '</text><text x="10" y="38" font-size="11" fill="#475569">' + e[1] + "</text></svg>";
      var val = sh[sh.length - 1], full = (z === 2 || z === 10 || z === 18), valency = full ? 0 : (val <= 4 ? val : 8 - val), kind = full ? "নিষ্ক্রিয় গ্যাস (শেষ স্তর পূর্ণ)" : val <= (z <= 2 ? 1 : 3) ? "ধাতু (ইলেকট্রন ছাড়ার প্রবণতা)" : val >= 5 ? "অধাতু (ইলেকট্রন নেওয়ার প্রবণতা)" : "মধ্যবর্তী/অধাতু";
      return { v: h, n: "<b>" + e[1] + " (" + e[0] + ")</b>: প্রোটন = " + z + ", ইলেকট্রন = " + z + ", নিউট্রন = " + (e[2] - z) + ", ভরসংখ্যা = " + e[2] + "। ইলেকট্রন বিন্যাস: <b>" + sh.join(", ") + "</b>। বহিঃস্তরে ইলেকট্রন = " + val + ", যোজনী = <b>" + valency + "</b>। ধরন: " + kind + "।" };
    });
  });

  /* ৬. pH স্কেল */
  add("s_ph", "pH স্কেল: অ্যাসিড ও ক্ষার", "🧫", "pH বদলে রং, [H⁺] ও প্রকৃতি দেখুন", function (el) {
    var EX = [[0, "ব্যাটারির অ্যাসিড"], [1.5, "পাকস্থলীর রস"], [2.5, "লেবুর রস"], [3, "ভিনেগার"], [5, "কফি"], [6.5, "দুধ"], [7, "বিশুদ্ধ পানি"], [7.4, "রক্ত"], [8.3, "খাবার সোডা"], [10.5, "অ্যান্টাসিড/ম্যাগনেসিয়ার দুধ"], [12, "সাবান পানি"], [13, "ব্লিচ"], [14, "কস্টিক সোডা"]];
    return live(el, slider("p", "pH মান", 0, 14, 0.1, 7), function (v) {
      var p = v.p, hue = Math.round(p / 14 * 270), col = "hsl(" + hue + ",75%,55%)";
      var stops = ""; for (var i = 0; i <= 14; i++) stops += '<stop offset="' + i / 14 * 100 + '%" stop-color="hsl(' + Math.round(i / 14 * 270) + ',75%,55%)"/>';
      var near = EX.reduce(function (b, x) { return Math.abs(x[0] - p) < Math.abs(b[0] - p) ? x : b; }, EX[0]);
      var h = '<svg viewBox="0 0 320 130" width="100%" style="max-width:480px"><defs><linearGradient id="phg">' + stops + '</linearGradient></defs><rect x="20" y="40" width="280" height="30" rx="8" fill="url(#phg)"/><polygon points="' + (20 + p / 14 * 280) + ",36 " + (12 + p / 14 * 280) + ",20 " + (28 + p / 14 * 280) + ',20" fill="#0f172a"/>' +
        '<text x="20" y="92" font-size="11">০ (অ্যাসিড)</text><text x="160" y="92" font-size="11" text-anchor="middle">৭ (নিরপেক্ষ)</text><text x="300" y="92" font-size="11" text-anchor="end">১৪ (ক্ষার)</text><circle cx="160" cy="112" r="10" fill="' + col + '"/><text x="178" y="116" font-size="12">দ্রবণের আনুমানিক রং</text></svg>';
      var kind = p < 6.95 ? "অ্যাসিডীয়" : p > 7.05 ? "ক্ষারীয়" : "নিরপেক্ষ", lit = p < 6.95 ? "নীল লিটমাস <b>লাল</b> হয়" : p > 7.05 ? "লাল লিটমাস <b>নীল</b> হয়" : "লিটমাসের রং বদলায় না";
      return { v: h, n: "pH = <b>" + p + "</b> → দ্রবণ <b>" + kind + "</b>। [H⁺] = 10<sup>−" + p + "</sup> = <b>" + (Math.pow(10, -p)).toExponential(1) + "</b> মোল/লিটার। " + lit + "। কাছাকাছি উদাহরণ: <b>" + near[1] + "</b> (pH ≈ " + near[0] + ")। মনে রাখুন: pH ১ কমলে অ্যাসিডিটি <b>১০ গুণ</b> বাড়ে!" };
    });
  });

  /* ৭. মাইটোসিস কোষ বিভাজন */
  add("s_mit", "মাইটোসিস কোষ বিভাজন", "🧬", "ধাপে ধাপে: প্রোফেজ থেকে সাইটোকাইনেসিস", function (el) {
    el.innerHTML = '<div id="miS"></div>'; var S = Stepper($("#miS", el));
    var chrom = function (x, y, split, rot) { var c = "#7c3aed"; return split ? '<path d="M' + (x - 7) + " " + (y - 9) + " L" + x + " " + (y + 9) + " L" + (x + 7) + " " + (y - 9) + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + (rot || 0) + " " + x + " " + y + ')"/>' : '<path d="M' + (x - 8) + " " + (y - 10) + " L" + (x + 8) + " " + (y + 10) + " M" + (x + 8) + " " + (y - 10) + " L" + (x - 8) + " " + (y + 10) + '" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/>'; };
    var cell = function (inner, rx, extra) { return '<svg viewBox="0 0 320 220" width="100%" style="max-width:420px"><ellipse cx="160" cy="110" rx="' + (rx || 85) + '" ry="85" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>' + inner + (extra || "") + "</svg>"; };
    var ys = [70, 95, 125, 150];
    S.load([
      { v: cell('<circle cx="160" cy="110" r="42" fill="#d1fae5" stroke="#059669" stroke-dasharray="4 3"/><path d="M135 100 q10 -14 20 0 t20 0 M135 120 q10 14 20 0 t20 0" fill="none" stroke="#7c3aed" stroke-width="2"/>'), n: "<b>১. ইন্টারফেজ:</b> কোষ বিভাজনের প্রস্তুতি নেয়। DNA নিজের অনুলিপি তৈরি করে এবং কোষ বড় হয়। ক্রোমোজোম সুতার মতো ছড়ানো (ক্রোমাটিন)।" },
      { v: cell('<circle cx="160" cy="110" r="42" fill="none" stroke="#059669" stroke-dasharray="2 6"/>' + chrom(135, 90) + chrom(180, 100) + chrom(150, 130) + chrom(185, 135)), n: "<b>২. প্রোফেজ:</b> ক্রোমাটিন ঘন হয়ে স্পষ্ট ক্রোমোজোম হয়। প্রতিটি ক্রোমোজোমে দুটি ক্রোমাটিড। নিউক্লিয়াসের আবরণ ভাঙতে শুরু করে।" },
      { v: cell(ys.map(function (y) { return '<line x1="70" y1="110" x2="160" y2="' + y + '" stroke="#94a3b8"/><line x1="250" y1="110" x2="160" y2="' + y + '" stroke="#94a3b8"/>' + chrom(160, y); }).join("") + '<circle cx="70" cy="110" r="4" fill="#475569"/><circle cx="250" cy="110" r="4" fill="#475569"/>'), n: "<b>৩. মেটাফেজ:</b> সব ক্রোমোজোম কোষের <b>মাঝ বরাবর (বিষুবীয় তলে)</b> সারিবদ্ধ হয়। স্পিন্ডল তন্তু দুই মেরু থেকে ক্রোমোজোমকে ধরে রাখে।" },
      { v: cell(ys.map(function (y) { return chrom(125, y, 1) + chrom(195, y, 1, 180); }).join("") + ys.map(function (y) { return '<line x1="60" y1="110" x2="118" y2="' + y + '" stroke="#cbd5e1"/><line x1="260" y1="110" x2="202" y2="' + y + '" stroke="#cbd5e1"/>'; }).join(""), 100), n: "<b>৪. অ্যানাফেজ:</b> প্রতিটি ক্রোমোজোমের দুটি ক্রোমাটিড আলাদা হয়ে <b>বিপরীত মেরুর দিকে</b> সরে যায়। কোষ লম্বা হতে থাকে।" },
      { v: cell(ys.map(function (y) { return chrom(88, y, 1) + chrom(232, y, 1, 180); }).join("") + '<circle cx="88" cy="110" r="42" fill="none" stroke="#059669" stroke-dasharray="3 3"/><circle cx="232" cy="110" r="42" fill="none" stroke="#059669" stroke-dasharray="3 3"/><line x1="160" y1="30" x2="160" y2="60" stroke="#059669" stroke-width="3"/><line x1="160" y1="160" x2="160" y2="190" stroke="#059669" stroke-width="3"/>', 118), n: "<b>৫. টেলোফেজ:</b> দুই মেরুতে ক্রোমোজোমের দুটি দল পৌঁছায়। প্রতিটি দলকে ঘিরে নতুন নিউক্লিয়াসের আবরণ তৈরি হয়। কোষের মাঝখানে খাঁজ পড়তে শুরু করে।" },
      { v: '<svg viewBox="0 0 320 220" width="100%" style="max-width:420px"><circle cx="95" cy="110" r="62" fill="#ecfdf5" stroke="#059669" stroke-width="3"/><circle cx="225" cy="110" r="62" fill="#ecfdf5" stroke="#059669" stroke-width="3"/><circle cx="95" cy="110" r="30" fill="#d1fae5" stroke="#059669"/><circle cx="225" cy="110" r="30" fill="#d1fae5" stroke="#059669"/><path d="M78 105 q8 -10 16 0 t16 0 M78 120 q8 10 16 0 t16 0" fill="none" stroke="#7c3aed" stroke-width="2"/><path d="M208 105 q8 -10 16 0 t16 0 M208 120 q8 10 16 0 t16 0" fill="none" stroke="#7c3aed" stroke-width="2"/></svg>', n: "<b>৬. সাইটোকাইনেসিস:</b> সাইটোপ্লাজম ভাগ হয়ে যায়। ফলে <b>একটি মাতৃকোষ থেকে দুটি অভিন্ন অপত্য কোষ</b> তৈরি হয়, যাদের ক্রোমোজোম সংখ্যা মাতৃকোষের সমান (2n → 2n)।" }
    ]);
    return S;
  });

  if (window.ssLabReady) window.ssLabReady();
})();
