/* calc-engine.js — Casio ধরনের ক্যালকুলেটরের গণনা-ইঞ্জিন (নিরাপদ নিজস্ব পার্সার; eval নয়) */
(function (g) {
  "use strict";
  var E = {}, PI = Math.PI;
  function MathErr(m) { this.msg = m || "Math ERROR"; this.isCalc = true; }
  function SynErr() { this.msg = "Syntax ERROR"; this.isCalc = true; }
  var isC = function (v) { return v && typeof v === "object" && "re" in v; };
  var isM = function (v) { return v && typeof v === "object" && v.mat; };
  var isV = function (v) { return v && typeof v === "object" && v.vec; };
  var C = function (re, im) { return { re: re, im: im }; };
  var toC = function (v) { return isC(v) ? v : C(v, 0); };
  function simp(v) { if (!isC(v)) return v; if (Math.abs(v.im) <= 1e-13 * Math.abs(v.re) || Math.abs(v.im) < 1e-300) return v.re; return v; }
  function r15(x) { return typeof x === "number" && isFinite(x) ? parseFloat(x.toPrecision(15)) : x; }
  E.C = C; E.isC = isC; E.simp = simp; E.MathErr = MathErr;

  /* ---------- জটিল সংখ্যা ---------- */
  var cadd = function (a, b) { return C(a.re + b.re, a.im + b.im); }, csub = function (a, b) { return C(a.re - b.re, a.im - b.im); };
  var cmul = function (a, b) { return C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); };
  function cdiv(a, b) { var d = b.re * b.re + b.im * b.im; if (!d) throw new MathErr(); return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); }
  var cabs = function (a) { return Math.hypot(a.re, a.im); }, carg = function (a) { return Math.atan2(a.im, a.re); };
  function cexp(a) { var m = Math.exp(a.re); return C(m * Math.cos(a.im), m * Math.sin(a.im)); }
  function cln(a) { if (!a.re && !a.im) throw new MathErr(); return C(Math.log(cabs(a)), carg(a)); }
  function cpow(a, b) { if (!a.re && !a.im) return (!b.re && !b.im) ? (function () { throw new MathErr(); })() : C(0, 0); return cexp(cmul(b, cln(a))); }
  function csqrt(a) { var m = cabs(a), r = Math.sqrt((m + a.re) / 2), i = Math.sqrt((m - a.re) / 2); return C(r, a.im < 0 ? -i : i); }
  function csin(a) { return C(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im)); }
  function ccos(a) { return C(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im)); }

  /* ---------- সহায়ক ---------- */
  function fact(n) { if (n < 0 || n !== Math.floor(n) || n > 69) throw new MathErr(); var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  E.gcd = gcd;
  function frac(x, maxD) {
    maxD = maxD || 99999; if (!isFinite(x)) return null; var s = x < 0 ? -1 : 1; x = Math.abs(x);
    if (Number.isInteger(x)) return [s * x, 1];
    var h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (var i = 0; i < 50; i++) {
      var a = Math.floor(b), h2 = a * h1 + h0, k2 = a * k1 + k0; if (k2 > maxD) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(x - h1 / k1) <= 1e-12 * Math.max(1, x)) return [s * h1, k1];
      var fr = b - a; if (fr < 1e-15) break; b = 1 / fr;
    }
    return null;
  }
  E.frac = frac;
  function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
  function ncdf(z) { /* সূক্ষ্ম: ধারাবাহিক ভগ্নাংশ/শ্রেণি */
    if (z < -8) return 0; if (z > 8) return 1;
    var sum = z, term = z, i = 1; for (; i < 200; i++) { term *= z * z / (2 * i + 1); sum += term; if (Math.abs(term) < 1e-17 * Math.abs(sum)) break; }
    return 0.5 + sum * Math.exp(-z * z / 2) / Math.sqrt(2 * PI);
  }
  function ninv(p) { if (p <= 0 || p >= 1) throw new MathErr(); var lo = -40, hi = 40; for (var i = 0; i < 200; i++) { var m = (lo + hi) / 2; if (ncdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  E.ncdf = ncdf; E.ninv = ninv;
  function lgam(x) { var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  E.lgam = lgam;

  /* ---------- কোণ ---------- */
  function toRad(x, ang) { return ang === "rad" ? x : ang === "gra" ? x * PI / 200 : x * PI / 180; }
  function fromRad(x, ang) { return ang === "rad" ? x : ang === "gra" ? x * 200 / PI : x * 180 / PI; }
  function trig(name, x, ang) {
    if (ang === "deg") {
      var d = ((x % 360) + 360) % 360;
      if (name === "sin") { if (d % 180 === 0) return 0; if (d === 90) return 1; if (d === 270) return -1; }
      if (name === "cos") { if (d % 180 === 90) return 0; if (d === 0) return 1; if (d === 180) return -1; }
      if (name === "tan") { if (d % 180 === 0) return 0; if (d % 180 === 90) throw new MathErr(); if (d === 45 || d === 225) return 1; if (d === 135 || d === 315) return -1; }
    }
    var r = toRad(x, ang);
    return r15(name === "sin" ? Math.sin(r) : name === "cos" ? Math.cos(r) : Math.tan(r));
  }

  /* ---------- ম্যাট্রিক্স ---------- */
  function mmul(a, b) { var n = a.length, m = b[0].length, k = b.length; if (a[0].length !== k) throw new MathErr("Dimension ERROR"); var r = []; for (var i = 0; i < n; i++) { r.push([]); for (var j = 0; j < m; j++) { var s = 0; for (var t = 0; t < k; t++) s += a[i][t] * b[t][j]; r[i].push(r15(s)); } } return r; }
  function det(a) { var n = a.length; if (n !== a[0].length) throw new MathErr("Dimension ERROR"); var m = a.map(function (r) { return r.slice(); }), d = 1; for (var i = 0; i < n; i++) { var p = i; for (var r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r; if (Math.abs(m[p][i]) < 1e-14) return 0; if (p !== i) { var t = m[p]; m[p] = m[i]; m[i] = t; d = -d; } d *= m[i][i]; for (var r2 = i + 1; r2 < n; r2++) { var f = m[r2][i] / m[i][i]; for (var c = i; c < n; c++) m[r2][c] -= f * m[i][c]; } } return r15(d); }
  function minv(a) { var n = a.length; if (n !== a[0].length) throw new MathErr("Dimension ERROR"); var m = a.map(function (r, i) { return r.concat(a.map(function (_, j) { return i === j ? 1 : 0; })); }); for (var i = 0; i < n; i++) { var p = i; for (var r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r; if (Math.abs(m[p][i]) < 1e-13) throw new MathErr(); var t = m[p]; m[p] = m[i]; m[i] = t; var pv = m[i][i]; for (var c = 0; c < 2 * n; c++) m[i][c] /= pv; for (var r2 = 0; r2 < n; r2++) if (r2 !== i) { var f = m[r2][i]; for (var c2 = 0; c2 < 2 * n; c2++) m[r2][c2] -= f * m[i][c2]; } } return m.map(function (r) { return r.slice(n).map(r15); }); }
  function trn(a) { return a[0].map(function (_, j) { return a.map(function (r) { return r[j]; }); }); }
  E.det = det; E.minv = minv; E.mmul = mmul;
  function solveLin(A, b) { var n = A.length, m = A.map(function (r, i) { return r.concat([b[i]]); }); for (var i = 0; i < n; i++) { var p = i; for (var r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r; if (Math.abs(m[p][i]) < 1e-13) throw new MathErr("No unique solution"); var t = m[p]; m[p] = m[i]; m[i] = t; for (var r2 = 0; r2 < n; r2++) if (r2 !== i) { var f = m[r2][i] / m[i][i]; for (var c = i; c <= n; c++) m[r2][c] -= f * m[i][c]; } } return m.map(function (r, i) { return r15(r[n] / r[i]); }); }
  E.solveLin = solveLin;

  /* ---------- বাইনারি/ইউনারি অপারেশন ---------- */
  function bin(o, a, b, env) {
    if (isM(a) || isM(b) || isV(a) || isV(b)) return binM(o, a, b);
    if (isC(a) || isC(b)) {
      var x = toC(a), y = toC(b);
      switch (o) {
        case "+": return simp(cadd(x, y)); case "-": return simp(csub(x, y)); case "×": case "*": return simp(cmul(x, y));
        case "÷": case "/": return simp(cdiv(x, y)); case "^": return simp(cpow(x, y));
        case "∠": return simp(C(x.re * Math.cos(toRad(y.re, env.angle)), x.re * Math.sin(toRad(y.re, env.angle))));
        default: throw new MathErr();
      }
    }
    switch (o) {
      case "+": return r15(a + b); case "-": return r15(a - b); case "×": case "*": return r15(a * b);
      case "÷": case "/": if (b === 0) throw new MathErr(); return r15(a / b);
      case "^": return rpow(a, b, env);
      case "P": if (a < b || a < 0 || b < 0 || a !== Math.floor(a) || b !== Math.floor(b)) throw new MathErr(); return r15(fact(a) / fact(a - b));
      case "C": if (a < b || a < 0 || b < 0 || a !== Math.floor(a) || b !== Math.floor(b)) throw new MathErr(); var k = Math.min(b, a - b), r = 1; for (var i = 1; i <= k; i++) r = r * (a - k + i) / i; return Math.round(r);
      case "root": if (a === 0) throw new MathErr(); return rpow(b, 1 / a, env);
      case "∠": return simp(C(a * Math.cos(toRad(b, env.angle)), a * Math.sin(toRad(b, env.angle))));
      case "and": return (a & b) | 0; case "or": return (a | b) | 0; case "xor": return (a ^ b) | 0; case "xnor": return ~(a ^ b) | 0;
      default: throw new MathErr();
    }
  }
  function rpow(a, b, env) {
    if (a === 0) { if (b > 0) return 0; throw new MathErr(); }
    if (a > 0 || b === Math.floor(b)) { var r = Math.pow(a, b); if (!isFinite(r)) throw new MathErr(); return r15(r); }
    var f = frac(b, 99); if (f && f[1] % 2 === 1) { var rr = Math.pow(-a, b); return r15(f[0] % 2 === 0 ? rr : -rr); }
    if (env.cplx) return simp(cpow(C(a, 0), C(b, 0)));
    throw new MathErr();
  }
  function binM(o, a, b) {
    var A = isM(a) ? a.mat : isV(a) ? [a.vec] : null, B = isM(b) ? b.mat : isV(b) ? [b.vec] : null;
    if (isV(a) && isV(b)) {
      if (a.vec.length !== b.vec.length) throw new MathErr("Dimension ERROR");
      if (o === "+") return { vec: a.vec.map(function (x, i) { return r15(x + b.vec[i]); }) };
      if (o === "-") return { vec: a.vec.map(function (x, i) { return r15(x - b.vec[i]); }) };
      if (o === "·") return r15(a.vec.reduce(function (s, x, i) { return s + x * b.vec[i]; }, 0));
      if (o === "×" || o === "*") { if (a.vec.length !== 3) throw new MathErr("Dimension ERROR"); var u = a.vec, v = b.vec; return { vec: [r15(u[1] * v[2] - u[2] * v[1]), r15(u[2] * v[0] - u[0] * v[2]), r15(u[0] * v[1] - u[1] * v[0])] }; }
      throw new MathErr();
    }
    if (typeof a === "number" && (isM(b) || isV(b))) { if (o === "×" || o === "*") return isM(b) ? { mat: b.mat.map(function (r) { return r.map(function (x) { return r15(x * a); }); }) } : { vec: b.vec.map(function (x) { return r15(x * a); }) }; throw new MathErr(); }
    if (typeof b === "number" && (isM(a) || isV(a))) {
      if (o === "×" || o === "*") return isM(a) ? { mat: a.mat.map(function (r) { return r.map(function (x) { return r15(x * b); }); }) } : { vec: a.vec.map(function (x) { return r15(x * b); }) };
      if (o === "÷" || o === "/") return isM(a) ? { mat: a.mat.map(function (r) { return r.map(function (x) { return r15(x / b); }); }) } : { vec: a.vec.map(function (x) { return r15(x / b); }) };
      if (o === "^" && isM(a)) { if (b === -1) return { mat: minv(a.mat) }; if (b !== Math.floor(b) || b < 1) throw new MathErr(); var r = a.mat; for (var i = 1; i < b; i++) r = mmul(r, a.mat); return { mat: r }; }
      throw new MathErr();
    }
    if (isM(a) && isM(b)) {
      if (o === "+" || o === "-") { if (A.length !== B.length || A[0].length !== B[0].length) throw new MathErr("Dimension ERROR"); return { mat: A.map(function (r, i) { return r.map(function (x, j) { return r15(o === "+" ? x + B[i][j] : x - B[i][j]); }); }) }; }
      if (o === "×" || o === "*") return { mat: mmul(A, B) };
    }
    throw new MathErr();
  }

  /* ---------- ফাংশন (একক সংখ্যার) ---------- */
  function fn1(name, v, env) {
    var ang = env.angle;
    if (isM(v) || isV(v)) {
      if (name === "Det") return det(v.mat); if (name === "Trn") return { mat: trn(v.mat) };
      if (name === "abs" && isV(v)) return r15(Math.sqrt(v.vec.reduce(function (s, x) { return s + x * x; }, 0)));
      if (name === "Unit" && isV(v)) { var n = Math.sqrt(v.vec.reduce(function (s, x) { return s + x * x; }, 0)); return { vec: v.vec.map(function (x) { return r15(x / n); }) }; }
      throw new MathErr();
    }
    if (isC(v)) {
      switch (name) {
        case "abs": return r15(cabs(v)); case "arg": return r15(fromRad(carg(v), ang)); case "conj": return C(v.re, -v.im);
        case "ReP": return v.re; case "ImP": return v.im; case "√": return simp(csqrt(v)); case "exp": return simp(cexp(v)); case "ln": return simp(cln(v));
        case "sin": return simp(csin(C(toRad(v.re, ang), toRad(v.im, ang)))); case "cos": return simp(ccos(C(toRad(v.re, ang), toRad(v.im, ang))));
        case "log": return simp(cdiv(cln(v), C(Math.LN10, 0)));
        default: throw new MathErr();
      }
    }
    var r;
    switch (name) {
      case "sin": case "cos": case "tan": return trig(name, v, ang);
      case "asin": if (Math.abs(v) > 1) throw new MathErr(); return r15(fromRad(Math.asin(v), ang));
      case "acos": if (Math.abs(v) > 1) throw new MathErr(); return r15(fromRad(Math.acos(v), ang));
      case "atan": return r15(fromRad(Math.atan(v), ang));
      case "sinh": return r15(Math.sinh(v)); case "cosh": return r15(Math.cosh(v)); case "tanh": return r15(Math.tanh(v));
      case "asinh": return r15(Math.asinh(v)); case "acosh": if (v < 1) throw new MathErr(); return r15(Math.acosh(v)); case "atanh": if (Math.abs(v) >= 1) throw new MathErr(); return r15(Math.atanh(v));
      case "log": if (v <= 0) { if (env.cplx) return simp(cdiv(cln(C(v, 0)), C(Math.LN10, 0))); throw new MathErr(); } return r15(Math.log10(v));
      case "ln": if (v <= 0) { if (env.cplx) return simp(cln(C(v, 0))); throw new MathErr(); } return r15(Math.log(v));
      case "exp": return r15(Math.exp(v)); case "10^": return r15(Math.pow(10, v));
      case "√": if (v < 0) { if (env.cplx) return C(0, Math.sqrt(-v)); throw new MathErr(); } return r15(Math.sqrt(v));
      case "∛": return r15(Math.cbrt(v)); case "abs": return Math.abs(v);
      case "Int": return Math.trunc(v); case "Intg": return Math.floor(v);
      case "Rnd": return roundDisp(v, env);
      case "ReP": return v; case "ImP": return 0; case "conj": return v; case "arg": return v >= 0 ? 0 : r15(fromRad(PI, ang));
      case "Fact": return fact(v);
      case "P(": return r15(ncdf(v)); case "Q(": return r15(ncdf(v) - 0.5); case "R(": return r15(1 - ncdf(v));
      case "Det": case "Trn": throw new MathErr();
      default: throw new MathErr();
    }
  }
  function roundDisp(v, env) { var d = env.disp || { mode: "norm1", n: 10 }; if (d.mode === "fix") return parseFloat(v.toFixed(d.n)); if (d.mode === "sci") return parseFloat(v.toExponential(d.n)); return parseFloat(v.toPrecision(10)); }

  /* ---------- ধ্রুবক ও রূপান্তর ---------- */
  var CONSTS = [
    ["mp", "প্রোটনের ভর", 1.672621777e-27], ["mn", "নিউট্রনের ভর", 1.674927351e-27], ["me", "ইলেকট্রনের ভর", 9.10938291e-31], ["mμ", "মিউয়ন ভর", 1.883531475e-28],
    ["a₀", "বোর ব্যাসার্ধ", 5.2917721092e-11], ["h", "প্ল্যাঙ্ক ধ্রুবক", 6.62606957e-34], ["μN", "নিউক্লীয় ম্যাগনেটন", 5.05078353e-27], ["μB", "বোর ম্যাগনেটন", 9.27400968e-24],
    ["ħ", "ডিরাক ধ্রুবক", 1.054571726e-34], ["α", "সূক্ষ্ম-গঠন ধ্রুবক", 7.2973525698e-3], ["re", "ইলেকট্রনের ক্ল্যাসিক ব্যাসার্ধ", 2.8179403267e-15], ["λc", "কম্পটন তরঙ্গদৈর্ঘ্য", 2.4263102389e-12],
    ["γp", "প্রোটন জাইরোম্যাগনেটিক", 2.675222005e8], ["λcp", "প্রোটন কম্পটন", 1.32140985623e-15], ["λcn", "নিউট্রন কম্পটন", 1.31959090608e-15], ["R∞", "রিডবার্গ ধ্রুবক", 10973731.568539],
    ["u", "পারমাণবিক ভর একক", 1.660538921e-27], ["μp", "প্রোটন ম্যাগনেটিক মোমেন্ট", 1.410606743e-26], ["μe", "ইলেকট্রন ম্যাগনেটিক মোমেন্ট", -9.28476430e-24], ["μn", "নিউট্রন ম্যাগনেটিক মোমেন্ট", -9.6623647e-27],
    ["μμ", "মিউয়ন ম্যাগনেটিক মোমেন্ট", -4.49044807e-26], ["F", "ফ্যারাডে ধ্রুবক", 96485.3365], ["e", "মৌলিক চার্জ", 1.602176565e-19], ["NA", "অ্যাভোগাড্রো সংখ্যা", 6.02214129e23],
    ["k", "বোল্টজম্যান ধ্রুবক", 1.3806488e-23], ["Vm", "আদর্শ গ্যাসের মোলার আয়তন", 0.022413968], ["R", "গ্যাস ধ্রুবক", 8.3144621], ["c₀", "আলোর বেগ", 299792458],
    ["c₁", "প্রথম বিকিরণ ধ্রুবক", 3.74177153e-16], ["c₂", "দ্বিতীয় বিকিরণ ধ্রুবক", 0.01438777], ["σ", "স্টেফান-বোল্টজম্যান", 5.670373e-8], ["ε₀", "বিদ্যুৎ ভেদনযোগ্যতা", 8.854187817e-12],
    ["μ₀", "চৌম্বক ভেদনযোগ্যতা", 1.2566370614e-6], ["Φ₀", "চৌম্বক ফ্লাক্স কোয়ান্টাম", 2.067833758e-15], ["g", "অভিকর্ষজ ত্বরণ", 9.80665], ["G₀", "পরিবাহিতা কোয়ান্টাম", 7.7480917346e-5],
    ["Z₀", "শূন্যস্থানের প্রতিবন্ধকতা", 376.730313461], ["t", "সেলসিয়াস তাপমাত্রা (0°C)", 273.15], ["G", "মহাকর্ষ ধ্রুবক", 6.67384e-11], ["atm", "আদর্শ বায়ুমণ্ডলীয় চাপ", 101325]
  ];
  var CONVS = [
    ["in → cm", function (x) { return x * 2.54; }], ["cm → in", function (x) { return x / 2.54; }], ["ft → m", function (x) { return x * 0.3048; }], ["m → ft", function (x) { return x / 0.3048; }],
    ["yd → m", function (x) { return x * 0.9144; }], ["m → yd", function (x) { return x / 0.9144; }], ["mile → km", function (x) { return x * 1.609344; }], ["km → mile", function (x) { return x / 1.609344; }],
    ["n mile → m", function (x) { return x * 1852; }], ["m → n mile", function (x) { return x / 1852; }], ["acre → m²", function (x) { return x * 4046.8564224; }], ["m² → acre", function (x) { return x / 4046.8564224; }],
    ["gal(US) → L", function (x) { return x * 3.785411784; }], ["L → gal(US)", function (x) { return x / 3.785411784; }], ["gal(UK) → L", function (x) { return x * 4.54609; }], ["L → gal(UK)", function (x) { return x / 4.54609; }],
    ["pc → km", function (x) { return x * 3.08567758e13; }], ["km → pc", function (x) { return x / 3.08567758e13; }], ["km/h → m/s", function (x) { return x / 3.6; }], ["m/s → km/h", function (x) { return x * 3.6; }],
    ["oz → g", function (x) { return x * 28.349523125; }], ["g → oz", function (x) { return x / 28.349523125; }], ["lb → kg", function (x) { return x * 0.45359237; }], ["kg → lb", function (x) { return x / 0.45359237; }],
    ["atm → Pa", function (x) { return x * 101325; }], ["Pa → atm", function (x) { return x / 101325; }], ["mmHg → Pa", function (x) { return x * 133.322387415; }], ["Pa → mmHg", function (x) { return x / 133.322387415; }],
    ["hp → kW", function (x) { return x * 0.745699872; }], ["kW → hp", function (x) { return x / 0.745699872; }], ["kgf/cm² → Pa", function (x) { return x * 98066.5; }], ["Pa → kgf/cm²", function (x) { return x / 98066.5; }],
    ["kgf·m → J", function (x) { return x * 9.80665; }], ["J → kgf·m", function (x) { return x / 9.80665; }], ["°F → °C", function (x) { return (x - 32) * 5 / 9; }], ["°C → °F", function (x) { return x * 9 / 5 + 32; }],
    ["J → cal", function (x) { return x / 4.1855; }], ["cal → J", function (x) { return x * 4.1855; }], ["kPa → psi", function (x) { return x * 0.145037738; }], ["psi → kPa", function (x) { return x / 0.145037738; }]
  ];
  E.CONSTS = CONSTS; E.CONVS = CONVS;

  /* ---------- পার্সার (টোকেন-অ্যারে → AST) ---------- */
  var FUNCS = { "sin(": "sin", "cos(": "cos", "tan(": "tan", "asin(": "asin", "acos(": "acos", "atan(": "atan", "sinh(": "sinh", "cosh(": "cosh", "tanh(": "tanh", "asinh(": "asinh", "acosh(": "acosh", "atanh(": "atanh", "log(": "log", "ln(": "ln", "√(": "√", "∛(": "∛", "abs(": "abs", "10^(": "10^", "e^(": "exp", "Int(": "Int", "Intg(": "Intg", "Rnd(": "Rnd", "arg(": "arg", "conj(": "conj", "ReP(": "ReP", "ImP(": "ImP", "Det(": "Det", "Trn(": "Trn", "Unit(": "Unit", "P(": "P(", "Q(": "Q(", "R(": "R(", "Fact(": "Fact" };
  var MULTI = { "logb(": 1, "Pol(": 1, "Rec(": 1, "∫(": 1, "ddx(": 1, "Σ(": 1, "RanInt(": 1, "GCD(": 1, "LCM(": 1, "Angle(": 1, "Not(": 1, "Neg(": 1 };
  var VARS = { A: 1, B: 1, C: 1, D: 1, E: 1, F: 1, X: 1, Y: 1, M: 1 };
  function startsPrim(t) { return t !== undefined && (/^[0-9.]$/.test(t) || t === "(" || t === "π" || t === "e" || t === "i" || t === "Ans" || t === "PreAns" || t === "Ran#" || VARS[t] || FUNCS[t] || MULTI[t] || /^(Mat|Vct)[A-D]$/.test(t) || /^K\d+$/.test(t) || /^[0-9A-F]$/.test(t) && false); }
  function parse(tk) {
    var p = 0, peek = function () { return tk[p]; }, nx = function () { return tk[p++]; };
    function add() { var l = mul(); while (peek() === "+" || peek() === "-") { var o = nx(); l = ["bin", o, l, mul()]; } return l; }
    function mul() { var l = imp(); while (["×", "÷", "*", "/", "·", "∠", "and", "or", "xor", "xnor"].indexOf(peek()) >= 0) { var o = nx(); l = ["bin", o, l, imp()]; } return l; }
    function imp() { var l = unary(); while (startsPrim(peek())) l = ["bin", "×", l, perm()]; return l; }
    function unary() { var t = peek(); if (t === "-") { nx(); return ["un", unary()]; } if (t === "+") { nx(); return unary(); } return perm(); }
    function perm() { var l = pw(); while (peek() === "P" || peek() === "C") { var o = nx(); l = ["bin", o, l, pw()]; } return l; }
    function pw() { var b = post(); if (peek() === "^") { nx(); return ["bin", "^", b, unary()]; } if (peek() === "ˣ√") { nx(); return ["bin", "root", b, post()]; } return b; }
    function post() {
      var n = primary();
      for (;;) {
        var t = peek();
        if (t === "!") { nx(); n = ["fn", "Fact", [n]]; } else if (t === "²") { nx(); n = ["bin", "^", n, ["num", 2]]; } else if (t === "³") { nx(); n = ["bin", "^", n, ["num", 3]]; }
        else if (t === "⁻¹") { nx(); n = ["inv", n]; } else if (t === "°") { nx(); n = ["ang", "deg", n]; } else if (t === "ʳ") { nx(); n = ["ang", "rad", n]; } else if (t === "ᵍ") { nx(); n = ["ang", "gra", n]; }
        else if (t === "%") { nx(); n = ["bin", "÷", n, ["num", 100]]; } else if (t && /^cv\d+$/.test(t)) { nx(); n = ["conv", +t.slice(2), n]; }
        else break;
      }
      return n;
    }
    function num() {
      var s = ""; while (/^[0-9]$/.test(peek() || "")) s += nx();
      if (peek() === ".") { s += nx(); while (/^[0-9]$/.test(peek() || "")) s += nx(); }
      if (s === "" || s === ".") throw new SynErr();
      if (peek() === "ᴇ") { nx(); var sg = ""; if (peek() === "-") { sg = "-"; nx(); } else if (peek() === "+") nx(); var ex = ""; while (/^[0-9]$/.test(peek() || "")) ex += nx(); if (!ex) throw new SynErr(); s += "e" + sg + ex; }
      return parseFloat(s);
    }
    function primary() {
      var t = peek(); if (t === undefined) throw new SynErr();
      if (/^[0-9.]$/.test(t)) { var v = num(); if (peek() === "⌟") { nx(); var b = num(); if (peek() === "⌟") { nx(); var c = num(); return ["num", v + b / c, [v, b, c]]; } return ["num", v / b, [0, v, b]]; } return ["num", v]; }
      if (t === "(") { nx(); var e = add(); if (peek() === ")") nx(); return e; }
      if (t === "π") { nx(); return ["num", PI]; } if (t === "e") { nx(); return ["num", Math.E]; } if (t === "i") { nx(); return ["num", C(0, 1)]; }
      if (t === "Ans" || t === "PreAns" || t === "Ran#") { nx(); return ["var", t]; }
      if (VARS[t]) { nx(); return ["var", t]; }
      if (/^(Mat|Vct)[A-D]$/.test(t)) { nx(); return ["var", t]; }
      if (/^K\d+$/.test(t)) { nx(); var k = CONSTS[+t.slice(1) - 1]; if (!k) throw new SynErr(); return ["num", k[2]]; }
      if (FUNCS[t] || MULTI[t]) {
        nx(); var args = [];
        if (peek() === ")") { nx(); } else { for (;;) { args.push(add()); if (peek() === ",") { nx(); continue; } if (peek() === ")") nx(); break; } }
        return ["fn", FUNCS[t] || t.slice(0, -1), args];
      }
      throw new SynErr();
    }
    var tree = add(); if (p < tk.length) throw new SynErr();
    return tree;
  }
  E.parse = parse;
  E.parseEq = function (tk) { var i = tk.indexOf("="); if (i < 0) return null; return [parse(tk.slice(0, i)), parse(tk.slice(i + 1))]; };

  /* ---------- মূল্যায়ন ---------- */
  function ev(n, env) {
    switch (n[0]) {
      case "num": return n[1];
      case "var": {
        var nm = n[1];
        if (nm === "Ran#") return r15(Math.floor(Math.random() * 1000) / 1000);
        if (nm === "Ans") return env.ans === undefined ? 0 : env.ans; if (nm === "PreAns") return env.preAns === undefined ? 0 : env.preAns;
        if (/^(Mat|Vct)/.test(nm)) { var o = env.mats && env.mats[nm]; if (!o) throw new MathErr("Dimension ERROR"); return o; }
        var vv = env.vars[nm]; return vv === undefined ? 0 : vv;
      }
      case "un": { var a = ev(n[1], env); if (isC(a)) return C(-a.re, -a.im); if (isM(a)) return { mat: a.mat.map(function (r) { return r.map(function (x) { return -x; }); }) }; if (isV(a)) return { vec: a.vec.map(function (x) { return -x; }) }; return -a; }
      case "bin": return bin(n[1], ev(n[2], env), ev(n[3], env), env);
      case "inv": { var b = ev(n[1], env); if (isM(b)) return { mat: minv(b.mat) }; if (isC(b)) return simp(cdiv(C(1, 0), b)); if (b === 0) throw new MathErr(); return r15(1 / b); }
      case "ang": { var c = ev(n[2], env); if (isC(c)) throw new MathErr(); var rad = n[1] === "deg" ? c * PI / 180 : n[1] === "gra" ? c * PI / 200 : c; return r15(fromRad(rad, env.angle)); }
      case "conv": { var q = ev(n[2], env), cv = CONVS[n[1] - 1]; if (!cv || typeof q !== "number") throw new MathErr(); return r15(cv[1](q)); }
      case "fn": return callFn(n[1], n[2], env);
    }
    throw new SynErr();
  }
  function withX(env, x) { var v = {}; for (var k in env.vars) v[k] = env.vars[k]; v.X = x; var e = {}; for (var k2 in env) e[k2] = env[k2]; e.vars = v; return e; }
  function num1(v) { if (typeof v !== "number") throw new MathErr(); return v; }
  function snap(v) { var r = Math.round(v); return Math.abs(v - r) < 1e-9 * Math.max(1, Math.abs(v)) ? r : parseFloat(v.toPrecision(11)); }
  function integrate(f, a, b) {
    function simpson(fa, fm, fb, a, b) { return (b - a) / 6 * (fa + 4 * fm + fb); }
    function rec(a, b, fa, fm, fb, whole, eps, depth) {
      var m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2, flm = f(lm), frm = f(rm), l = simpson(fa, flm, fm, a, m), r = simpson(fm, frm, fb, m, b);
      if (depth <= 0 || Math.abs(l + r - whole) <= 15 * eps) return l + r + (l + r - whole) / 15;
      return rec(a, m, fa, flm, fm, l, eps / 2, depth - 1) + rec(m, b, fm, frm, fb, r, eps / 2, depth - 1);
    }
    if (a === b) return 0; var sgn = 1; if (a > b) { var t = a; a = b; b = t; sgn = -1; }
    var N = 8, h = (b - a) / N, tot = 0;
    for (var i = 0; i < N; i++) { var x0 = a + i * h, x1 = x0 + h, xm = (x0 + x1) / 2, f0 = f(x0), f1 = f(x1), fm = f(xm); tot += rec(x0, x1, f0, fm, f1, simpson(f0, fm, f1, x0, x1), 1e-12, 18); }
    return sgn * tot;
  }
  E.integrate = integrate;
  function solveEq(fL, fR, x0, env) {
    var f = function (x) { var e2 = withX(env, x); return num1(ev(fL, e2)) - (fR ? num1(ev(fR, e2)) : 0); };
    var best = null;
    function tryNewton(s) { var x = s, fx; for (var i = 0; i < 200; i++) { fx = f(x); if (!isFinite(fx)) return null; if (Math.abs(fx) < 1e-13) return x; var h = 1e-6 * Math.max(1, Math.abs(x)), d = (f(x + h) - f(x - h)) / (2 * h); if (!d || !isFinite(d)) return null; var nxx = x - fx / d; if (Math.abs(nxx - x) < 1e-14 * Math.max(1, Math.abs(x))) { x = nxx; break; } x = nxx; } return Math.abs(f(x)) < 1e-9 * Math.max(1, Math.abs(x)) ? x : null; }
    best = tryNewton(x0);
    if (best === null) { /* চিহ্ন-পরিবর্তন খুঁজে দ্বিখণ্ডন */
      for (var w = 1; w <= 1e6 && best === null; w *= 4) { var lo = x0 - w, hi = x0 + w, st = 400, px = lo, pf = f(px); for (var i = 1; i <= st; i++) { var cx = lo + (hi - lo) * i / st, cf = f(cx); if (isFinite(pf) && isFinite(cf) && pf * cf <= 0) { var a = px, b = cx; for (var k = 0; k < 200; k++) { var m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } best = (a + b) / 2; break; } px = cx; pf = cf; } }
    }
    if (best === null) throw new MathErr("Can't Solve");
    return { x: snap(best), res: parseFloat(f(best).toPrecision(3)) };
  }
  E.solveEq = solveEq;
  function callFn(name, args, env) {
    switch (name) {
      case "∫": { if (args.length < 3) throw new SynErr(); var a = num1(ev(args[1], env)), b = num1(ev(args[2], env)); return snap(integrate(function (x) { return num1(ev(args[0], withX(env, x))); }, a, b)); }
      case "ddx": { if (args.length < 2) throw new SynErr(); var a0 = num1(ev(args[1], env)), h = 1e-3 * Math.max(1, Math.abs(a0)), f = function (x) { return num1(ev(args[0], withX(env, x))); }; return snap((-f(a0 + 2 * h) + 8 * f(a0 + h) - 8 * f(a0 - h) + f(a0 - 2 * h)) / (12 * h)); }
      case "Σ": { if (args.length < 3) throw new SynErr(); var lo = num1(ev(args[1], env)), hi = num1(ev(args[2], env)); if (hi - lo > 1e6) throw new MathErr(); var s = 0; for (var i = lo; i <= hi; i++) s += num1(ev(args[0], withX(env, i))); return r15(s); }
      case "logb": { if (args.length < 2) throw new SynErr(); var base = num1(ev(args[0], env)), x = num1(ev(args[1], env)); if (base <= 0 || base === 1 || x <= 0) throw new MathErr(); return r15(Math.log(x) / Math.log(base)); }
      case "Pol": { var px = num1(ev(args[0], env)), py = num1(ev(args[1], env)); return { multi: [r15(Math.hypot(px, py)), r15(fromRad(Math.atan2(py, px), env.angle))], labels: ["r=", "θ="], set: ["X", "Y"] }; }
      case "Rec": { var r = num1(ev(args[0], env)), th = toRad(num1(ev(args[1], env)), env.angle); return { multi: [r15(r * Math.cos(th)), r15(r * Math.sin(th))], labels: ["x=", "y="], set: ["X", "Y"] }; }
      case "RanInt": { var m1 = Math.ceil(num1(ev(args[0], env))), m2 = Math.floor(num1(ev(args[1], env))); if (m2 < m1) throw new MathErr(); return m1 + Math.floor(Math.random() * (m2 - m1 + 1)); }
      case "GCD": return gcd(num1(ev(args[0], env)), num1(ev(args[1], env)));
      case "LCM": { var u = num1(ev(args[0], env)), v = num1(ev(args[1], env)); if (!u || !v) return 0; return Math.abs(u * v) / gcd(u, v); }
      case "Angle": { var A = ev(args[0], env), B = ev(args[1], env); if (!isV(A) || !isV(B)) throw new MathErr(); var dot = A.vec.reduce(function (s2, x2, i2) { return s2 + x2 * B.vec[i2]; }, 0), na = Math.hypot.apply(null, A.vec), nb = Math.hypot.apply(null, B.vec); return r15(fromRad(Math.acos(Math.max(-1, Math.min(1, dot / (na * nb)))), env.angle)); }
      case "Not": return ~num1(ev(args[0], env)) | 0;
      case "Neg": return -num1(ev(args[0], env)) | 0;
    }
    if (args.length !== 1) throw new SynErr();
    return fn1(name, ev(args[0], env), env);
  }
  E.eval = function (tree, env) { return ev(tree, env); };
  E.evalTokens = function (tk, env) { return ev(parse(tk), env); };

  /* ---------- ফরম্যাট ---------- */
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function sup(s) { return String(s).split("").map(function (c) { return SUP[c] || c; }).join(""); }
  function fmtNum(x, d) {
    d = d || { mode: "norm1", n: 10 };
    if (!isFinite(x)) throw new MathErr();
    if (x === 0 || Math.abs(x) < 1e-99) return "0";
    var ax = Math.abs(x);
    if (d.mode === "fix") { if (ax >= 1e10) return sci(x, 9); var s = x.toFixed(d.n); return s; }
    if (d.mode === "sci") return sci(x, d.n === 0 ? 9 : d.n - 1 < 0 ? 0 : d.n - 1);
    var lowLim = d.mode === "norm2" ? 1e-9 : 1e-2;
    if (ax >= 1e10 || ax < lowLim) return sci(x, 9, true);
    var p = parseFloat(x.toPrecision(10)); return String(p);
  }
  function sci(x, n, trim) {
    var s = x.toExponential(n), m = s.split("e"), mant = m[0], ex = parseInt(m[1], 10);
    if (trim && mant.indexOf(".") >= 0) mant = mant.replace(/0+$/, "").replace(/\.$/, "");
    return mant + "×10" + sup(ex);
  }
  E.fmtNum = fmtNum; E.sci = sci;
  function eng(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(x)) / 3) * 3, m = parseFloat((x / Math.pow(10, e)).toPrecision(10)); return m + "×10" + sup(e); }
  E.eng = eng;
  E.exactForm = function (x, mixed) {
    if (typeof x !== "number" || !isFinite(x) || x === 0) return null;
    var f = frac(x, 9999);
    if (f && f[1] !== 1 && Math.abs(f[0]) < 1e8) {
      if (mixed && Math.abs(f[0]) > f[1]) { var w = Math.floor(Math.abs(f[0]) / f[1]), n = Math.abs(f[0]) % f[1]; return (f[0] < 0 ? "-" : "") + w + "⌟" + n + "⌟" + f[1]; }
      return f[0] + "/" + f[1];
    }
    if (f && f[1] === 1) return null;
    var fp = frac(x / PI, 1000); if (fp && Math.abs(fp[0]) <= 1000 && Math.abs(x / PI - fp[0] / fp[1]) < 1e-12) { var nn = fp[0]; var s = (nn === 1 ? "" : nn === -1 ? "-" : String(nn)) + "π"; return fp[1] === 1 ? s : s + "/" + fp[1]; }
    var sq = frac(x * x, 1000);
    if (sq && sq[1] > 0 && Math.abs(sq[0]) < 1e7) {
      var N = sq[0] * sq[1], sc = 1, b = N; for (var k = 2; k * k <= b; k++) { while (b % (k * k) === 0) { b /= k * k; sc *= k; } }
      var den = sq[1], g2 = gcd(sc, den); sc /= g2; den /= g2;
      if (b !== 1 && b <= 10000 && Math.abs(Math.abs(x) - sc * Math.sqrt(b) / den) < 1e-11 * Math.abs(x)) { var coef = sc === 1 ? "" : String(sc); var t = (x < 0 ? "-" : "") + coef + "√" + b; return den === 1 ? t : t + "/" + den; }
    }
    return null;
  };
  E.fmtVal = function (v, st) {
    st = st || {};
    if (typeof v === "number") return st.eng ? eng(v) : fmtNum(v, st.disp);
    if (isC(v)) {
      if (st.polar) { var r = cabs(v), th = fromRad(carg(v), st.angle || "deg"); return fmtNum(r, st.disp) + "∠" + fmtNum(th, st.disp); }
      var re = fmtNum(v.re, st.disp), im = fmtNum(Math.abs(v.im), st.disp); if (v.re === 0) return (v.im < 0 ? "-" : "") + (Math.abs(v.im) === 1 ? "" : im) + "i";
      return re + (v.im < 0 ? "-" : "+") + (Math.abs(v.im) === 1 ? "" : im) + "i";
    }
    if (isM(v)) return v.mat.map(function (r) { return "[" + r.map(function (x) { return fmtNum(x, st.disp); }).join(" ") + "]"; }).join("\n");
    if (isV(v)) return "[" + v.vec.map(function (x) { return fmtNum(x, st.disp); }).join(" ") + "]";
    return String(v);
  };

  /* ---------- বেস-এন ---------- */
  E.toBase = function (n, base) { n = n | 0; var u = base === 10 ? n : (n >>> 0); var s = base === 10 ? String(n) : u.toString(base).toUpperCase(); return s; };
  E.parseBase = function (s, base) { var v = parseInt(s, base); return isNaN(v) ? 0 : v | 0; };

  /* ---------- পরিসংখ্যান ---------- */
  E.stat1 = function (xs, fs) {
    var n = 0, sx = 0, sx2 = 0, i; fs = fs || xs.map(function () { return 1; });
    for (i = 0; i < xs.length; i++) { n += fs[i]; sx += fs[i] * xs[i]; sx2 += fs[i] * xs[i] * xs[i]; }
    if (!n) throw new MathErr();
    var mean = sx / n, ssd = sx2 - n * mean * mean, sorted = []; for (i = 0; i < xs.length; i++) for (var k = 0; k < fs[i]; k++) sorted.push(xs[i]); sorted.sort(function (a, b) { return a - b; });
    function med(a) { var m = a.length; return m ? (m % 2 ? a[(m - 1) / 2] : (a[m / 2 - 1] + a[m / 2]) / 2) : 0; }
    var h = sorted.length >> 1, lower = sorted.slice(0, h), upper = sorted.slice(sorted.length % 2 ? h + 1 : h);
    return { n: n, mean: r15(mean), sx: r15(sx), sx2: r15(sx2), sigma: r15(Math.sqrt(Math.max(0, ssd / n))), s: n > 1 ? r15(Math.sqrt(Math.max(0, ssd / (n - 1)))) : null, min: sorted[0], max: sorted[sorted.length - 1], q1: med(lower), med: med(sorted), q3: med(upper) };
  };
  E.regress = function (type, xs, ys, fs) {
    fs = fs || xs.map(function () { return 1; });
    var tx, ty;
    switch (type) { case "lin": tx = function (x) { return x; }; ty = function (y) { return y; }; break; case "quad": break; case "ln": tx = Math.log; ty = function (y) { return y; }; break; case "exp": tx = function (x) { return x; }; ty = Math.log; break; case "ab": tx = function (x) { return x; }; ty = Math.log; break; case "pow": tx = Math.log; ty = Math.log; break; case "inv": tx = function (x) { return 1 / x; }; ty = function (y) { return y; }; break; }
    var n = 0, i;
    if (type === "quad") {
      var S = [0, 0, 0, 0, 0], T = [0, 0, 0]; for (i = 0; i < xs.length; i++) { var f = fs[i], x = xs[i], y = ys[i]; n += f; for (var k = 0; k <= 4; k++) S[k] += f * Math.pow(x, k); for (var k2 = 0; k2 <= 2; k2++) T[k2] += f * y * Math.pow(x, k2); }
      var sol = solveLin([[n, S[1], S[2]], [S[1], S[2], S[3]], [S[2], S[3], S[4]]], T); var a = sol[0], b = sol[1], c = sol[2];
      var my = T[0] / n, sst = 0, sse = 0; for (i = 0; i < xs.length; i++) { var yh = a + b * xs[i] + c * xs[i] * xs[i]; sst += fs[i] * Math.pow(ys[i] - my, 2); sse += fs[i] * Math.pow(ys[i] - yh, 2); }
      return { A: a, B: b, C: c, r: null, predict: function (x) { return a + b * x + c * x * x; }, predictX: function (y) { var D = b * b - 4 * c * (a - y); if (D < 0) throw new MathErr(); return [(-b + Math.sqrt(D)) / (2 * c), (-b - Math.sqrt(D)) / (2 * c)]; } };
    }
    var X = xs.map(tx), Y = ys.map(ty), sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (i = 0; i < X.length; i++) { var w = fs[i]; if (!isFinite(X[i]) || !isFinite(Y[i])) throw new MathErr(); n += w; sx += w * X[i]; sy += w * Y[i]; sxx += w * X[i] * X[i]; syy += w * Y[i] * Y[i]; sxy += w * X[i] * Y[i]; }
    var den = n * sxx - sx * sx; if (!den) throw new MathErr();
    var B = (n * sxy - sx * sy) / den, A = (sy - B * sx) / n, rr = (n * sxy - sx * sy) / Math.sqrt(den * (n * syy - sy * sy));
    var out = { r: r15(rr) };
    if (type === "lin") { out.A = A; out.B = B; out.predict = function (x) { return A + B * x; }; out.predictX = function (y) { return (y - A) / B; }; }
    if (type === "ln") { out.A = A; out.B = B; out.predict = function (x) { return A + B * Math.log(x); }; out.predictX = function (y) { return Math.exp((y - A) / B); }; }
    if (type === "exp") { out.A = Math.exp(A); out.B = B; out.predict = function (x) { return out.A * Math.exp(B * x); }; out.predictX = function (y) { return Math.log(y / out.A) / B; }; }
    if (type === "ab") { out.A = Math.exp(A); out.B = Math.exp(B); out.predict = function (x) { return out.A * Math.pow(out.B, x); }; out.predictX = function (y) { return Math.log(y / out.A) / Math.log(out.B); }; }
    if (type === "pow") { out.A = Math.exp(A); out.B = B; out.predict = function (x) { return out.A * Math.pow(x, B); }; out.predictX = function (y) { return Math.pow(y / out.A, 1 / B); }; }
    if (type === "inv") { out.A = A; out.B = B; out.predict = function (x) { return A + B / x; }; out.predictX = function (y) { return B / (y - A); }; }
    out.A = r15(out.A); out.B = r15(out.B); return out;
  };

  /* ---------- সমীকরণ (EQN) ---------- */
  function polyRoots(co) { /* co = [a_n ... a_0]; Durand–Kerner */
    var n = co.length - 1; if (n < 1 || !co[0]) throw new MathErr();
    var a = co.map(function (x) { return x / co[0]; }), roots = [], i, j;
    for (i = 0; i < n; i++) { var ang = 2 * PI * i / n + 0.4, rad = 1 + Math.max.apply(null, a.slice(1).map(Math.abs)); roots.push(C(rad * Math.cos(ang), rad * Math.sin(ang))); }
    function evalp(z) { var r = C(a[0], 0); for (var k = 1; k <= n; k++) r = cadd(cmul(r, z), C(a[k], 0)); return r; }
    for (var it = 0; it < 500; it++) {
      var delta = 0;
      for (i = 0; i < n; i++) { var den = C(1, 0); for (j = 0; j < n; j++) if (j !== i) den = cmul(den, csub(roots[i], roots[j])); var step = cdiv(evalp(roots[i]), den); roots[i] = csub(roots[i], step); delta = Math.max(delta, cabs(step)); }
      if (delta < 1e-15) break;
    }
    return roots.map(function (z) { var re = Math.abs(z.re) < 1e-10 ? 0 : r15(parseFloat(z.re.toPrecision(12))), im = Math.abs(z.im) < 1e-10 ? 0 : r15(parseFloat(z.im.toPrecision(12))); return im === 0 ? re : C(re, im); });
  }
  E.polyRoots = polyRoots;
  E.polyEqn = function (co) {
    if (co.length === 3) { var a = co[0], b = co[1], c = co[2]; if (!a) throw new MathErr(); var D = b * b - 4 * a * c; var out = polyRoots(co); return { roots: out, disc: r15(D) }; }
    return { roots: polyRoots(co) };
  };

  /* ---------- বন্টন (DIST) ---------- */
  E.binPD = function (n, p, x) { if (x < 0 || x > n || p < 0 || p > 1 || n !== Math.floor(n) || x !== Math.floor(x)) throw new MathErr(); if (n <= 1000) { var k = Math.min(x, n - x), c = 1; for (var i = 1; i <= k; i++) c = c * (n - k + i) / i; return r15(c * Math.pow(p, x) * Math.pow(1 - p, n - x)); } return r15(Math.exp(lgam(n + 1) - lgam(x + 1) - lgam(n - x + 1) + x * Math.log(p) + (n - x) * Math.log(1 - p))); };
  E.binCD = function (n, p, x) { var s = 0; for (var i = 0; i <= Math.floor(x); i++) s += E.binPD(n, p, i); return r15(Math.min(1, s)); };
  E.poiPD = function (l, x) { if (l <= 0 || x < 0) throw new MathErr(); return r15(Math.exp(-l + x * Math.log(l) - lgam(x + 1))); };
  E.poiCD = function (l, x) { var s = 0; for (var i = 0; i <= Math.floor(x); i++) s += E.poiPD(l, i); return r15(Math.min(1, s)); };
  E.normPD = function (x, s, m) { if (s <= 0) throw new MathErr(); return r15(Math.exp(-Math.pow((x - m) / s, 2) / 2) / (s * Math.sqrt(2 * PI))); };
  E.normCD = function (lo, hi, s, m) { if (s <= 0) throw new MathErr(); return r15(ncdf((hi - m) / s) - ncdf((lo - m) / s)); };
  E.normInv = function (p, s, m) { if (s <= 0) throw new MathErr(); return r15(m + s * ninv(p)); };

  g.SSCalcEngine = E;
  if (typeof module !== "undefined") module.exports = E;
})(typeof window !== "undefined" ? window : global);
