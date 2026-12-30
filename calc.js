/* সময় সোপান — ক্যালকুলেটর ইন্টারফেস (সাধারণ / ১০০ MS / ৯৯১) — calc-engine.js ব্যবহার করে */
(function () {
  "use strict";
  var E = window.SSCalcEngine, root = null, S = null;
  var FN = ["sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "sin(", "cos(", "tan(", "asin(", "acos(", "atan(", "√(", "∛(", "log(", "ln(", "abs(", "10^(", "e^(", "logb(", "Pol(", "Rec(", "∫(", "ddx(", "Σ(", "RanInt(", "GCD(", "LCM(", "Int(", "Intg(", "Rnd(", "Det(", "Trn(", "Unit(", "Angle(", "Not(", "Neg(", "Ran#", "PreAns", "Ans", "MatA", "MatB", "MatC", "MatD", "VctA", "VctB", "VctC", "VctD", "and", "or", "xor", "xnor", "π"];
  var ALIAS = { "asin(": "asin(", "sqrt(": "√(", "pi": "π", "*": "×", "/": "÷", "−": "-", "–": "-", "x": "X", "E": "ᴇ" };
  var KNOWN = FN.concat(["ʳ", "ᵍ", "°", "²", "³", "⁻¹", "!", "%", "ᴇ", "⌟", "ˣ√", "∠", "·", "P", "C"]).sort(function (a, b) { return b.length - a.length; });
  function tokenize(str) {
    var out = [], i = 0; str = String(str).replace(/\s+/g, "");
    while (i < str.length) {
      var hit = null, k;
      for (k = 0; k < KNOWN.length; k++) if (str.substr(i, KNOWN[k].length) === KNOWN[k] && !(KNOWN[k] === "P" || KNOWN[k] === "C") ) { hit = KNOWN[k]; break; }
      if (!hit && str.substr(i, 5) === "sqrt(") { out.push("√("); i += 5; continue; }
      if (!hit) { var ch = str[i]; if (ALIAS[ch]) { out.push(ALIAS[ch]); i++; continue; } if (/[0-9.+\-×÷^(),=]/.test(ch) || /[A-FXYMieP]/.test(ch) && ch !== "e") { out.push(ch); i++; continue; } if (ch === "e") { out.push("e"); i++; continue; } throw new E.MathErr("Syntax ERROR"); }
      out.push(hit); i += hit.length;
    }
    return out;
  }
  function H(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function err(e) { return e && e.isCalc ? e.msg : (e && e.message === "Syntax ERROR" ? "Syntax ERROR" : "Math ERROR"); }

  /* ---------- অবস্থা ---------- */
  function fresh(model) {
    return { model: model, tk: [], cur: 0, shift: false, alpha: false, res: null, resTxt: "", resAlt: "", showExact: model === "991", angle: "deg", dispMode: "norm1", dispN: 10, fmt: model === "991" ? "math" : "line", mixed: false, polar: false, cplx: false, vars: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, X: 0, Y: 0, M: 0 }, mats: {}, ans: 0, preAns: 0, hist: [], hi: -1, mode: "COMP", base: 10, justEq: false, eng: false, err: "" };
  }
  function env() { return { angle: S.angle, vars: S.vars, cplx: S.cplx, mats: S.mats, ans: S.ans, preAns: S.preAns, disp: { mode: S.dispMode, n: S.dispN } }; }

  /* ---------- মূল ইনপুট ---------- */
  var OPS = { "+": 1, "-": 1, "×": 1, "÷": 1, "^": 1, "ˣ√": 1, "P": 1, "C": 1, "∠": 1, "·": 1, "and": 1, "or": 1, "xor": 1, "xnor": 1 };
  var POST = { "²": 1, "³": 1, "⁻¹": 1, "!": 1, "%": 1, "°": 1, "ʳ": 1, "ᵍ": 1 };
  function ins(t) {
    var arr = typeof t === "string" ? [t] : t;
    if (S.justEq) { if (OPS[arr[0]] || POST[arr[0]]) { S.tk = ["Ans"]; S.cur = 1; } else { S.tk = []; S.cur = 0; } S.justEq = false; }
    S.err = ""; Array.prototype.splice.apply(S.tk, [S.cur, 0].concat(arr)); S.cur += arr.length;
  }
  function del() { S.err = ""; if (S.justEq) { S.justEq = false; S.cur = S.tk.length; } if (S.cur > 0) { S.tk.splice(S.cur - 1, 1); S.cur--; } }
  function ac() { S.tk = []; S.cur = 0; S.res = null; S.resTxt = ""; S.resAlt = ""; S.err = ""; S.justEq = false; S.hi = -1; }
  function fmtOpts() { return { disp: { mode: S.dispMode, n: S.dispN }, angle: S.angle, polar: S.polar, eng: S.eng }; }
  function showVal(v) {
    var dec, ex = null;
    if (v && v.multi) { S.resTxt = v.multi.map(function (x, i) { return (v.labels && v.labels[i] ? v.labels[i] + "=" : "") + E.fmtVal(x, fmtOpts()); }).join("  "); S.resAlt = ""; return; }
    dec = E.fmtVal(v, fmtOpts());
    if (typeof v === "number" && S.fmt === "math" && !S.eng) ex = E.exactForm(v, S.mixed);
    if (ex && S.showExact) { S.resTxt = ex; S.resAlt = dec; } else { S.resTxt = dec; S.resAlt = ex || ""; }
  }
  function baseTokens(tk) {
    var out = [], run = "", base = S.base;
    function flush() { if (run) { out.push(String(E.parseBase(run, base))); run = ""; } }
    tk.forEach(function (t) { if (/^[0-9A-F]$/.test(t) && !(base !== 16 && /[A-F]/.test(t))) run += t; else { flush(); out.push(t); } }); flush(); return out;
  }
  function equals() {
    if (!S.tk.length) return;
    try {
      if (S.mode === "BASE") {
        var bv = E.evalTokens(baseTokens(S.tk), { angle: "deg", vars: S.vars, ans: S.ans, preAns: S.preAns }); if (typeof bv !== "number") throw new E.MathErr();
        bv = bv | 0; S.preAns = S.ans; S.ans = bv; S.res = bv; S.resTxt = E.toBase(bv, S.base); S.resAlt = ""; S.baseAll = [10, 16, 2, 8].map(function (b) { return ["DEC", "HEX", "BIN", "OCT"][[10, 16, 2, 8].indexOf(b)] + ": " + E.toBase(bv, b); }).join("\n");
      } else {
        var idx = S.tk.indexOf("=");
        if (idx >= 0 && S.tk.indexOf("X") >= 0) { return solve(idx); }
        var v = E.evalTokens(S.tk, env());
        if (v && v.multi) { S.res = v; if (v.set) v.set.forEach(function (n, i) { S.vars[n] = v.multi[i]; }); }
        else { S.preAns = S.ans; S.ans = v; S.res = v; }
        showVal(v);
      }
      S.hist.push({ tk: S.tk.slice(), r: S.resTxt }); if (S.hist.length > 30) S.hist.shift(); S.hi = -1; S.justEq = true; S.err = "";
    } catch (e) { S.err = err(e); S.res = null; S.resTxt = ""; S.cur = 0; }
  }
  function solve(idx) {
    try {
      var L = E.parse(S.tk.slice(0, idx)), R = E.parse(S.tk.slice(idx + 1));
      var x = E.solveEq(L, R, S.vars.X || 0, env());
      var val = x && x.x !== undefined ? x.x : x; S.vars.X = val; S.ans = val; S.res = val; showVal(val); S.resTxt = "X=" + S.resTxt; S.justEq = true; S.err = "";
    } catch (e) { S.err = err(e) === "Math ERROR" ? "Can't Solve" : err(e); }
  }
  function calcKey() {
    if (!S.tk.length) return;
    var tk = S.tk.filter(function (t) { return true; });
    var used = ["A", "B", "C", "D", "E", "F", "X", "Y", "M"].filter(function (v) { return tk.indexOf(v) >= 0; });
    if (!used.length) { equals(); return; }
    var body = "<p class='ccp-h'>CALC — মান দিন</p>" + used.map(function (v) { return "<label class='ccf'>" + v + " = <input data-v='" + v + "' value='" + (S.vars[v] || 0) + "' inputmode='decimal'></label>"; }).join("") + "<button class='ccb' id='ccGo'>=</button><div class='ccres' id='ccOut'></div>";
    panel("CALC", body, function (p) {
      p.querySelector("#ccGo").onclick = function () {
        try {
          p.querySelectorAll("input[data-v]").forEach(function (i) { var t = tokenize(i.value || "0"); S.vars[i.dataset.v] = E.evalTokens(t, env()); });
          var v = E.evalTokens(S.tk, env()); p.querySelector("#ccOut").textContent = E.fmtVal(v, fmtOpts()); S.ans = v;
        } catch (e) { p.querySelector("#ccOut").textContent = err(e); }
      };
    });
  }
  function setBox(h, id) { var d = root.querySelector(id); if (d) d.innerHTML = h; }

  /* ---------- কী সংজ্ঞা ---------- */
  // [লেবেল, মূল, shift-লেবেল, shift, alpha-লেবেল, alpha, ধরন]
  function K(l, a, sl, sa, al, aa, cls) { return { l: l, a: a, sl: sl, sa: sa, al: al, aa: aa, c: cls || "" }; }
  var SCI_TOP = [
    [K("SHIFT", "@shift", "", "", "", "", "k-shift"), K("ALPHA", "@alpha", "", "", "", "", "k-alpha"), K("◀", "@left", "", "", "", "", "k-nav"), K("▶", "@right", "", "", "", "", "k-nav"), K("▲", "@up", "", "", "", "", "k-nav"), K("▼", "@down", "", "", "", "", "k-nav")],
    [K("x²", "²", "x³", "³"), K("x⁻¹", "⁻¹", "x!", "!"), K("^", "^", "ˣ√", "ˣ√"), K("√", "√(", "∛", "∛("), K("log", "log(", "10ˣ", "10^("), K("ln", "ln(", "eˣ", "e^(")],
    [K("(−)", "-", "i", "i", "A", "A"), K("nCr", "C", "nPr", "P"), K("Pol", "Pol(", "Rec", "Rec("), K("Abs", "abs(", "Int", "Int("), K("(", "(", "∫", "∫(", "Y", "Y"), K(")", ")", "Σ", "Σ(", "X", "X")],
    [K("sin", "sin(", "sin⁻¹", "asin(", "D", "D"), K("cos", "cos(", "cos⁻¹", "acos(", "E", "E"), K("tan", "tan(", "tan⁻¹", "atan(", "F", "F"), K("a b/c", "⌟", "GCD", "GCD(", "B", "B"), K("logₐb", "logb(", "LCM", "LCM(", "C", "C"), K(",", ",", "d/dx", "ddx(")],
    [K("RCL", "@rcl", "STO", "@sto"), K("S⇔D", "@sd", "ENG", "@eng"), K("CONST", "@const", "CONV", "@conv"), K("M+", "@mplus", "M−", "@mminus", "M", "M"), K("CALC", "@calc", "SOLVE", "="), K("X", "X", "=", "=")]
  ];
  var SCI_NUM = [
    [K("7", "7"), K("8", "8"), K("9", "9"), K("DEL", "@del", "INS", "", "", "", "k-del"), K("AC", "@ac", "OFF", "@off", "", "", "k-del")],
    [K("4", "4"), K("5", "5"), K("6", "6"), K("×", "×", "nPr", "P"), K("÷", "÷", "nCr", "C")],
    [K("1", "1"), K("2", "2"), K("3", "3"), K("+", "+", "Pol", "Pol("), K("−", "-", "Rec", "Rec(")],
    [K("0", "0", "Ran#", "Ran#"), K(".", ".", "RanInt", "RanInt("), K("×10ˣ", "ᴇ", "π", "π", "e", "e"), K("Ans", "Ans", "PreAns", "PreAns"), K("=", "@eq", "%", "%", "", "", "k-eq")]
  ];
  var SIMPLE = [
    [K("MC", "@mc", "", "", "", "", "k-fn"), K("MR", "@mr", "", "", "", "", "k-fn"), K("M−", "@mminus", "", "", "", "", "k-fn"), K("M+", "@mplus", "", "", "", "", "k-fn"), K("AC", "@ac", "", "", "", "", "k-del")],
    [K("7", "7"), K("8", "8"), K("9", "9"), K("÷", "÷"), K("√", "√(", "", "", "", "", "k-fn")],
    [K("4", "4"), K("5", "5"), K("6", "6"), K("×", "×"), K("%", "%", "", "", "", "", "k-fn")],
    [K("1", "1"), K("2", "2"), K("3", "3"), K("−", "-"), K("DEL", "@del", "", "", "", "", "k-del")],
    [K("0", "0"), K(".", "."), K("±", "@neg"), K("+", "+"), K("=", "@eq", "", "", "", "", "k-eq")]
  ];

  /* ---------- রেন্ডার ---------- */
  var CSS = ".cc-ov{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:var(--cc-body);color:#fff;font-family:system-ui,'Noto Sans Bengali',sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation;--cc-body:#2a2d34;--cc-key:#4a4f5a;--cc-num:#e8eaee;--cc-lcd:#c9d3b4;--cc-acc:#f2c14e}" +
    ".cc-ov.m100{--cc-body:#1f3a5f;--cc-key:#3b4a63;--cc-lcd:#cfd9bd}.cc-ov.m991{--cc-body:#26282e}.cc-ov.msimple{--cc-body:#33363d;--cc-lcd:#d6dfc4}" +
    ".cc-top{display:flex;align-items:center;gap:6px;padding:8px 10px;font-size:12px}.cc-top b{flex:1;font-size:13px;letter-spacing:.5px}.cc-top button{background:var(--cc-key);color:#fff;border:0;border-radius:8px;padding:6px 10px;font-size:12px}.cc-top .off{background:#b3261e}" +
    ".cc-lcd{margin:0 10px;background:var(--cc-lcd);color:#1d2210;border-radius:8px;padding:6px 10px;min-height:118px;box-shadow:inset 0 2px 6px #0006;font-family:'Courier New',monospace;position:relative;display:flex;flex-direction:column;overflow:hidden}" +
    ".cc-st{font-size:10px;display:flex;gap:8px;opacity:.85;min-height:14px;flex-wrap:wrap}.cc-st i{font-style:normal;font-weight:700}.cc-ex{flex:1;font-size:18px;word-break:break-all;overflow-y:auto;padding-top:2px}.cc-ex .cu{display:inline-block;width:2px;height:1.05em;background:#1d2210;vertical-align:text-bottom;animation:ccb 1s steps(2) infinite}@keyframes ccb{50%{opacity:0}}" +
    ".cc-rs{text-align:right;font-size:26px;font-weight:700;min-height:32px;word-break:break-all;white-space:pre-line}.cc-rs small{display:block;font-size:11px;font-weight:400;opacity:.7}.cc-er{color:#8a1010}" +
    ".cc-pad{padding:8px 10px 10px;display:flex;flex-direction:column;gap:6px;flex:1;overflow-y:auto}.cc-r{display:grid;gap:5px}.cc-r.c6{grid-template-columns:repeat(6,1fr)}.cc-r.c5{grid-template-columns:repeat(5,1fr)}" +
    ".cc-k{position:relative;border:0;border-radius:8px;background:var(--cc-key);color:#fff;font-size:12px;padding:15px 0 5px;min-height:36px;font-weight:600;box-shadow:0 2px 0 #0007}.cc-k:active{transform:translateY(2px);box-shadow:none}.cc-k .s{position:absolute;top:2px;left:4px;font-size:8.5px;color:var(--cc-acc);font-weight:700}.cc-k .a{position:absolute;top:2px;right:4px;font-size:8.5px;color:#ff7a7a;font-weight:700}" +
    ".cc-num .cc-k{background:var(--cc-num);color:#14171c;font-size:17px;padding:17px 0 9px;min-height:50px}.cc-num .k-del{background:#d9732b;color:#fff}.cc-num .k-eq{background:#2f7be5;color:#fff}.cc-num .cc-k.k-op{background:#c7ccd6}" +
    ".cc-k.k-shift{background:#d6a21e;color:#14171c}.cc-k.k-alpha{background:#c4453b}.cc-k.k-nav{background:#3a3f4a}.cc-k.on{outline:2px solid #fff}" +
    ".cc-simple .cc-k{font-size:20px;padding:18px 0 14px;min-height:56px;background:var(--cc-num);color:#14171c}.cc-simple .k-fn{background:#6b7280;color:#fff;font-size:16px}.cc-simple .k-del{background:#d9732b;color:#fff}.cc-simple .k-eq{background:#2f7be5;color:#fff}" +
    ".cc-pn{position:absolute;inset:0;background:#f4f5f7;color:#14171c;z-index:5;display:flex;flex-direction:column}.cc-pn header{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--cc-body);color:#fff}.cc-pn header b{flex:1}.cc-pn header button{background:var(--cc-key);color:#fff;border:0;border-radius:8px;padding:6px 12px}.cc-pb{padding:12px;overflow-y:auto;flex:1;-webkit-user-select:text;user-select:text}" +
    ".ccb{background:#2f7be5;color:#fff;border:0;border-radius:8px;padding:10px 16px;font-size:15px;margin:6px 6px 6px 0}.ccb.g{background:#e3e6ec;color:#14171c}.ccl{display:block;width:100%;text-align:left;background:#fff;border:1px solid #d5d9e0;border-radius:10px;padding:11px 12px;margin:0 0 7px;font-size:14px;color:#14171c}.ccl small{color:#667;display:block}" +
    ".ccf{display:block;margin:6px 0;font-size:14px}.ccf input,.ccf textarea,.ccf select{width:100%;box-sizing:border-box;border:1px solid #c5cad3;border-radius:8px;padding:8px;font-size:15px;margin-top:3px;background:#fff;color:#14171c;font-family:inherit}.ccres{background:#fff;border:1px solid #d5d9e0;border-radius:10px;padding:10px;margin-top:8px;white-space:pre-wrap;font-family:'Courier New',monospace;font-size:14px;min-height:20px}.ccp-h{font-weight:700;margin:2px 0 6px}.cc-strip{display:flex;gap:5px;flex-wrap:wrap}.cc-strip button{background:#5b6475;color:#fff;border:0;border-radius:7px;padding:7px 9px;font-size:13px}.cc-strip button.on{background:#d6a21e;color:#14171c}";

  function keyHtml(k, i, j, grp) {
    return "<button class='cc-k " + k.c + "' data-g='" + grp + "' data-i='" + i + "' data-j='" + j + "'>" + (k.sl ? "<span class='s'>" + H(k.sl) + "</span>" : "") + (k.al ? "<span class='a'>" + H(k.al) + "</span>" : "") + H(k.l) + "</button>";
  }
  function rows(arr, grp, cols) { return arr.map(function (r, i) { return "<div class='cc-r " + cols + "'>" + r.map(function (k, j) { return keyHtml(k, i, j, grp); }).join("") + "</div>"; }).join(""); }
  var GR = { top: SCI_TOP, num: SCI_NUM, simple: SIMPLE };
  function build(model) {
    var title = model === "simple" ? "সাধারণ ক্যালকুলেটর" : model === "100" ? "সায়েন্টিফিক ১০০ MS" : "সায়েন্টিফিক 991";
    var el = document.createElement("div"); el.className = "cc-ov " + (model === "simple" ? "msimple" : "m" + model); el.id = "ssCalc";
    var pad = model === "simple" ? "<div class='cc-pad cc-simple'>" + rows(SIMPLE, "simple", "c5") + "</div>" :
      "<div class='cc-pad'><div id='ccx'></div>" + rows(SCI_TOP, "top", "c6") + "<div class='cc-num'>" + rows(SCI_NUM, "num", "c5") + "</div></div>";
    el.innerHTML = "<div class='cc-top'><b>🧮 " + title + "</b>" + (model === "simple" ? "" : "<button data-t='mode'>MODE</button><button data-t='setup'>SETUP</button><button data-t='more'>⋯</button>") + "<button class='off' data-t='off'>OFF ⏻</button></div>" +
      "<div class='cc-lcd'><div class='cc-st' id='ccSt'></div><div class='cc-ex' id='ccEx'></div><div class='cc-rs' id='ccRs'></div></div>" + pad;
    return el;
  }
  function pretty(t) { return t === "ᴇ" ? "ᴇ" : t === "10^(" ? "10^(" : t === "-" ? "−" : t; }
  function refresh() {
    var ex = "";
    for (var i = 0; i <= S.tk.length; i++) { if (i === S.cur) ex += "<span class='cu'></span>"; if (i < S.tk.length) ex += H(pretty(S.tk[i])); }
    root.querySelector("#ccEx").innerHTML = ex;
    var rs = root.querySelector("#ccRs");
    rs.innerHTML = S.err ? "<span class='cc-er'>" + H(S.err) + "</span>" : H(S.resTxt) + (S.baseAll ? "<small>" + H(S.baseAll) + "</small>" : (S.resAlt ? "<small>" + H(S.resAlt) + "</small>" : ""));
    var st = root.querySelector("#ccSt");
    if (st) st.innerHTML = (S.shift ? "<i>S</i>" : "") + (S.alpha ? "<i>A</i>" : "") + (S.model === "simple" ? "" : "<i>" + ({ deg: "D", rad: "R", gra: "G" })[S.angle] + "</i><span>" + S.mode + (S.mode === "BASE" ? " " + ({ 10: "DEC", 16: "HEX", 2: "BIN", 8: "OCT" })[S.base] : "") + "</span>" + (S.dispMode === "fix" ? "<span>Fix" + S.dispN + "</span>" : S.dispMode === "sci" ? "<span>Sci" + S.dispN + "</span>" : "") + (S.eng ? "<span>ENG</span>" : "") + (S.mem ? "" : ""));
    root.querySelectorAll(".k-shift").forEach(function (b) { b.classList.toggle("on", S.shift); });
    root.querySelectorAll(".k-alpha").forEach(function (b) { b.classList.toggle("on", S.alpha); });
    var ex2 = root.querySelector("#ccEx"); ex2.scrollTop = ex2.scrollHeight;
    var strip = root.querySelector("#ccx"); if (strip) strip.innerHTML = extras();
  }
  function extras() {
    if (S.mode === "BASE") {
      var b = [[10, "DEC"], [16, "HEX"], [2, "BIN"], [8, "OCT"]].map(function (x) { return "<button data-b='" + x[0] + "' class='" + (S.base === x[0] ? "on" : "") + "'>" + x[1] + "</button>"; }).join("");
      var l = (S.base === 16 ? ["A", "B", "C", "D", "E", "F"] : []).concat(["and", "or", "xor", "xnor", "Not(", "Neg("]).map(function (x) { return "<button data-x='" + x + "'>" + x + "</button>"; }).join("");
      return "<div class='cc-strip' style='margin-bottom:5px'>" + b + l + "</div>";
    }
    if (S.mode === "MATRIX" || S.mode === "VECTOR") {
      var names = S.mode === "MATRIX" ? ["MatA", "MatB", "MatC", "MatD", "Det(", "Trn("] : ["VctA", "VctB", "VctC", "VctD", "·", "Unit(", "Angle("];
      return "<div class='cc-strip' style='margin-bottom:5px'>" + names.map(function (x) { return "<button data-x='" + x + "'>" + x + "</button>"; }).join("") + "<button data-def='1' style='background:#2f7be5'>✎ সংজ্ঞা</button></div>";
    }
    if (S.mode === "CMPLX") return "<div class='cc-strip' style='margin-bottom:5px'><button data-x='i'>i</button><button data-x='∠'>∠</button><button data-x='abs('>Abs</button></div>";
    return "";
  }

  /* ---------- কী প্রেস ---------- */
  function press(k, g) {
    var act = k.a, wasShift = S.shift, wasAlpha = S.alpha;
    if (g !== "simple") {
      if (S.shift && k.sa !== undefined && k.sa !== "") { act = k.sa; }
      else if (S.alpha && k.aa) { act = k.aa; }
      if (act !== "@shift" && act !== "@alpha") { S.shift = false; S.alpha = false; }
    }
    if (act === "@shift") { S.shift = !S.shift; S.alpha = false; return; }
    if (act === "@alpha") { S.alpha = !S.alpha; S.shift = false; return; }
    if (act[0] === "@") return special(act);
    if (/^[A-FXYM]$/.test(act) && (wasAlpha || g !== "top")) { ins(act); return; }
    if (S.mode === "BASE" && /^[0-9]$/.test(act) && S.base === 2 && act > 1) return;
    if (S.mode === "BASE" && /^[0-9]$/.test(act) && S.base === 8 && act > 7) return;
    if (act === "ᴇ" || act === "C" || act === "P" || OPS[act] || POST[act] || FN.indexOf(act) >= 0 || /^[0-9.()^,=+\-×÷XiYeπ]$/.test(act) || act === "⌟") ins(act);
    else ins(act);
  }
  function special(a) {
    switch (a) {
      case "@left": S.justEq = false; if (S.cur > 0) S.cur--; break;
      case "@right": S.justEq = false; if (S.cur < S.tk.length) S.cur++; break;
      case "@up": if (S.hist.length) { S.hi = S.hi < 0 ? S.hist.length - 1 : Math.max(0, S.hi - 1); S.tk = S.hist[S.hi].tk.slice(); S.cur = S.tk.length; S.justEq = false; S.res = null; S.resTxt = ""; S.err = ""; } break;
      case "@down": if (S.hi >= 0) { S.hi = Math.min(S.hist.length - 1, S.hi + 1); S.tk = S.hist[S.hi].tk.slice(); S.cur = S.tk.length; S.justEq = false; } break;
      case "@del": del(); break;
      case "@ac": ac(); break;
      case "@off": closeCalc(); break;
      case "@eq": equals(); break;
      case "@neg": if (S.tk.length) { S.tk = ["-", "("].concat(S.tk, [")"]); S.cur = S.tk.length; S.justEq = false; } else ins("-"); break;
      case "@sd": if (S.res !== null && typeof S.res === "number") { S.showExact = !S.showExact; showVal(S.res); } break;
      case "@eng": S.eng = !S.eng; if (S.res !== null && typeof S.res === "number") showVal(S.res); break;
      case "@mplus": try { var v1 = S.res !== null ? S.res : (S.tk.length ? E.evalTokens(S.tk, env()) : 0); S.vars.M = (+S.vars.M || 0) + (typeof v1 === "number" ? v1 : 0); S.err = ""; if (S.res === null && S.tk.length) { S.res = v1; showVal(v1); } } catch (e) { S.err = err(e); } break;
      case "@mminus": try { var v2 = S.res !== null ? S.res : (S.tk.length ? E.evalTokens(S.tk, env()) : 0); S.vars.M = (+S.vars.M || 0) - (typeof v2 === "number" ? v2 : 0); S.err = ""; if (S.res === null && S.tk.length) { S.res = v2; showVal(v2); } } catch (e) { S.err = err(e); } break;
      case "@mc": S.vars.M = 0; break;
      case "@mr": ins("M"); break;
      case "@rcl": varPick("RCL"); break;
      case "@sto": varPick("STO"); break;
      case "@const": constList(); break;
      case "@conv": convList(); break;
      case "@calc": calcKey(); break;
    }
  }

  /* ---------- প্যানেল ---------- */
  function panel(title, bodyHtml, mount) {
    var old = root.querySelector(".cc-pn"); if (old) old.remove();
    var p = document.createElement("div"); p.className = "cc-pn";
    p.innerHTML = "<header><b>" + H(title) + "</b><button data-close>✕ বন্ধ</button></header><div class='cc-pb'>" + bodyHtml + "</div>";
    root.appendChild(p); p.querySelector("[data-close]").onclick = function () { p.remove(); refresh(); };
    if (mount) mount(p); return p;
  }
  function closeP() { var p = root.querySelector(".cc-pn"); if (p) p.remove(); refresh(); }
  function listPanel(title, items, pick) {
    panel(title, items.map(function (it, i) { return "<button class='ccl' data-i='" + i + "'>" + H(it[0]) + (it[1] ? "<small>" + H(it[1]) + "</small>" : "") + "</button>"; }).join(""), function (p) {
      p.querySelectorAll(".ccl").forEach(function (b) { b.onclick = function () { var r = pick(+b.dataset.i); if (r !== false) closeP(); }; });
    });
  }
  function varPick(kind) {
    var vs = ["A", "B", "C", "D", "E", "F", "X", "Y", "M"];
    panel(kind === "STO" ? "STO — Ans কোন ভেরিয়েবলে রাখবেন?" : "RCL — ভেরিয়েবল", vs.map(function (v) { return "<button class='ccb g' data-v='" + v + "'>" + v + " = " + H(typeof S.vars[v] === "number" ? E.fmtVal(S.vars[v], fmtOpts()) : "?") + "</button>"; }).join(""), function (p) {
      p.querySelectorAll("[data-v]").forEach(function (b) { b.onclick = function () { if (kind === "STO") { var val = S.res !== null && typeof S.res === "number" ? S.res : S.ans; S.vars[b.dataset.v] = val; } else ins(b.dataset.v); closeP(); }; });
    });
  }
  function constList() { listPanel("CONST — বৈজ্ঞানিক ধ্রুবক", E.CONSTS.map(function (c) { return [c[0] + " — " + c[1], String(c[2])]; }), function (i) { ins(String(E.CONSTS[i][2]).replace("e", "ᴇ")); }); }
  function convList() { listPanel("CONV — একক রূপান্তর (বর্তমান মান/Ans-এর উপর)", E.CONVS.map(function (c) { return [c[0], ""]; }), function (i) { try { var v = S.tk.length ? E.evalTokens(S.tk, env()) : S.ans; if (typeof v !== "number") throw 1; var r = E.CONVS[i][1](v); S.preAns = S.ans; S.ans = r; S.res = r; showVal(r); S.justEq = true; S.err = ""; } catch (e) { S.err = "Math ERROR"; } }); }
  function moreList() {
    var items = [["Rnd(", "রাউন্ড (Rnd)"], ["Intg(", "পূর্ণসংখ্যা অংশ (Intg)"], ["°", "ডিগ্রি চিহ্ন"], ["ʳ", "রেডিয়ান চিহ্ন"], ["ᵍ", "গ্রেড চিহ্ন"], ["%", "শতাংশ"], ["Σ(", "সমষ্টি Σ(f, x, শুরু, শেষ)"], ["∫(", "সমাকলন ∫(f, a, b)"], ["ddx(", "অন্তরকলন d/dx(f, x)"], ["RanInt(", "র‍্যান্ডম পূর্ণসংখ্যা RanInt(a,b)"], ["Ran#", "র‍্যান্ডম ০–১"], ["Pol(", "Pol( x, y )"], ["Rec(", "Rec( r, θ )"], ["PreAns", "PreAns"], ["=", "= চিহ্ন (SOLVE-এর জন্য)"]];
    listPanel("আরও ফাংশন/চিহ্ন", items, function (i) { ins(items[i][0]); });
  }
  function modeList() {
    var m = S.model === "100" ? ["COMP", "CMPLX", "STAT", "BASE", "EQN"] : ["COMP", "CMPLX", "STAT", "BASE", "EQN", "MATRIX", "TABLE", "VECTOR", "DIST", "RATIO", "INEQ"];
    var nm = { BASE: "BASE-N" };
    listPanel("MODE — মোড বেছে নিন", m.map(function (x) { return [(nm[x] || x), S.mode === x ? "✔ চালু" : ""]; }), function (i) {
      var x = m[i]; S.cplx = x === "CMPLX"; S.err = "";
      if (x === "COMP" || x === "CMPLX" || x === "BASE" || x === "MATRIX" || x === "VECTOR") { S.mode = x; if (x === "BASE") { S.base = 10; } ac(); S.baseAll = ""; return; }
      S.mode = "COMP"; S.cplx = false; S.baseAll = ""; var go = { STAT: pStat, EQN: pEqn, TABLE: pTable, DIST: pDist, RATIO: pRatio, INEQ: pIneq }[x]; setTimeout(function () { go(); }, 0); return false;
    });
  }
  function setupPanel() {
    var o = function (v, cur, t) { return "<option value='" + v + "'" + (v === cur ? " selected" : "") + ">" + t + "</option>"; };
    var body = "<label class='ccf'>কোণের একক<select id='su_a'>" + o("deg", S.angle, "ডিগ্রি (Deg)") + o("rad", S.angle, "রেডিয়ান (Rad)") + o("gra", S.angle, "গ্রেড (Gra)") + "</select></label>" +
      "<label class='ccf'>ডিসপ্লে<select id='su_d'>" + o("norm1", S.dispMode, "Norm 1") + o("norm2", S.dispMode, "Norm 2") + o("fix", S.dispMode, "Fix") + o("sci", S.dispMode, "Sci") + "</select></label>" +
      "<label class='ccf'>Fix/Sci সংখ্যা (০–৯)<input id='su_n' type='number' min='0' max='9' value='" + (S.dispMode === "fix" || S.dispMode === "sci" ? S.dispN : 3) + "'></label>" +
      "<label class='ccf'>ভগ্নাংশ/সঠিক মান ফরম্যাট<select id='su_f'>" + o("math", S.fmt, "Math (সঠিক মান: ভগ্নাংশ, √, π)") + o("line", S.fmt, "Line (শুধু দশমিক)") + "</select></label>" +
      "<label class='ccf'>ভগ্নাংশের ধরন<select id='su_m'>" + o("0", S.mixed ? "1" : "0", "অপ্রকৃত (d/c)") + o("1", S.mixed ? "1" : "0", "মিশ্র (a b/c)") + "</select></label>" +
      "<label class='ccf'>জটিল সংখ্যার ফল<select id='su_p'>" + o("0", S.polar ? "1" : "0", "a+bi") + o("1", S.polar ? "1" : "0", "r∠θ") + "</select></label><button class='ccb' id='su_ok'>ঠিক আছে</button>";
    panel("SETUP", body, function (p) {
      p.querySelector("#su_ok").onclick = function () {
        S.angle = p.querySelector("#su_a").value; S.dispMode = p.querySelector("#su_d").value; var n = parseInt(p.querySelector("#su_n").value, 10); S.dispN = S.dispMode === "fix" || S.dispMode === "sci" ? (isNaN(n) ? 3 : Math.max(0, Math.min(9, n))) : 10;
        S.fmt = p.querySelector("#su_f").value; S.mixed = p.querySelector("#su_m").value === "1"; S.polar = p.querySelector("#su_p").value === "1"; if (S.fmt === "math") S.showExact = true;
        if (S.res !== null && typeof S.res !== "undefined") try { showVal(S.res); } catch (e) {} closeP();
      };
    });
  }

  /* ---------- মোড-প্যানেল ---------- */
  function nums(s) { return String(s).split(/[\s,;]+/).filter(Boolean).map(function (x) { return E.evalTokens(tokenize(x), env()); }); }
  function f(x) { return E.fmtVal(x, fmtOpts()); }
  function run(p, fn) { var out = p.querySelector(".ccres"); try { out.textContent = fn(); } catch (e) { out.textContent = err(e); } }
  function pStat() {
    var types = [["none", "১-চলক (1-VAR)"], ["lin", "A+BX (রৈখিক)"], ["quad", "A+BX+CX²"], ["ln", "A+B·ln X"], ["exp", "A·e^(BX)"], ["ab", "A·B^X"], ["pow", "A·X^B"], ["inv", "A+B/X"]];
    panel("STAT", "<label class='ccf'>ধরন<select id='st_t'>" + types.map(function (t) { return "<option value='" + t[0] + "'>" + t[1] + "</option>"; }).join("") + "</select></label><label class='ccf'>X মান (স্পেস/কমা দিয়ে)<textarea id='st_x' rows='2'></textarea></label><label class='ccf'>ফ্রিকোয়েন্সি (ঐচ্ছিক)<textarea id='st_f' rows='1'></textarea></label><label class='ccf' id='st_yw' style='display:none'>Y মান<textarea id='st_y' rows='2'></textarea></label><label class='ccf' id='st_pw' style='display:none'>পূর্বাভাস: x = <input id='st_p' inputmode='decimal'></label><button class='ccb' id='st_go'>হিসাব</button><div class='ccres'></div>", function (p) {
      var sel = p.querySelector("#st_t"); sel.onchange = function () { var two = sel.value !== "none"; p.querySelector("#st_yw").style.display = two ? "block" : "none"; p.querySelector("#st_pw").style.display = two ? "block" : "none"; };
      p.querySelector("#st_go").onclick = function () {
        run(p, function () {
          var xs = nums(p.querySelector("#st_x").value), fs = p.querySelector("#st_f").value.trim() ? nums(p.querySelector("#st_f").value) : null; if (!xs.length) throw new E.MathErr();
          if (fs && fs.length !== xs.length) throw new E.MathErr("Dimension ERROR");
          if (sel.value === "none") { var r = E.stat1(xs, fs); return "n = " + f(r.n) + "\nx̄ = " + f(r.mean) + "\nΣx = " + f(r.sx) + "\nΣx² = " + f(r.sx2) + "\nσx = " + f(r.sigma) + "\nsx = " + (r.s === null ? "—" : f(r.s)) + "\nমিন = " + f(r.min) + "\nQ1 = " + f(r.q1) + "\nমধ্যমা = " + f(r.med) + "\nQ3 = " + f(r.q3) + "\nম্যাক্স = " + f(r.max); }
          var ys = nums(p.querySelector("#st_y").value); if (ys.length !== xs.length) throw new E.MathErr("Dimension ERROR");
          var g = E.regress(sel.value, xs, ys, fs), t = "A = " + f(g.A) + "\nB = " + f(g.B) + (g.C !== undefined ? "\nC = " + f(g.C) : "") + (g.r !== null && g.r !== undefined ? "\nr = " + f(g.r) : "");
          var pv = p.querySelector("#st_p").value.trim(); if (pv) { var xv = E.evalTokens(tokenize(pv), env()); t += "\nŷ(" + f(xv) + ") = " + f(g.predict(xv)); } return t;
        });
      };
    });
  }
  function pEqn() {
    var types = [["s2", "সহ-সমীকরণ ২ চলক"], ["s3", "সহ-সমীকরণ ৩ চলক"], ["p2", "দ্বিঘাত aX²+bX+c=0"], ["p3", "ত্রিঘাত"], ["p4", "চতুর্ঘাত"]];
    panel("EQN", "<label class='ccf'>ধরন<select id='eq_t'>" + types.map(function (t) { return "<option value='" + t[0] + "'>" + t[1] + "</option>"; }).join("") + "</select></label><div id='eq_in'></div><button class='ccb' id='eq_go'>সমাধান</button><div class='ccres'></div>", function (p) {
      var sel = p.querySelector("#eq_t"), box = p.querySelector("#eq_in");
      function draw() { var t = sel.value, h = ""; if (t[0] === "s") { var n = +t[1]; for (var i = 0; i < n; i++) { h += "<label class='ccf'>সমীকরণ " + (i + 1) + ": " + ["a", "b", "c", "d"].slice(0, n + 1).join(", ") + " (স্পেস দিয়ে)<input class='ci' placeholder='" + (n === 2 ? "1 1 5" : "1 1 1 6") + "'></label>"; } } else { var d = +t[1]; h = "<label class='ccf'>সহগ (সর্বোচ্চ ঘাত থেকে, স্পেস দিয়ে, " + (d + 1) + "টি)<input class='ci' placeholder='" + (d === 2 ? "1 -3 2" : "1 0 0 -1") + "'></label>"; } box.innerHTML = h; }
      sel.onchange = draw; draw();
      p.querySelector("#eq_go").onclick = function () {
        run(p, function () {
          var t = sel.value, ins_ = [].map.call(p.querySelectorAll(".ci"), function (i) { return nums(i.value); });
          if (t[0] === "s") { var n = +t[1], A = [], B = []; ins_.forEach(function (r) { if (r.length !== n + 1) throw new E.MathErr("Dimension ERROR"); A.push(r.slice(0, n)); B.push(r[n]); }); var sol = E.solveLin(A, B); return ["X", "Y", "Z"].slice(0, n).map(function (nm, i) { return nm + " = " + f(sol[i]); }).join("\n"); }
          var co = ins_[0]; if (co.length !== +t[1] + 1) throw new E.MathErr("Dimension ERROR"); var r = E.polyEqn(co); return (r.disc !== undefined ? "Δ = " + f(r.disc) + "\n" : "") + r.roots.map(function (z, i) { return "X" + (i + 1) + " = " + f(z); }).join("\n");
        });
      };
    });
  }
  function pTable() {
    panel("TABLE", "<label class='ccf'>f(X) = <input id='tb_f' placeholder='X^2+1'></label><label class='ccf'>শুরু<input id='tb_a' value='1' inputmode='decimal'></label><label class='ccf'>শেষ<input id='tb_b' value='5' inputmode='decimal'></label><label class='ccf'>ধাপ<input id='tb_s' value='1' inputmode='decimal'></label><button class='ccb' id='tb_go'>টেবিল</button><div class='ccres'></div>", function (p) {
      p.querySelector("#tb_go").onclick = function () {
        run(p, function () {
          var tr = E.parse(tokenize(p.querySelector("#tb_f").value)), a = nums(p.querySelector("#tb_a").value)[0], b = nums(p.querySelector("#tb_b").value)[0], s = nums(p.querySelector("#tb_s").value)[0];
          if (!s || (b - a) / s > 45 || (b - a) / s < 0) throw new E.MathErr("Math ERROR"); var o = "   X     |   f(X)\n"; var e2 = env();
          for (var x = a, c = 0; x <= b + 1e-12 && c < 46; x += s, c++) { x = parseFloat(x.toPrecision(12)); e2.vars = Object.assign({}, S.vars, { X: x }); var y; try { y = E.fmtVal(E.eval(tr, e2), fmtOpts()); } catch (er) { y = err(er); } o += f(x) + "  |  " + y + "\n"; }
          return o;
        });
      };
    });
  }
  function pDist() {
    var types = [["npd", "Normal PD", ["x", "σ", "μ"]], ["ncd", "Normal CD", ["নিচ", "উপর", "σ", "μ"]], ["inv", "Inverse Normal", ["ক্ষেত্রফল", "σ", "μ"]], ["bpd", "Binomial PD", ["x", "N", "p"]], ["bcd", "Binomial CD", ["x", "N", "p"]], ["ppd", "Poisson PD", ["x", "λ"]], ["pcd", "Poisson CD", ["x", "λ"]]];
    panel("DIST", "<label class='ccf'>ধরন<select id='di_t'>" + types.map(function (t, i) { return "<option value='" + i + "'>" + t[1] + "</option>"; }).join("") + "</select></label><div id='di_in'></div><button class='ccb' id='di_go'>হিসাব</button><div class='ccres'></div>", function (p) {
      var sel = p.querySelector("#di_t"), box = p.querySelector("#di_in");
      function draw() { box.innerHTML = types[+sel.value][2].map(function (l, i) { return "<label class='ccf'>" + l + "<input class='ci' inputmode='decimal' value='" + (l === "σ" ? 1 : l === "μ" ? 0 : "") + "'></label>"; }).join(""); }
      sel.onchange = draw; draw();
      p.querySelector("#di_go").onclick = function () {
        run(p, function () {
          var v = [].map.call(p.querySelectorAll(".ci"), function (i) { return nums(i.value)[0]; }), k = types[+sel.value][0];
          if (v.some(function (x) { return typeof x !== "number"; })) throw new E.MathErr();
          var r = k === "npd" ? E.normPD(v[0], v[1], v[2]) : k === "ncd" ? E.normCD(v[0], v[1], v[2], v[3]) : k === "inv" ? E.normInv(v[0], v[1], v[2]) : k === "bpd" ? E.binPD(v[1], v[2], v[0]) : k === "bcd" ? E.binCD(v[1], v[2], v[0]) : k === "ppd" ? E.poiPD(v[1], v[0]) : E.poiCD(v[1], v[0]);
          return f(r);
        });
      };
    });
  }
  function pRatio() {
    panel("RATIO", "<p class='ccp-h'>a : b = c : X</p><label class='ccf'>a<input class='ci' inputmode='decimal'></label><label class='ccf'>b<input class='ci' inputmode='decimal'></label><label class='ccf'>c<input class='ci' inputmode='decimal'></label><button class='ccb' id='ra_go'>X বের করুন</button><div class='ccres'></div>", function (p) {
      p.querySelector("#ra_go").onclick = function () { run(p, function () { var v = [].map.call(p.querySelectorAll(".ci"), function (i) { return nums(i.value)[0]; }); if (!v[0]) throw new E.MathErr(); return "X = " + f(v[1] * v[2] / v[0]); }); };
    });
  }
  function pIneq() {
    panel("INEQ", "<label class='ccf'>ধরন<select id='in_d'><option value='2'>দ্বিঘাত aX²+bX+c</option><option value='3'>ত্রিঘাত aX³+bX²+cX+d</option></select></label><label class='ccf'>সহগ (স্পেস দিয়ে)<input id='in_c' placeholder='1 -3 2'></label><label class='ccf'>শর্ত<select id='in_s'><option value='gt'>&gt; 0</option><option value='ge'>≥ 0</option><option value='lt'>&lt; 0</option><option value='le'>≤ 0</option></select></label><button class='ccb' id='in_go'>সমাধান</button><div class='ccres'></div>", function (p) {
      p.querySelector("#in_go").onclick = function () {
        run(p, function () {
          var co = nums(p.querySelector("#in_c").value), d = +p.querySelector("#in_d").value; if (co.length !== d + 1 || !co[0]) throw new E.MathErr("Dimension ERROR");
          var rs = E.polyRoots(co).filter(function (z) { return typeof z === "number"; }).sort(function (a, b) { return a - b; }), sg = p.querySelector("#in_s").value, strict = sg === "gt" || sg === "lt", want = (sg === "gt" || sg === "ge") ? 1 : -1;
          function val(x) { return co.reduce(function (a, c) { return a * x + c; }, 0); }
          var pts = [-Infinity].concat(rs, [Infinity]), out = [];
          for (var i = 0; i < pts.length - 1; i++) { var lo = pts[i], hi = pts[i + 1], m = lo === -Infinity ? (hi === Infinity ? 0 : hi - 1) : hi === Infinity ? lo + 1 : (lo + hi) / 2; if (val(m) * want > 0) out.push((lo === -Infinity ? "(−∞" : (strict ? "(" : "[") + f(lo)) + ", " + (hi === Infinity ? "∞)" : f(hi) + (strict ? ")" : "]"))); }
          if (!strict) rs.forEach(function (r) { var inI = out.some(function (s) { return s.indexOf("[" + f(r)) === 0 || s.indexOf(f(r) + "]") > 0; }); if (!inI && Math.abs(val(r)) < 1e-9) out.push("{" + f(r) + "}"); });
          return out.length ? out.join(" ∪ ") : "সমাধান নেই (No solution)";
        });
      };
    });
  }
  function defPanel() {
    var isM = S.mode === "MATRIX", names = isM ? ["MatA", "MatB", "MatC", "MatD"] : ["VctA", "VctB", "VctC", "VctD"];
    panel((isM ? "ম্যাট্রিক্স" : "ভেক্টর") + " সংজ্ঞা", "<label class='ccf'>নাম<select id='df_n'>" + names.map(function (n) { return "<option>" + n + "</option>"; }).join("") + "</select></label><label class='ccf'>" + (isM ? "প্রতি লাইনে একটি সারি (স্পেস দিয়ে সংখ্যা), যেমন:<br>1 2<br>3 4" : "উপাদানগুলো স্পেস দিয়ে, যেমন: 1 2 3") + "<textarea id='df_v' rows='" + (isM ? 5 : 2) + "'></textarea></label><button class='ccb' id='df_ok'>সংরক্ষণ</button><div class='ccres'></div>", function (p) {
      var sel = p.querySelector("#df_n"), ta = p.querySelector("#df_v");
      function load() { var d = S.mats[sel.value]; ta.value = d ? (isM ? d.mat.map(function (r) { return r.join(" "); }).join("\n") : d.vec.join(" ")) : ""; }
      sel.onchange = load; load();
      p.querySelector("#df_ok").onclick = function () {
        run(p, function () {
          if (isM) { var m = ta.value.split("\n").filter(function (l) { return l.trim(); }).map(nums); if (!m.length || m.some(function (r) { return r.length !== m[0].length; })) throw new E.MathErr("Dimension ERROR"); S.mats[sel.value] = { mat: m }; return sel.value + " সংরক্ষিত (" + m.length + "×" + m[0].length + ")"; }
          var v = nums(ta.value); if (v.length < 2 || v.length > 3) throw new E.MathErr("Dimension ERROR"); S.mats[sel.value] = { vec: v }; return sel.value + " সংরক্ষিত";
        });
      };
    });
  }

  /* ---------- খোলা/বন্ধ ---------- */
  function onClick(e) {
    var t = e.target.closest("button"); if (!t || !root.contains(t)) return;
    if (t.closest(".cc-pn")) return;
    if (t.dataset.t) { var a = t.dataset.t; if (a === "off") closeCalc(); else if (a === "mode") modeList(); else if (a === "setup") setupPanel(); else if (a === "more") moreList(); return; }
    if (t.dataset.b) { S.base = +t.dataset.b; S.baseAll = ""; if (S.res !== null && typeof S.res === "number") S.resTxt = E.toBase(S.res, S.base); refresh(); return; }
    if (t.dataset.x) { ins(t.dataset.x); refresh(); return; }
    if (t.dataset.def) { defPanel(); return; }
    if (t.classList.contains("cc-k")) { var k = GR[t.dataset.g][+t.dataset.i][+t.dataset.j]; try { press(k, t.dataset.g); } catch (er) { S.err = err(er); } refresh(); }
  }
  function onKey(e) {
    if (!root || e.target.closest && e.target.closest(".cc-pn")) return;
    if (e.key === "Escape") { closeCalc(); return; }
    var m = { Enter: "@eq", "=": "@eq", Backspace: "@del", Delete: "@ac" }[e.key]; if (m) { e.preventDefault(); special(m); refresh(); return; }
    if (e.key === "ArrowLeft") { special("@left"); refresh(); return; } if (e.key === "ArrowRight") { special("@right"); refresh(); return; }
    if (/^[0-9.+\-*/^()]$/.test(e.key)) { ins(e.key === "*" ? "×" : e.key === "/" ? "÷" : e.key); refresh(); }
  }
  var prevOverflow = "";
  function openCalc(model) {
    closeCalc(); if (!E) E = window.SSCalcEngine; if (!E) return;
    if (!document.getElementById("ssCalcCss")) { var st = document.createElement("style"); st.id = "ssCalcCss"; st.textContent = CSS; document.head.appendChild(st); }
    S = fresh(model); root = build(model); document.body.appendChild(root);
    prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden";
    root.addEventListener("click", onClick); document.addEventListener("keydown", onKey); refresh();
    var mm = document.getElementById("mobileMenu"); if (mm) mm.classList.add("hidden");
  }
  function closeCalc() { if (root) { root.remove(); root = null; document.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; } }
  window.SSCalc = { open: openCalc, close: closeCalc, _tokenize: tokenize };
})();
