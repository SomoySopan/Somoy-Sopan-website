/* ভিজুয়াল ল্যাব — ICT (অতিরিক্ত) */
(function () {
  "use strict";
  var L = window.__lab; if (!L) return;
  var A = L.API, bn = A.bn, esc = A.esc, Stepper = A.Stepper, fld = A.fld;
  var $ = function (s, e) { return (e || document).querySelector(s); };
  function add(id, t, i, d, f) { L.LABS.push({ id: id, s: "ict", t: t, i: i, d: d, f: f }); }
  var BAD = "#ef4444", OK = "#10b981", C2 = "#f0b000";
  var pad8 = function (n) { return ("00000000" + n.toString(2)).slice(-8); };
  var cellRow = function (label, bits, hi, color) {
    var h = '<div style="display:flex;align-items:center;gap:4px;margin:3px 0"><span style="width:62px;font-size:12px;color:#64748b;text-align:right;padding-right:4px">' + label + "</span>";
    for (var i = 0; i < bits.length; i++) h += '<span class="lb-cell' + (i === hi ? " c" : "") + '" style="min-width:30px;padding:4px 2px;font-size:16px;' + (color && bits[i] === "1" ? "color:" + color : "") + '">' + bits[i] + "</span>";
    return h + "</div>";
  };

  add("i_add", "বাইনারি যোগ", "➕", "ডান থেকে বাঁয়ে বিট যোগ ও ক্যারি", function (el) {
    el.innerHTML = '<div class="lb-in">' + fld("প্রথম সংখ্যা (০–১২৭)", '<input id="yA" value="45" inputmode="numeric" style="width:90px">') + fld("দ্বিতীয় সংখ্যা (০–১২৭)", '<input id="yB" value="27" inputmode="numeric" style="width:90px">') + '<button type="button" class="lb-btn g" id="yGo">দেখাও</button></div><div id="yS"></div>';
    var S = Stepper($("#yS", el));
    function go() {
      var a = +$("#yA", el).value, b = +$("#yB", el).value;
      if (!(a >= 0 && a <= 127 && b >= 0 && b <= 127) || a !== Math.floor(a) || b !== Math.floor(b)) return S.load([{ v: "", n: "⚠ ০ থেকে ১২৭-এর মধ্যে দুটি পূর্ণ সংখ্যা দিন।" }]);
      var A8 = pad8(a), B8 = pad8(b), carry = ["0"], sum = [], c = 0, steps = [];
      var carryAt = {}, sumAt = {};
      var draw = function (k, done) {
        var cr = "", sm = ""; for (var i = 0; i < 8; i++) { cr += carryAt[i] !== undefined ? carryAt[i] : "·"; sm += sumAt[i] !== undefined ? sumAt[i] : "·"; }
        var hi = done ? -1 : 7 - k;
        return '<div style="overflow-x:auto">' + cellRow("ক্যারি", cr, hi - 1 >= 0 ? hi - 1 : -1, BAD) + cellRow("A", A8, hi) + cellRow("B", B8, hi) + '<div style="border-top:3px solid #0f172a;margin:4px 0 4px 66px"></div>' + cellRow("যোগফল", sm, hi, OK) + (done ? '<p style="text-align:center;margin-top:6px;font-size:18px;font-weight:700">' + a + " + " + b + " = <span style='color:#059669'>" + (a + b) + "</span></p>" : "") + "</div>";
      };
      steps.push({ v: draw(8, false).replace(/class="lb-cell c"/g, 'class="lb-cell"'), n: "দুটি সংখ্যাকে ৮ বিটে লিখলাম: " + a + " = " + A8 + ", " + b + " = " + B8 + "। ডান দিকের বিট থেকে যোগ শুরু করব।" });
      for (var k = 0; k < 8; k++) {
        var x = +A8[7 - k], y = +B8[7 - k], t = x + y + c, s = t % 2, c2 = t >= 2 ? 1 : 0;
        sumAt[7 - k] = s; carryAt[7 - k - 1] = c2;
        steps.push({ v: draw(k, false), n: "বিট " + (k + 1) + " (ডান থেকে): " + x + " + " + y + (c ? " + ক্যারি " + c : "") + " = <b>" + t + "</b> ⇒ লিখি <b>" + s + "</b>, ক্যারি <b>" + c2 + "</b>।" + (t === 0 ? " (০ + ০ = ০)" : t === 1 ? "" : t === 2 ? " (১ + ১ = ১০ বাইনারিতে)" : " (১ + ১ + ১ = ১১ বাইনারিতে)") });
        c = c2;
      }
      steps.push({ v: draw(0, true), n: "✅ যোগফল = <b>" + pad8(a + b) + "</b> = " + (a + b) + " (দশমিক)।" });
      S.load(steps);
    }
    $("#yGo", el).onclick = go; go(); return S;
  });

  add("i_twos", "২-এর পরিপূরক (ঋণাত্মক সংখ্যা)", "➖", "কম্পিউটার ঋণাত্মক সংখ্যা কীভাবে রাখে", function (el) {
    el.innerHTML = '<div class="lb-in">' + fld("সংখ্যা (−১২৮ থেকে ১২৭)", '<input id="tN" value="-25" inputmode="numeric" style="width:100px">') + '<button type="button" class="lb-btn g" id="tGo">দেখাও</button></div><div id="tS"></div>';
    var S = Stepper($("#tS", el));
    function go() {
      var n = +$("#tN", el).value;
      if (!(n >= -128 && n <= 127) || n !== Math.floor(n) || $("#tN", el).value.trim() === "") return S.load([{ v: "", n: "⚠ −১২৮ থেকে ১২৭-এর মধ্যে একটি পূর্ণ সংখ্যা দিন।" }]);
      if (n >= 0) return S.load([{ v: cellRow("৮-বিট", pad8(n), -1, OK), n: n + " ধনাত্মক (বা শূন্য), তাই সাধারণ বাইনারিই হলো উত্তর: <b>" + pad8(n) + "</b>। বামের প্রথম বিট ০ মানে সংখ্যা ধনাত্মক।" }]);
      var m = -n, pos = pad8(m), inv = pos.split("").map(function (b) { return b === "1" ? "0" : "1"; }).join(""), res = pad8((parseInt(inv, 2) + 1) & 255);
      S.load([
        { v: cellRow(m + " এর", pos, -1), n: "<b>ধাপ ১:</b> ঋণ চিহ্ন বাদ দিয়ে " + m + "-কে ৮ বিটে লিখি: <b>" + pos + "</b>।" },
        { v: cellRow(m + " এর", pos, -1) + cellRow("উল্টানো", inv, -1, BAD), n: "<b>ধাপ ২ (১-এর পরিপূরক):</b> সব বিট উল্টে দিই (০ → ১, ১ → ০): <b>" + inv + "</b>।" },
        { v: cellRow("উল্টানো", inv, -1) + cellRow("+ ১", "00000001", -1) + '<div style="border-top:3px solid #0f172a;margin:4px 0 4px 66px"></div>' + cellRow("ফল", res, -1, OK), n: "<b>ধাপ ৩ (২-এর পরিপূরক):</b> উল্টানো সংখ্যার সাথে <b>১ যোগ</b> করি: " + inv + " + 1 = <b>" + res + "</b>।" },
        { v: cellRow("−" + m, res, -1, OK) + '<p style="text-align:center;margin-top:8px">প্রথম বিট <b>১</b> = ঋণাত্মক সংখ্যা</p>', n: "✅ <b>−" + m + " = " + res + "</b> (২-এর পরিপূরক পদ্ধতিতে ৮ বিট)। যাচাই: " + m + " + (−" + m + ") যোগ করলে ৮ বিটে ফল ০ হয়ে যায়। ৮ বিটে সংখ্যার পাল্লা −১২৮ থেকে +১২৭।" }
      ]);
    }
    $("#tGo", el).onclick = go; go(); return S;
  });

  add("i_stack", "স্ট্যাক ও কিউ", "🥞", "পুশ-পপ (LIFO) ও এনকিউ-ডিকিউ (FIFO)", function (el) {
    var st = [], mode = "stack", msg = "", cnt = 1;
    function draw() {
      var items = st.map(function (v, i) { return '<div class="lb-cell" style="' + (mode === "stack" ? "width:90px;" : "") + (i === (mode === "stack" ? st.length - 1 : 0) ? "border-color:#f0b000;background:#fff7d6;" : "") + '">' + v + "<small>" + (mode === "stack" ? (i === st.length - 1 ? "▲ টপ" : "") : (i === 0 ? "সামনে" : i === st.length - 1 ? "পেছনে" : "")) + "</small></div>"; });
      var view = mode === "stack" ? '<div style="display:flex;flex-direction:column-reverse;align-items:center;gap:4px;min-height:60px;border:3px solid #475569;border-top:none;border-radius:0 0 12px 12px;padding:8px;min-width:120px">' + (items.join("") || '<span style="color:#94a3b8">খালি</span>') + "</div>" : '<div style="display:flex;gap:4px;align-items:center;border:3px solid #475569;border-left:none;border-right:none;padding:10px 6px;min-width:200px;min-height:70px;flex-wrap:wrap">' + (items.join("") || '<span style="color:#94a3b8">খালি</span>') + "</div>";
      el.innerHTML = '<div class="lb-in">' + fld("ধরন", '<select id="kM"><option value="stack"' + (mode === "stack" ? " selected" : "") + '>স্ট্যাক (শেষে ঢোকে, শেষ থেকে বেরোয়)</option><option value="queue"' + (mode === "queue" ? " selected" : "") + ">কিউ (পেছনে ঢোকে, সামনে থেকে বেরোয়)</option></select>") + fld("মান", '<input id="kV" value="' + cnt + '" inputmode="numeric" maxlength="3" style="width:70px">') + '<button type="button" class="lb-btn g" id="kPush">' + (mode === "stack" ? "⬇ পুশ" : "➡ এনকিউ") + '</button><button type="button" class="lb-btn l" id="kPop">' + (mode === "stack" ? "⬆ পপ" : "⬅ ডিকিউ") + '</button><button type="button" class="lb-btn l" id="kClr">🗑 খালি করুন</button></div><div class="lb-view">' + view + '</div><div class="lb-note">' + (msg || (mode === "stack" ? "স্ট্যাক হলো <b>LIFO</b> (Last In First Out): যে সবার শেষে ঢুকেছে সে-ই সবার আগে বেরোয়, যেমন থালার স্তূপ।" : "কিউ হলো <b>FIFO</b> (First In First Out): যে আগে ঢুকেছে সে-ই আগে বেরোয়, যেমন টিকিটের লাইন।")) + "</div>";
      $("#kM", el).onchange = function () { mode = this.value; st = []; msg = ""; draw(); };
      $("#kPush", el).onclick = function () { var v = $("#kV", el).value.trim(); if (!/^\d{1,3}$/.test(v)) { msg = "⚠ ১–৩ অঙ্কের একটি সংখ্যা দিন।"; return draw(); } if (st.length >= 8) { msg = "⚠ <b>" + (mode === "stack" ? "স্ট্যাক ওভারফ্লো" : "কিউ পূর্ণ") + "!</b> জায়গা শেষ (সর্বোচ্চ ৮টি)।"; return draw(); } st.push(+v); cnt = +v + 1; msg = "<b>" + v + "</b> " + (mode === "stack" ? "ওপরে (টপে) পুশ করা হলো।" : "লাইনের পেছনে যোগ হলো (এনকিউ)।"); draw(); };
      $("#kPop", el).onclick = function () { if (!st.length) { msg = "⚠ <b>" + (mode === "stack" ? "স্ট্যাক আন্ডারফ্লো" : "কিউ খালি") + "!</b> বের করার মতো কিছু নেই।"; return draw(); } var x = mode === "stack" ? st.pop() : st.shift(); msg = "<b>" + x + "</b> বেরিয়ে গেল (" + (mode === "stack" ? "টপ থেকে পপ" : "সামনে থেকে ডিকিউ") + ")।"; draw(); };
      $("#kClr", el).onclick = function () { st = []; msg = ""; draw(); };
    }
    draw(); return { stop: function () {} };
  });

  add("i_adder", "হাফ অ্যাডার ও ফুল অ্যাডার", "🔢", "লজিক গেট দিয়ে যোগ: Sum ও Carry", function (el) {
    var a = 0, b = 0, c = 0, full = 0;
    function draw() {
      var x = a ^ b ^ (full ? c : 0), cy = full ? ((a & b) | (c & (a ^ b))) : (a & b), tt = "";
      var combos = full ? [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
      combos.forEach(function (q) { var s = q[0] ^ q[1] ^ (full ? q[2] : 0), k = full ? ((q[0] & q[1]) | (q[2] & (q[0] ^ q[1]))) : (q[0] & q[1]), on = q[0] === a && q[1] === b && (!full || q[2] === c); tt += "<tr" + (on ? ' class="on"' : "") + "><td>" + q[0] + "</td><td>" + q[1] + "</td>" + (full ? "<td>" + q[2] + "</td>" : "") + "<td>" + s + "</td><td>" + k + "</td></tr>"; });
      var sw = function (k, v) { return '<button type="button" class="lb-sw' + (v ? " on" : "") + '" data-s="' + k + '">' + k + "=" + v + "</button>"; };
      el.innerHTML = '<div class="lb-in" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="lb-gt' + (!full ? " on" : "") + '" data-m="0">হাফ অ্যাডার</button><button type="button" class="lb-gt' + (full ? " on" : "") + '" data-m="1">ফুল অ্যাডার</button></div><div style="display:flex;gap:10px;align-items:center;margin-top:8px"><span>ইনপুট:</span>' + sw("A", a) + sw("B", b) + (full ? sw("Cin", c) : "") + "</div></div>" +
        '<div class="lb-view"><div style="font-size:22px;font-weight:800;text-align:center">' + a + " + " + b + (full ? " + " + c : "") + ' = <span style="color:#059669">' + cy + "" + x + '</span><small style="display:block;font-size:13px;font-weight:400;color:#64748b">Carry (ক্যারি) = <b>' + cy + "</b>, Sum (যোগফল) = <b>" + x + "</b></small></div></div>" +
        '<div class="lb-note">' + (full ? "<b>ফুল অ্যাডার:</b> Sum = A ⊕ B ⊕ Cin, Carry = (A·B) + (Cin·(A ⊕ B))। এটি আগের ধাপ থেকে আসা ক্যারিসহ তিনটি বিট যোগ করে। ফুল অ্যাডার জুড়ে জুড়ে বহু-বিটের যোগ হয়।" : "<b>হাফ অ্যাডার:</b> Sum = A ⊕ B (XOR গেট), Carry = A · B (AND গেট)। এটি দুটি বিট যোগ করে, কিন্তু আগের ক্যারি নিতে পারে না।") + '</div><div style="display:flex;justify-content:center;margin-top:12px"><table class="lb-tb"><tr><th>A</th><th>B</th>' + (full ? "<th>Cin</th>" : "") + "<th>Sum</th><th>Carry</th></tr>" + tt + "</table></div>";
    }
    el.onclick = function (e) { var q = e.target.closest("button"); if (!q) return; if (q.dataset.m) full = +q.dataset.m; else if (q.dataset.s === "A") a ^= 1; else if (q.dataset.s === "B") b ^= 1; else if (q.dataset.s === "Cin") c ^= 1; else return; draw(); };
    draw(); return { stop: function () {} };
  });

  if (window.ssLabReady) window.ssLabReady();
})();
