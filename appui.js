/* সময় সোপান — অ্যাপ-হোম (app.html) */
const CONFIG = { examApi: "https://script.google.com/macros/s/AKfycbygvtuaN4ctf8HcwyvyLULehdGXUq89w2_xurWhcv3JzTnjevFZUtrr1XDlJKMWHTTw/exec" };
(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const BNUM = "০১২৩৪৫৬৭৮৯", bn = n => String(n).replace(/\d/g, d => BNUM[d]);
  const CLS = ["", "প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ", "পঞ্চম", "ষষ্ঠ", "সপ্তম", "অষ্টম", "নবম", "দশম", "একাদশ", "দ্বাদশ", "NU ভর্তি"];
  const COL = ["#2563eb", "#7c3aed", "#db2777", "#0d9488", "#ea580c", "#4f46e5", "#16a34a", "#c026d3", "#0891b2", "#b45309"];
  const FB = { apiKey: "AIzaSyBLomnbyJxvcOHnnM6vnZ7DRkVAcJKK60c", authDomain: "somoy-sopan-website.firebaseapp.com", projectId: "somoy-sopan-website", appId: "1:266843031404:web:b6cfa07f2f36baf2101549" };
  let user = null, exams = [], skew = 0, liveList = [], liveIdx = 0, tokens = 0, showAll = false;

  const get = async (action, extra) => {
    const q = new URLSearchParams(Object.assign({ action: action, _: Math.floor(Date.now() / 20000) }, extra || {}));
    if (user) { try { q.set("idt", await user.getIdToken()); } catch (e) {} }
    const r = await fetch(CONFIG.examApi + "?" + q.toString(), { cache: "no-store" });
    return r.json();
  };
  const openSheet = html => { $("#sheetBody").innerHTML = html; $("#sheet").hidden = false; };
  document.addEventListener("click", e => { if (e.target.closest("[data-close]")) $("#sheet").hidden = true; });

  /* ---------- সাইন-ইন অবস্থা ---------- */
  try {
    firebase.initializeApp(FB);
    firebase.auth().onAuthStateChanged(u => { user = u; paintUser(); load(); });
  } catch (e) { paintUser(); load(); }
  function paintUser() {
    const n = user ? (user.displayName || "শিক্ষার্থী") : "স্বাগতম";
    $("#uName").textContent = n;
    const av = $("#avBtn");
    if (user && user.photoURL) av.innerHTML = '<img alt="" src="' + esc(user.photoURL) + '">'; else av.textContent = user ? n.trim().charAt(0).toUpperCase() : "?";
    $("#tkBox").hidden = !user;
  }

  /* ---------- ডেটা ---------- */
  async function load() {
    try {
      const d = await get("list");
      if (d && d.ok) { exams = d.exams || []; skew = (d.now || Date.now()) - Date.now(); tokens = d.tokens || 0; $("#tkN").textContent = bn(tokens); }
    } catch (e) { exams = []; }
    drawLive(); drawClasses();
  }
  get("banner").then(d => {
    if (!d || !d.on) return; const b = $("#banner"); b.hidden = false;
    b.innerHTML = d.link ? '<a href="' + esc(d.link.charAt(0) === "#" ? "index.html" + d.link : d.link) + '">' + esc(d.text) + "</a>" : esc(d.text);
    if (d.bg) b.style.background = d.bg; if (d.fg) { b.style.color = d.fg; const a = b.querySelector("a"); if (a) a.style.color = d.fg; }
  }).catch(() => {});

  /* ---------- লাইভ পরীক্ষা কার্ড ---------- */
  function now() { return Date.now() + skew; }
  function drawLive() {
    liveList = exams.filter(x => x.status === "live").sort((a, b) => a.end - b.end);
    let tag = "লাইভ চলছে";
    if (!liveList.length) { liveList = exams.filter(x => x.status === "upcoming").sort((a, b) => a.start - b.start); tag = "শীঘ্রই আসছে"; }
    const box = $("#liveInner");
    if (!liveList.length) { box.innerHTML = '<p class="mute">এখন কোনো লাইভ পরীক্ষা নেই।</p><a class="go" href="exams.html#exams">সব পরীক্ষা দেখুন</a>'; $("#liveDots").innerHTML = ""; return; }
    liveIdx = Math.min(liveIdx, liveList.length - 1);
    const x = liveList[liveIdx], live = x.status === "live";
    box.innerHTML = '<div class="live-top"><span class="live-tag"><span class="live-dot"></span>' + esc(live ? "লাইভ চলছে" : tag) + '</span><span class="timer" id="tm">…</span></div>'
      + '<p class="ex-t">' + esc(x.title) + '</p><div class="ex-m"><span>📝 ' + esc(bn(x.count || 0)) + ' টি প্রশ্ন</span><span>⏱ ' + esc(bn(x.dur)) + ' মিনিট</span></div>'
      + '<a class="go" href="exams.html#exams">' + (live ? "পরীক্ষা দিন →" : "বিস্তারিত দেখুন →") + "</a>";
    $("#liveDots").innerHTML = liveList.map((_, i) => '<i class="' + (i === liveIdx ? "on" : "") + '"></i>').join("");
    tick();
  }
  function tick() {
    const el = $("#tm"); if (!el || !liveList.length) return;
    const x = liveList[liveIdx], t = (x.status === "live" ? x.end : x.start) - now();
    if (t <= 0) { el.textContent = "এখনই"; return; }
    const s = Math.floor(t / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60, p = n => String(n).padStart(2, "0");
    el.textContent = (x.status === "live" ? "শেষ হবে: " : "শুরু: ") + bn(h + ":" + p(m) + ":" + p(sec));
  }
  setInterval(tick, 1000);
  setInterval(() => { if (liveList.length > 1) { liveIdx = (liveIdx + 1) % liveList.length; drawLive(); } }, 6000);

  /* ---------- শ্রেণি গ্রিড ---------- */
  function drawClasses() {
    const cnt = {}; exams.forEach(x => (x.classes || []).forEach(c => { cnt[c] = (cnt[c] || 0) + 1; }));
    const order = [9, 10, 11, 12, 8, 7, 6, 5, 4, 3, 13];
    const list = showAll ? order : order.slice(0, 6);
    $("#clsGrid").innerHTML = list.map((c, i) => '<button type="button" class="cc" data-c="' + c + '" style="--c:' + COL[i % COL.length] + '"><span class="ci">' + (c === 13 ? "NU" : bn(c)) + '</span><b>' + esc(c === 13 ? "NU ভর্তি" : CLS[c] + " শ্রেণি") + '</b><small>' + (cnt[c] ? bn(cnt[c]) + "টি পরীক্ষা" : "দেখুন") + "</small></button>").join("");
    $("#moreCls").hidden = showAll; $("#moreCls").onclick = () => { showAll = true; drawClasses(); };
  }
  $("#clsGrid").addEventListener("click", e => {
    const b = e.target.closest("[data-c]"); if (!b) return; const c = +b.dataset.c;
    const ls = exams.filter(x => (x.classes || []).indexOf(c) >= 0 || x.cls === "all");
    const st = { live: "🔴 চলছে", upcoming: "⏳ শীঘ্রই", ended: "✔ শেষ" };
    openSheet("<h3>" + esc(c === 13 ? "NU ভর্তি প্রস্তুতি" : CLS[c] + " শ্রেণির পরীক্ষা") + "</h3>" + (ls.length ? ls.slice(0, 40).map(x => '<a class="row" href="exams.html#exams"><b>' + esc(x.title) + "</b><small>" + esc(st[x.status] || "") + " · " + esc(bn(x.dur)) + " মিনিট" + (x.paid && x.fee ? " · 🪙 পেইড" : "") + "</small></a>").join("") : '<p class="mute">এই শ্রেণির জন্য এখন কোনো পরীক্ষা নেই।</p>') + '<a class="btnx" href="exams.html#exams">সব পরীক্ষা দেখুন</a>');
  });

  /* ---------- নোটিফিকেশন ---------- */
  let notes = [];
  get("notices").then(d => { notes = (d && d.items) || []; const seen = +localStorage.getItem("app_notes_seen") || 0; $("#bellDot").hidden = !(notes.length && notes.length !== seen); }).catch(() => {});
  $("#bell").onclick = () => {
    try { localStorage.setItem("app_notes_seen", String(notes.length)); } catch (e) {} $("#bellDot").hidden = true;
    openSheet("<h3>🔔 নোটিশ ও বিজ্ঞপ্তি</h3>" + (notes.length ? notes.map(n => '<div class="row"><b>' + esc(n.title) + "</b><small>" + esc(n.date) + "</small><p style=\"margin:6px 0 0;white-space:pre-line;font-size:14px\">" + esc(n.body) + "</p></div>").join("") : '<p class="mute">এখন কোনো নোটিশ নেই।</p>'));
  };

  /* ---------- আমি / প্রোফাইল ---------- */
  async function meSheet() {
    if (!user) { openSheet('<h3>👤 আমার অ্যাকাউন্ট</h3><p class="mute">সাইন ইন করলে আপনার ফল, র‍্যাংক ও টোকেন এখানে দেখাবে।</p><a class="btnx" href="exams.html#exams">সাইন ইন করুন</a>'); return; }
    openSheet('<h3>👤 ' + esc(user.displayName || "আমার অ্যাকাউন্ট") + '</h3><p class="mute">লোড হচ্ছে…</p>');
    let h = [];
    try { const d = await get("me"); if (d && d.ok) { h = d.history || []; tokens = d.tokens || 0; $("#tkN").textContent = bn(tokens); } } catch (e) {}
    openSheet('<h3>👤 ' + esc(user.displayName || "আমার অ্যাকাউন্ট") + '</h3><div class="row"><b>🪙 টোকেন: ' + esc(bn(tokens)) + '</b><small>পেইড পরীক্ষা ও রিসোর্সে ব্যবহার হয়</small></div>'
      + "<h3 style=\"font-size:15px;margin-top:14px\">আমার সাম্প্রতিক ফল</h3>"
      + (h.length ? h.slice(0, 6).map(x => '<div class="row"><b>' + esc(x.title) + "</b><small>নম্বর " + esc(bn(x.score)) + "/" + esc(bn(x.total)) + " · র‍্যাংক " + esc(bn(x.rank)) + "/" + esc(bn(x.of)) + "</small></div>").join("") : '<p class="mute">এখনো কোনো পরীক্ষা দেননি।</p>')
      + '<a class="btnx alt" href="routine.html">🗓️ আমার ক্লাস রুটিন</a><a class="btnx alt" href="exams.html#exams">📝 সব ফল ও বিস্তারিত</a><button class="btnx alt" id="outBtn" type="button">লগ আউট</button>');
    const o = $("#outBtn"); if (o) o.onclick = async () => { try { await firebase.auth().signOut(); } catch (e) {} $("#sheet").hidden = true; };
  }
  $("#avBtn").onclick = $("#meBtn").onclick = meSheet;
})();
