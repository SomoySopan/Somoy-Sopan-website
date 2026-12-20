/* প্রশ্নব্যাংক ও প্রশ্নপত্র — অ্যাডমিন ও শিক্ষক পোর্টাল (শিক্ষার্থীরা কখনো এটি দেখে না) */
(function () {
  "use strict";
  const QT = ["MCQ", "সৃজনশীল", "জ্ঞানমূলক", "অনুধাবন", "সংক্ষিপ্ত"];
  const DF = ["সহজ", "মাঝারি", "কঠিন"];
  const BNUM = "০১২৩৪৫৬৭৮৯";
  const toEn = s => String(s || "").replace(/[০-৯]/g, d => BNUM.indexOf(d));
  const bnn = n => String(n).replace(/\d/g, d => BNUM[d]);
  const LB = ["ক", "খ", "গ", "ঘ"], LE = ["A", "B", "C", "D"];
  const OPT_BN = ["ক", "খ", "গ", "ঘ"];
  let QB = { list: null, tab: "bank", f: { cls: "", subject: "", chapter: "", type: "", status: "", q: "" }, sel: new Set(), pp: null, papers: null, draft: null, pdf: null };
  const isT = () => !!window.TEACH;
  const E = s => esc(s == null ? "" : s);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const chip = (t, c) => `<span class="text-[11px] rounded-full px-2 py-0.5 ${c || "bg-slate-100 text-slate-700"}">${E(t)}</span>`;

  async function load(force) {
    if (QB.list && !force) return true;
    const d = await api({ action: "a_qb_list" });
    if (!d.ok) { failView(d); return false; }
    QB.list = d.list; return true;
  }
  const uniq = (arr) => Array.from(new Set(arr.filter(Boolean))).sort((a, b) => a.localeCompare(b, "bn"));

  window.vQb = async function () {
    if (!(await load(true))) return;
    QB.sel.clear(); render();
  };
  function tabs() {
    const T = [["bank", "📚 ব্যাংক"], ["bulk", "📥 একসাথে যোগ"], ["make", "🖨 প্রশ্নপত্র"], ["saved", "🗂 সংরক্ষিত"]];
    return `<div class="grid grid-cols-4 gap-1 mb-4 text-xs">${T.map(t => `<button type="button" data-qt="${t[0]}" class="py-2 rounded-xl font-semibold ${QB.tab === t[0] ? "bg-brand-700 text-white" : "bg-white border border-slate-200 text-slate-700"}">${t[1]}</button>`).join("")}</div>`;
  }
  function render() {
    const v = $("#view");
    v.innerHTML = tabs() + `<div id="qbBody"></div>`;
    v.onclick = e => { const b = e.target.closest("[data-qt]"); if (b) { QB.tab = b.dataset.qt; render(); } };
    ({ bank: tBank, bulk: tBulk, make: tMake, saved: tSaved }[QB.tab])();
  }

  /* ================= ব্যাংক ================= */
  function filtered() {
    const f = QB.f, q = f.q.toLowerCase();
    return QB.list.filter(x => (!f.cls || x.cls === f.cls) && (!f.subject || x.subject === f.subject) && (!f.chapter || x.chapter === f.chapter) && (!f.type || x.type === f.type) && (!f.status || x.status === f.status) && (!q || (x.text + " " + x.opts.join(" ")).toLowerCase().includes(q)));
  }
  function qCard(x) {
    const sel = QB.sel.has(x.id);
    const body = x.type === "MCQ"
      ? `<div class="grid grid-cols-2 gap-x-3 text-xs text-slate-600 mt-1">${x.opts.map((o, i) => `<span class="${LE[i] === x.ans ? "text-emerald-700 font-semibold" : ""}">${OPT_BN[i]}) ${E(o)}</span>`).join("")}</div>`
      : x.type === "সৃজনশীল" ? `<div class="text-xs text-slate-600 mt-1">${x.parts.map((p, i) => `<p>${LB[i]}. ${E(p.q)} <span class="text-slate-400">(${bnn(p.m)})</span></p>`).join("")}</div>` : "";
    const canEdit = !isT() || x.mine;
    return `<div class="bg-white rounded-2xl border ${sel ? "border-brand-500" : "border-slate-100"} shadow-sm p-3 mb-3">
      <div class="flex items-start gap-2">${!isT() ? `<input type="checkbox" data-sel="${E(x.id)}" class="mt-1 w-5 h-5" ${sel ? "checked" : ""}>` : ""}
      <div class="min-w-0 flex-1"><p class="text-sm leading-snug whitespace-pre-line">${E(x.text.length > 260 ? x.text.slice(0, 260) + "…" : x.text)}</p>${body}
      <div class="flex flex-wrap gap-1 mt-2">${chip(x.type, "bg-brand-50 text-brand-800")}${chip(x.cls)}${chip(x.subject)}${x.chapter ? chip(x.chapter) : ""}${chip(x.diff, x.diff === "কঠিন" ? "bg-red-50 text-red-700" : x.diff === "সহজ" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}${chip(bnn(x.marks) + " নম্বর")}${x.status !== "অনুমোদিত" ? chip("⏳ অনুমোদনের অপেক্ষায়", "bg-amber-100 text-amber-800") : ""}${x.ownerName && !x.mine ? chip("✍ " + x.ownerName) : ""}</div></div>
      ${canEdit ? `<button type="button" data-qe="${E(x.id)}" class="${btnS} !px-3 text-lg shrink-0" aria-label="সম্পাদনা">✏</button>` : ""}</div></div>`;
  }
  function tBank() {
    const L = QB.list, f = QB.f, rows = filtered();
    const pend = L.filter(x => x.status !== "অনুমোদিত").length;
    const o = (arr, cur, ph) => `<option value="">${ph}</option>` + arr.map(a => `<option ${a === cur ? "selected" : ""}>${E(a)}</option>`).join("");
    const chs = uniq(L.filter(x => (!f.cls || x.cls === f.cls) && (!f.subject || x.subject === f.subject)).map(x => x.chapter));
    $("#qbBody").innerHTML = `<button id="qNew" type="button" class="${btnP} w-full mb-3">➕ নতুন প্রশ্ন যোগ</button>
      ${isT() ? `<p class="text-xs text-slate-500 mb-3">আপনার যোগ করা প্রশ্ন মালিকের অনুমোদনের পর বিষয়ের সব শিক্ষক ব্যবহার করতে পারবেন।</p>` : ""}
      <div class="grid grid-cols-2 gap-2 mb-2"><select id="fCls" class="${inp}">${o(uniq(L.map(x => x.cls)), f.cls, "সব শ্রেণি")}</select><select id="fSub" class="${inp}">${o(uniq(L.map(x => x.subject)), f.subject, "সব বিষয়")}</select>
      <select id="fCh" class="${inp}">${o(chs, f.chapter, "সব অধ্যায়")}</select><select id="fTy" class="${inp}">${o(QT, f.type, "সব ধরন")}</select></div>
      <div class="grid grid-cols-2 gap-2 mb-3"><input id="fQ" class="${inp}" placeholder="🔍 খুঁজুন" value="${E(f.q)}">${!isT() ? `<select id="fSt" class="${inp}">${o(["অনুমোদিত", "অপেক্ষায়"], f.status, "সব অবস্থা")}</select>` : "<span></span>"}</div>
      <p class="text-xs text-slate-500 mb-2">মোট ${bnn(rows.length)}টি প্রশ্ন${pend ? ` • ⏳ অপেক্ষায় ${bnn(pend)}টি` : ""}</p>
      ${!isT() && rows.length ? `<div class="flex flex-wrap gap-2 mb-3"><button id="qAll" type="button" class="${btnS}">সব বাছুন</button><button id="qApr" type="button" class="${btnS} text-emerald-700">✅ বাছাইগুলো অনুমোদন</button><button id="qDelS" type="button" class="${btnS} text-red-700">🗑 বাছাইগুলো মুছুন</button></div>` : ""}
      ${rows.slice(0, 80).map(qCard).join("") || card('<p class="text-center text-slate-500 py-6">কোনো প্রশ্ন নেই। "একসাথে যোগ" ট্যাব থেকে অনেক প্রশ্ন একবারে দিতে পারেন।</p>')}
      ${rows.length > 80 ? `<p class="text-center text-xs text-slate-500">প্রথম ৮০টি দেখানো হচ্ছে — ফিল্টার দিয়ে সীমিত করুন।</p>` : ""}`;
    const re = () => { QB.f.cls = $("#fCls").value; QB.f.subject = $("#fSub").value; QB.f.chapter = $("#fCh").value; QB.f.type = $("#fTy").value; QB.f.status = $("#fSt") ? $("#fSt").value : ""; tBank(); };
    ["fCls", "fSub", "fCh", "fTy", "fSt"].forEach(i => { if ($("#" + i)) $("#" + i).onchange = re; });
    $("#fQ").onchange = () => { QB.f.q = $("#fQ").value.trim(); tBank(); };
    $("#qNew").onclick = () => qForm(null);
    const body = $("#qbBody");
    body.onclick = e => {
      const eb = e.target.closest("[data-qe]"); if (eb) return qForm(QB.list.find(x => x.id === eb.dataset.qe));
      const c = e.target.closest("[data-sel]"); if (c) { c.checked ? QB.sel.add(c.dataset.sel) : QB.sel.delete(c.dataset.sel); }
    };
    if ($("#qAll")) $("#qAll").onclick = () => { rows.forEach(x => QB.sel.add(x.id)); tBank(); };
    if ($("#qApr")) $("#qApr").onclick = async () => {
      const ids = [...QB.sel]; if (!ids.length) return toast("আগে প্রশ্ন বাছুন (টিক দিন)", true);
      await apiApr(ids);
    };
    if ($("#qDelS")) $("#qDelS").onclick = async () => {
      const ids = [...QB.sel]; if (!ids.length) return toast("আগে প্রশ্ন বাছুন", true);
      if (!confirm(bnn(ids.length) + "টি প্রশ্ন মুছবেন?")) return;
      const r = await apiPost({ action: "a_qb_del", ids }); if (!r.ok) return toast(r.error || "মোছা যায়নি", true);
      toast("মোছা হয়েছে"); QB.sel.clear(); await load(true); tBank();
    };
  }
  async function apiApr(ids) {
    // ids বড় হলে GET-এ সমস্যা — POST-এ পাঠাই
    const r = await apiPost({ action: "a_qb_approve", ids }); if (!r.ok) return toast(r.error || "হয়নি", true);
    toast("অনুমোদিত ✅"); QB.sel.clear(); await load(true); tBank();
  }

  function qForm(x) {
    const n = !x;
    x = x || { id: "", cls: QB.f.cls || "", subject: QB.f.subject || (isT() && TEACH.subjects[0]) || "", chapter: QB.f.chapter || "", type: "MCQ", text: "", opts: ["", "", "", ""], ans: "A", expl: "", marks: 1, diff: "মাঝারি", parts: [{ q: "", m: 1 }, { q: "", m: 2 }, { q: "", m: 3 }, { q: "", m: 4 }] };
    const parts = x.parts.length ? x.parts : [{ q: "", m: 1 }, { q: "", m: 2 }, { q: "", m: 3 }, { q: "", m: 4 }];
    const opts = [0, 1, 2, 3].map(i => x.opts[i] || "");
    sheet(`<p class="font-bold text-lg text-brand-800 mb-3">${n ? "নতুন প্রশ্ন" : "প্রশ্ন সম্পাদনা"}</p>${clsList}
      <form id="qF" class="grid gap-3" novalidate>
        <div class="grid grid-cols-2 gap-3">${fld("ধরন", `<select id="qT" class="${inp}">${QT.map(t => `<option ${t === x.type ? "selected" : ""}>${t}</option>`).join("")}</select>`)}${fld("কঠিনতা", `<select id="qD" class="${inp}">${DF.map(t => `<option ${t === x.diff ? "selected" : ""}>${t}</option>`).join("")}</select>`)}</div>
        <div class="grid grid-cols-2 gap-3">${fld("শ্রেণি", `<input id="qC" list="clsl" class="${inp}" value="${E(x.cls)}" placeholder="যেমন: নবম-দশম">`)}${fld("বিষয়", isT() ? sel("qS", TEACH.subjects, x.subject || TEACH.subjects[0]) : `<input id="qS" class="${inp}" value="${E(x.subject)}" placeholder="যেমন: পদার্থবিজ্ঞান">`)}</div>
        ${fld("অধ্যায়", `<input id="qCh" class="${inp}" value="${E(x.chapter)}" placeholder="যেমন: অধ্যায় ৪: কাজ, ক্ষমতা ও শক্তি">`, "একই অধ্যায়ের নাম সবসময় একইভাবে লিখুন, না হলে আলাদা অধ্যায় ধরা হবে।")}
        ${fld('<span id="qTxL">প্রশ্ন</span>', `<textarea id="qX" rows="4" maxlength="3000" class="${inp}">${E(x.text)}</textarea>`)}
        <div id="qMc" class="grid gap-2">${opts.map((o, i) => `<div class="flex items-center gap-2"><label class="flex items-center gap-1 shrink-0"><input type="radio" name="qA" value="${LE[i]}" ${x.ans === LE[i] ? "checked" : ""} class="w-5 h-5"><b>${OPT_BN[i]}</b></label><input data-op="${i}" class="${inp}" value="${E(o)}" placeholder="অপশন ${OPT_BN[i]}"></div>`).join("")}<p class="text-xs text-slate-500">সঠিক উত্তরের পাশের গোল বোতামে টিক দিন।</p></div>
        <div id="qCr" class="grid gap-2">${parts.map((p, i) => `<div class="grid grid-cols-[1fr_64px] gap-2"><input data-pq="${i}" class="${inp}" value="${E(p.q)}" placeholder="${LB[i]}. প্রশ্ন"><input data-pm="${i}" type="number" class="${inp}" value="${p.m}" aria-label="নম্বর"></div>`).join("")}</div>
        ${fld("নম্বর", `<input id="qM" type="number" min="0.5" step="0.5" class="${inp}" value="${x.marks}">`)}
        ${fld("ব্যাখ্যা / মডেল উত্তর (ঐচ্ছিক)", `<textarea id="qE" rows="2" maxlength="1000" class="${inp}">${E(x.expl)}</textarea>`)}
        ${errBox()}<button id="qGo" type="submit" class="${btnP}">${isT() ? "জমা দিন (অনুমোদনের পর সবাই পাবে)" : "সংরক্ষণ করুন"}</button>
        ${n ? "" : `<button id="qDel" type="button" class="px-4 py-2.5 rounded-xl border border-red-300 text-red-700 font-semibold">🗑 মুছুন</button>`}
      </form>`);
    const sync = () => { const t = $("#qT").value; $("#qMc").classList.toggle("hidden", t !== "MCQ"); $("#qCr").classList.toggle("hidden", t !== "সৃজনশীল"); $("#qTxL").textContent = t === "সৃজনশীল" ? "উদ্দীপক" : "প্রশ্ন"; };
    $("#qT").onchange = () => { const t = $("#qT").value; if (n) $("#qM").value = t === "সৃজনশীল" ? 10 : t === "MCQ" ? 1 : 2; sync(); }; sync();
    $("#qF").onsubmit = async ev => {
      ev.preventDefault(); const t = $("#qT").value;
      const q = { type: t, diff: $("#qD").value, cls: v$("qC"), subject: v$("qS"), chapter: v$("qCh"), text: $("#qX").value, expl: $("#qE").value, marks: +$("#qM").value };
      if (t === "MCQ") { q.opts = [...document.querySelectorAll("[data-op]")].map(i => i.value.trim()).filter(Boolean); const r = document.querySelector("input[name=qA]:checked"); q.ans = r ? r.value : ""; }
      if (t === "সৃজনশীল") q.parts = [0, 1, 2, 3].map(i => ({ q: document.querySelector(`[data-pq="${i}"]`).value, m: +document.querySelector(`[data-pm="${i}"]`).value }));
      const b = $("#qGo"); b.disabled = true;
      const r = await apiPost({ action: "a_qb_save", id: x.id, q });
      b.disabled = false; if (!r.ok) return showErr(r.error || "সংরক্ষণ হয়নি।");
      toast("সংরক্ষিত ✅"); sheetClose(); await load(true); render();
    };
    if (!n) $("#qDel").onclick = async () => { if (!confirm("এই প্রশ্ন মুছবেন?")) return; const r = await apiPost({ action: "a_qb_del", id: x.id }); if (!r.ok) return showErr(r.error || "মোছা যায়নি।"); toast("মোছা হয়েছে"); sheetClose(); await load(true); render(); };
  }

  /* ================= একসাথে যোগ (পেস্ট + PDF) ================= */
  const AI_PROMPT = `নিচের প্রশ্নগুলোকে ঠিক এই ফরম্যাটে সাজিয়ে দাও (কোনো বাড়তি কথা লিখবে না):

MCQ হলে:
১. প্রশ্ন লেখা?
ক) অপশন ১
খ) অপশন ২
গ) অপশন ৩
ঘ) অপশন ৪
উত্তর: গ
ব্যাখ্যা: (থাকলে)

জ্ঞানমূলক/সংক্ষিপ্ত হলে:
১. প্রশ্ন লেখা?
উত্তর: মডেল উত্তর (থাকলে)

সৃজনশীল হলে:
১. উদ্দীপক: উদ্দীপকের পুরো লেখা
ক. প্রথম প্রশ্ন (১)
খ. দ্বিতীয় প্রশ্ন (২)
গ. তৃতীয় প্রশ্ন (৩)
ঘ. চতুর্থ প্রশ্ন (৪)

প্রতিটি প্রশ্নের মাঝে একটি ফাঁকা লাইন রাখবে।`;
  const SAMPLE = `১. কোনটি কাজের একক?
ক) ওয়াট
খ) জুল
গ) নিউটন
ঘ) প্যাসকেল
উত্তর: খ
ব্যাখ্যা: কাজের SI একক জুল (J)।

২. ক্ষমতার SI একক কোনটি?
ক) জুল
খ) নিউটন
গ) ওয়াট
ঘ) হার্টজ
উত্তর: গ

৩. কাজ = ?
ক) বল × সরণ
খ) বল ÷ সরণ
গ) ভর × বেগ
ঘ) ভর ÷ আয়তন
উত্তর: ক

৪. গতিশক্তির সূত্র কোনটি?
ক) mgh
খ) ½mv²
গ) Fs
ঘ) mv
উত্তর: খ

৫. ১ অশ্বক্ষমতা (hp) প্রায় কত ওয়াট?
ক) ৭৪৬
খ) ৭৬৪
গ) ১০০০
ঘ) ৫০০
উত্তর: ক

৬. কাজ কাকে বলে?
উত্তর: কোনো বস্তুর ওপর বল প্রয়োগ করে যদি বলের দিকে বস্তুর সরণ ঘটে, তবে বল ও সরণের গুণফলকে কাজ বলে।

৭. ক্ষমতা কী?
উত্তর: কাজ করার হারকে ক্ষমতা বলে।

৮. উদ্দীপক: ২ কেজি ভরের একটি বস্তুকে ১০ মিটার উচ্চতা থেকে ছেড়ে দেওয়া হলো। (g = ১০ m/s²)
ক. স্থিতিশক্তি কাকে বলে? (১)
খ. কাজ ও শক্তির মধ্যে সম্পর্ক ব্যাখ্যা করো। (২)
গ. ভূমিতে পৌঁছানোর ঠিক আগে বস্তুটির গতিশক্তি নির্ণয় করো। (৩)
ঘ. বস্তুটির শক্তির রূপান্তর বিশ্লেষণ করো। (৪)`;

  function parseText(raw, kind) {
    const lines = String(raw || "").replace(/\r/g, "").split("\n");
    const blocks = []; let cur = null;
    const startRe = /^\s*(?:প্রশ্ন\s*)?([০-৯0-9]{1,3})\s*[.)।:\-]\s*(.*)$/;
    lines.forEach(ln => {
      if (kind !== "MCQ" || true) {
        const m = ln.match(startRe);
        // MCQ-তে "ক) ..." অপশন লাইন নম্বর নয়; নম্বর দিয়ে শুরু হলেই নতুন প্রশ্ন
        if (m) { cur = [m[2]]; blocks.push(cur); return; }
      }
      if (!ln.trim()) { if (cur && cur.length && kind === "ST") { } return; }
      if (!cur) { cur = [ln]; blocks.push(cur); return; }
      cur.push(ln);
    });
    const out = [];
    blocks.forEach(bl => {
      const full = bl.join("\n").trim(); if (!full) return;
      const ansM = full.match(/(?:^|\n)\s*(?:উত্তর|উঃ|Ans(?:wer)?)\s*[:：\-]\s*([^\n]*)/i);
      const exM = full.match(/(?:^|\n)\s*ব্যাখ্যা\s*[:：\-]\s*([\s\S]*?)(?=\n\s*(?:উত্তর|ক\s*[.)]|খ\s*[.)])|$)/);
      let body = full.replace(/(?:^|\n)\s*(?:উত্তর|উঃ|Ans(?:wer)?)\s*[:：\-][^\n]*/ig, "").replace(/(?:^|\n)\s*ব্যাখ্যা\s*[:：\-][\s\S]*$/, "").trim();
      if (kind === "সৃজনশীল") {
        body = body.replace(/^\s*উদ্দীপক\s*[:：\-]?\s*/, "");
        const pm = body.match(/(?:^|\n)\s*ক\s*[.)]\s*/);
        if (!pm) return;
        const stim = body.slice(0, pm.index).trim(), rest = body.slice(pm.index);
        const ps = []; const re = /(?:^|\n)\s*([কখগঘ])\s*[.)]\s*([^\n]*(?:\n(?!\s*[কখগঘ]\s*[.)])[^\n]*)*)/g; let m;
        while ((m = re.exec(rest))) { let t = m[2].trim(), mk = 0; const mm = t.match(/[\(（]\s*([০-৯0-9]+)\s*[\)）]\s*$/); if (mm) { mk = +toEn(mm[1]); t = t.replace(/[\(（][^)）]*[\)）]\s*$/, "").trim(); } ps.push({ q: t, m: mk || [1, 2, 3, 4][ps.length] }); }
        if (ps.length < 4) return;
        out.push({ type: "সৃজনশীল", text: stim, parts: ps.slice(0, 4), marks: 10, expl: "", ans: "", opts: [] });
        return;
      }
      if (kind === "MCQ") {
        if (/^\s*উদ্দীপক/.test(body)) return;
        const om = body.match(/(?:^|\n|\s)([কখগঘ]|[A-Da-d])\s*[.)]\s/);
        if (!om) return;
        const idx = body.search(/(?:^|\n|\s)([কখগঘ]|[A-Da-d])\s*[.)]\s/);
        const stem = body.slice(0, idx).trim(), optTxt = body.slice(idx);
        const parts = optTxt.split(/(?:^|\n|\s)(?=(?:[কখগঘ]|[A-Da-d])\s*[.)]\s)/).map(s => s.replace(/^\s*(?:[কখগঘ]|[A-Da-d])\s*[.)]\s*/, "").trim()).filter(Boolean);
        if (parts.length < 2) return;
        let a = ansM ? ansM[1].trim() : ""; let ai = "কখগঘ".indexOf(a.charAt(0)); if (ai < 0) ai = "ABCDabcd".indexOf(a.charAt(0)) % 4; if (!/^[কখগঘA-Da-d]/.test(a)) ai = -1;
        out.push({ type: "MCQ", text: stem, opts: parts.slice(0, 4), ans: ai >= 0 ? LE[ai] : "", expl: exM ? exM[1].trim() : "", marks: 1, parts: [] });
        return;
      }
      out.push({ type: kind, text: body, opts: [], ans: "", expl: ansM ? ansM[1].trim() + (exM ? "\n" + exM[1].trim() : "") : (exM ? exM[1].trim() : ""), marks: kind === "সংক্ষিপ্ত" ? 3 : 2, parts: [] });
    });
    return out;
  }
  let BU = [];   // পার্স করা প্রশ্ন
  function tBulk() {
    const L = QB.list;
    $("#qbBody").innerHTML = `${card(`${h3("📥 একসাথে অনেক প্রশ্ন যোগ")}
      <p class="text-xs text-slate-600 mb-3">নিচের ঘরে প্রশ্ন পেস্ট করুন বা PDF থেকে লেখা টেনে আনুন। তারপর "বিশ্লেষণ" চেপে দেখে নিয়ে ব্যাংকে যোগ করুন। ${isT() ? "যোগ করা প্রশ্ন মালিকের অনুমোদনের পর সবাই পাবে।" : "অ্যাডমিনের যোগ করা প্রশ্ন সরাসরি অনুমোদিত হয়।"}</p>
      <div class="grid grid-cols-2 gap-2 mb-2">${fld("শ্রেণি", `<input id="bC" list="clsl" class="${inp}" placeholder="যেমন: নবম-দশম" value="${E(QB.f.cls)}">`)}${fld("বিষয়", isT() ? sel("bS", TEACH.subjects, TEACH.subjects[0]) : `<input id="bS" class="${inp}" value="${E(QB.f.subject)}" placeholder="পদার্থবিজ্ঞান">`)}</div>
      ${fld("অধ্যায়", `<input id="bCh" class="${inp}" placeholder="যেমন: অধ্যায় ৪: কাজ, ক্ষমতা ও শক্তি" value="${E(QB.f.chapter)}">`)}
      <div class="grid grid-cols-2 gap-2 mt-2">${fld("এই লেখায় কী ধরনের প্রশ্ন?", `<select id="bT" class="${inp}"><option>MCQ</option><option>সৃজনশীল</option><option>জ্ঞানমূলক</option><option>অনুধাবন</option><option>সংক্ষিপ্ত</option></select>`)}${fld("কঠিনতা", `<select id="bD" class="${inp}">${DF.map(d => `<option ${d === "মাঝারি" ? "selected" : ""}>${d}</option>`).join("")}</select>`)}</div>
      <div class="rounded-xl border border-violet-200 bg-violet-50/50 p-3 grid gap-2 mt-3"><p class="text-sm font-medium">📄 PDF থেকে লেখা টানুন (সিলেক্ট করা যায় এমন PDF)</p>
        <input id="bPdf" type="file" accept="application/pdf" class="text-sm"><div class="grid grid-cols-2 gap-2"><input id="bP1" type="number" min="1" class="${inp}" placeholder="শুরুর পৃষ্ঠা"><input id="bP2" type="number" min="1" class="${inp}" placeholder="শেষ পৃষ্ঠা"></div>
        <button id="bPdfGo" type="button" class="${btnS}">PDF থেকে লেখা বের করুন</button>
        <p id="bPdfNote" class="text-xs text-slate-500">ফাইল আপনার ফোনেই পড়া হয়, সার্ভারে যায় না। এক-দুইশো পৃষ্ঠার বড় ফাইলে ১০–২০ পৃষ্ঠা করে নিন। ছবি-স্ক্যান বা পুরনো ফন্টের PDF-এ বাংলা এলোমেলো আসতে পারে — তখন নিচের AI প্রম্পট ব্যবহার করুন।</p></div>
      ${fld("প্রশ্নের লেখা", `<textarea id="bTx" rows="10" class="${inp} font-mono text-sm" placeholder="১. প্রশ্ন?&#10;ক) ...&#10;খ) ...&#10;গ) ...&#10;ঘ) ...&#10;উত্তর: গ"></textarea>`)}
      <div class="flex flex-wrap gap-2 mt-2"><button id="bAnal" type="button" class="${btnP}">🔍 বিশ্লেষণ করুন</button><button id="bSamp" type="button" class="${btnS}">নমুনা (পদার্থ অধ্যায় ৪)</button><button id="bAi" type="button" class="${btnS}">🤖 AI প্রম্পট কপি</button></div>`)}
      <div id="bRes"></div>`;
    $("#bAi").onclick = async () => { try { await navigator.clipboard.writeText(AI_PROMPT); toast("কপি হয়েছে — AI-তে পেস্ট করে নিচে আপনার প্রশ্নগুলো দিন"); } catch (e) { sheet(`<p class="font-bold mb-2">AI প্রম্পট (কপি করুন)</p><textarea rows="14" class="${inp} text-sm" readonly>${E(AI_PROMPT)}</textarea>`); } };
    $("#bSamp").onclick = () => { $("#bTx").value = SAMPLE; $("#bCh").value = "অধ্যায় ৪: কাজ, ক্ষমতা ও শক্তি"; $("#bS").value = isT() ? TEACH.subjects[0] : "পদার্থবিজ্ঞান"; $("#bC").value = "নবম-দশম"; toast("নমুনা বসেছে — MCQ ধরনে বিশ্লেষণ করুন, তারপর বাকিগুলো (জ্ঞানমূলক/সৃজনশীল) আলাদা ধরনে দিন"); };
    $("#bAnal").onclick = () => {
      const kind = $("#bT").value; BU = parseText($("#bTx").value, kind);
      if (!BU.length) { $("#bRes").innerHTML = card('<p class="text-sm text-red-700">কোনো প্রশ্ন বোঝা যায়নি। প্রতিটি প্রশ্ন "১." নম্বর দিয়ে শুরু করুন এবং ধরন ঠিক বাছুন।</p>'); return; }
      showBU(kind);
    };
    $("#bPdfGo").onclick = pdfExtract;
  }
  function showBU(kind) {
    const miss = BU.filter(x => x.type === "MCQ" && !x.ans).length;
    $("#bRes").innerHTML = card(`${h3("বিশ্লেষণ: " + bnn(BU.length) + "টি প্রশ্ন পাওয়া গেছে")}${miss ? `<p class="text-xs text-amber-700 mb-2">⚠ ${bnn(miss)}টি MCQ-তে উত্তর নেই — নিচে উত্তর বেছে দিন।</p>` : ""}
      ${BU.map((x, i) => `<div class="border border-slate-100 rounded-xl p-2 mb-2 text-sm"><div class="flex justify-between gap-2"><p class="whitespace-pre-line flex-1">${bnn(i + 1)}. ${E(x.text.slice(0, 200))}</p><button type="button" data-bx="${i}" class="text-red-600 text-lg shrink-0" aria-label="বাদ দিন">✕</button></div>
        ${x.type === "MCQ" ? `<div class="grid grid-cols-2 gap-x-2 text-xs text-slate-600 mt-1">${x.opts.map((o, k) => `<span>${OPT_BN[k]}) ${E(o)}</span>`).join("")}</div><label class="text-xs mt-1 block">উত্তর: <select data-ba="${i}" class="rounded border border-slate-300 px-1"><option value="">—</option>${x.opts.map((o, k) => `<option value="${LE[k]}" ${x.ans === LE[k] ? "selected" : ""}>${OPT_BN[k]}</option>`).join("")}</select></label>` : ""}
        ${x.type === "সৃজনশীল" ? `<div class="text-xs text-slate-600 mt-1">${x.parts.map((p, k) => `<p>${LB[k]}. ${E(p.q)} (${bnn(p.m)})</p>`).join("")}</div>` : ""}</div>`).join("")}
      ${errBox()}<button id="bAdd" type="button" class="${btnP} w-full">✅ ব্যাংকে যোগ করুন</button>`);
    $("#bRes").onclick = e => { const b = e.target.closest("[data-bx]"); if (b) { BU.splice(+b.dataset.bx, 1); showBU(kind); } };
    $("#bRes").onchange = e => { const s = e.target.closest("[data-ba]"); if (s) BU[+s.dataset.ba].ans = s.value; };
    $("#bAdd").onclick = async () => {
      const sub = v$("bS"), cls = v$("bC"), ch = v$("bCh"), df = $("#bD").value;
      if (!sub) return showErr("বিষয় লিখুন।"); if (!cls) return showErr("শ্রেণি লিখুন।");
      if (BU.some(x => x.type === "MCQ" && !x.ans)) return showErr("সব MCQ-তে সঠিক উত্তর বেছে দিন।");
      const b = $("#bAdd"); b.disabled = true; b.textContent = "যোগ হচ্ছে…";
      let added = 0, bad = 0;
      for (let i = 0; i < BU.length; i += 80) {
        const chunk = BU.slice(i, i + 80).map(x => Object.assign({}, x, { cls, subject: sub, chapter: ch, diff: df }));
        const r = await apiPost({ action: "a_qb_bulk", qs: chunk });
        if (!r.ok) { b.disabled = false; b.textContent = "✅ ব্যাংকে যোগ করুন"; return showErr((r.error || "যোগ হয়নি।") + (added ? " (" + bnn(added) + "টি আগেই যোগ হয়েছে)" : "")); }
        added += r.added; bad += r.bad;
      }
      toast(bnn(added) + "টি যোগ হয়েছে" + (bad ? ", " + bnn(bad) + "টি বাদ" : "") + (isT() ? " — অনুমোদনের অপেক্ষায়" : "")); BU = []; $("#bTx").value = ""; await load(true); QB.f = { cls: "", subject: "", chapter: "", type: "", status: "", q: "" }; QB.tab = "bank"; render();
    };
  }
  async function loadPdfJs() {
    if (window.pdfjsLib) return window.pdfjsLib;
    await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = res; s.onerror = () => rej(new Error("pdf.js লোড হয়নি")); document.head.appendChild(s); });
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    return window.pdfjsLib;
  }
  async function pdfExtract() {
    const f = $("#bPdf").files[0], note = $("#bPdfNote"); if (!f) return toast("আগে PDF বাছুন", true);
    note.textContent = "পড়া হচ্ছে… একটু অপেক্ষা করুন।";
    try {
      const lib = await loadPdfJs(); const buf = await f.arrayBuffer(); const doc = await lib.getDocument({ data: buf }).promise;
      const a = Math.max(1, +$("#bP1").value || 1), z = Math.min(doc.numPages, +$("#bP2").value || Math.min(doc.numPages, a + 19));
      let txt = "";
      for (let p = a; p <= z; p++) {
        const pg = await doc.getPage(p), tc = await pg.getTextContent(); let y = null, line = "";
        tc.items.forEach(it => { const yy = Math.round(it.transform[5]); if (y !== null && Math.abs(yy - y) > 3) { txt += line.trim() + "\n"; line = ""; } y = yy; line += it.str + (it.hasEOL ? "\n" : " "); });
        txt += line.trim() + "\n\n";
        note.textContent = "পড়া হচ্ছে… পৃষ্ঠা " + bnn(p) + "/" + bnn(z);
      }
      $("#bTx").value = txt.trim();
      const bn_ = (txt.match(/[\u0980-\u09FF]/g) || []).length;
      note.textContent = `✅ পৃষ্ঠা ${bnn(a)}–${bnn(z)} (মোট ${bnn(doc.numPages)}) থেকে লেখা এসেছে। ${txt.trim().length < 50 ? "⚠ প্রায় কোনো লেখা পাওয়া যায়নি — এটি স্ক্যান করা ছবির PDF হতে পারে।" : bn_ < 20 ? "⚠ বাংলা অক্ষর কম — ফন্টের কারণে লেখা এলোমেলো হতে পারে।" : "লেখা ঠিক করে নিয়ে ধরন বেছে বিশ্লেষণ করুন।"}`;
    } catch (e) { note.textContent = "❌ PDF পড়া যায়নি: " + (e.message || e); }
  }

  /* ================= প্রশ্নপত্র বানান ================= */
  function tMake() {
    const L = QB.list.filter(x => x.status === "অনুমোদিত" || x.mine);
    const D = QB.draft || (QB.draft = { title: "", exam: "মডেল টেস্ট", cls: "", subject: "", chapters: [], time: "১ ঘণ্টা", secs: [{ type: "MCQ", n: 10, m: 1 }, { type: "জ্ঞানমূলক", n: 5, m: 1 }, { type: "সৃজনশীল", n: 2, m: 10 }], mix: "random", noRepeat: true, sets: 1, key: true, picked: null, inst: "" });
    const clsV = uniq(L.map(x => x.cls)), subV = uniq(L.filter(x => !D.cls || x.cls === D.cls).map(x => x.subject));
    const chV = uniq(L.filter(x => (!D.cls || x.cls === D.cls) && (!D.subject || x.subject === D.subject)).map(x => x.chapter));
    const cnt = (type) => L.filter(x => x.type === type && (!D.cls || x.cls === D.cls) && (!D.subject || x.subject === D.subject) && (!D.chapters.length || D.chapters.includes(x.chapter))).length;
    $("#qbBody").innerHTML = card(`${h3("🖨 প্রশ্নপত্র বানান")}
      ${fld("✍ এক লাইনে নির্দেশ (ঐচ্ছিক)", `<div class="flex gap-2"><input id="mI" class="${inp}" value="${E(D.inst)}" placeholder="যেমন: ১০টি MCQ, ৫টি জ্ঞানমূলক, ২টি সৃজনশীল, অধ্যায় ৪, সহজ"><button id="mIGo" type="button" class="${btnS}">বসান</button></div>`, "লিখে 'বসান' চাপলে নিচের ঘরগুলো নিজে ভরে যাবে।")}
      <div class="grid grid-cols-2 gap-2 mt-2">${fld("শ্রেণি", `<select id="mC" class="${inp}"><option value="">সব</option>${clsV.map(c => `<option ${c === D.cls ? "selected" : ""}>${E(c)}</option>`).join("")}</select>`)}${fld("বিষয়", `<select id="mS" class="${inp}"><option value="">সব</option>${subV.map(c => `<option ${c === D.subject ? "selected" : ""}>${E(c)}</option>`).join("")}</select>`)}</div>
      ${fld("অধ্যায় (একাধিক টিক দিন; কিছু না দিলে সব)", `<div class="grid gap-1 max-h-40 overflow-auto border border-slate-200 rounded-xl p-2">${chV.map(c => `<label class="flex items-center gap-2 text-sm"><input type="checkbox" data-mch="${E(c)}" ${D.chapters.includes(c) ? "checked" : ""} class="w-4 h-4">${E(c)}</label>`).join("") || '<span class="text-xs text-slate-500">ব্যাংকে অধ্যায় নেই</span>'}</div>`)}
      <p class="text-sm font-medium mt-3 mb-1">কোন ধরনের কয়টি, কত নম্বর করে?</p>
      <div class="grid gap-2" id="mSecs">${D.secs.map((s, i) => `<div class="grid grid-cols-[1fr_58px_58px_28px] gap-1 items-center"><select data-st="${i}" class="${inp}">${QT.map(t => `<option ${t === s.type ? "selected" : ""}>${t}</option>`).join("")}</select><input data-sn="${i}" type="number" min="0" class="${inp} !px-2" value="${s.n}" aria-label="সংখ্যা"><input data-sm="${i}" type="number" min="0.5" step="0.5" class="${inp} !px-2" value="${s.m}" aria-label="নম্বর"><button type="button" data-sx="${i}" class="text-red-600">✕</button></div>`).join("")}</div>
      <p class="text-[11px] text-slate-500">(ধরন · সংখ্যা · প্রতিটির নম্বর) — ব্যাংকে এখন আছে: ${QT.map(t => `${t} ${bnn(cnt(t))}`).join(", ")}</p>
      <button id="mAdd" type="button" class="${btnS} mt-1">➕ আরেক ধরন</button>
      <div class="grid grid-cols-2 gap-2 mt-3">${fld("কঠিনতা", `<select id="mX" class="${inp}">${[["random", "মিশ্র (র‍্যান্ডম)"], ["easy", "সহজ বেশি"], ["hard", "কঠিন বেশি"]].map(o => `<option value="${o[0]}" ${D.mix === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select>`)}${fld("সেট", `<select id="mSet" class="${inp}"><option value="1">১টি সেট</option><option value="2" ${D.sets == 2 ? "selected" : ""}>২টি (ক ও খ সেট)</option></select>`)}</div>
      <label class="flex items-center gap-2 text-sm mt-2"><input id="mNr" type="checkbox" ${D.noRepeat ? "checked" : ""} class="w-4 h-4">আগের সংরক্ষিত প্রশ্নপত্রে ব্যবহৃত প্রশ্ন বাদ দাও</label>
      <label class="flex items-center gap-2 text-sm mt-1"><input id="mKey" type="checkbox" ${D.key ? "checked" : ""} class="w-4 h-4">শেষে উত্তরপত্র পাতা যোগ করো</label>
      <p class="text-sm font-medium mt-3 mb-1">প্রশ্নপত্রের মাথায় যা থাকবে</p>
      <div class="grid grid-cols-2 gap-2"><input id="mT" class="${inp}" placeholder="পরীক্ষার নাম" value="${E(D.exam)}"><input id="mTm" class="${inp}" placeholder="সময়" value="${E(D.time)}"></div>
      ${errBox()}<button id="mGo" type="button" class="${btnP} w-full mt-3">🎲 প্রশ্নপত্র তৈরি করুন</button>`) + `<div id="mOut"></div>`;
    const grab = () => {
      D.cls = $("#mC").value; D.subject = $("#mS").value; D.mix = $("#mX").value; D.sets = +$("#mSet").value; D.noRepeat = $("#mNr").checked; D.key = $("#mKey").checked; D.exam = $("#mT").value; D.time = $("#mTm").value; D.inst = $("#mI").value;
      D.chapters = [...document.querySelectorAll("[data-mch]")].filter(c => c.checked).map(c => c.dataset.mch);
      D.secs = D.secs.map((s, i) => ({ type: document.querySelector(`[data-st="${i}"]`).value, n: +document.querySelector(`[data-sn="${i}"]`).value || 0, m: +document.querySelector(`[data-sm="${i}"]`).value || 1 }));
    };
    $("#mC").onchange = () => { grab(); D.subject = ""; D.chapters = []; tMake(); };
    $("#mS").onchange = () => { grab(); D.chapters = []; tMake(); };
    $("#mAdd").onclick = () => { grab(); D.secs.push({ type: "MCQ", n: 5, m: 1 }); tMake(); };
    $("#mSecs").onclick = e => { const b = e.target.closest("[data-sx]"); if (b) { grab(); D.secs.splice(+b.dataset.sx, 1); tMake(); } };
    $("#mIGo").onclick = () => { grab(); instr(D, chV); tMake(); toast("নির্দেশ অনুযায়ী ঘর ভরেছে — দেখে নিন"); };
    $("#mGo").onclick = async () => { grab(); await generate(D, L); };
    if (D.picked) renderOut(D);
  }
  function instr(D, chV) {
    const t = toEn(D.inst), secs = [];
    const map = [["MCQ", /(\d+)\s*(?:টি|টা)?\s*(?:mcq|এমসিকিউ|বহুনির্বাচনি)/i], ["জ্ঞানমূলক", /(\d+)\s*(?:টি|টা)?\s*জ্ঞানমূলক/], ["অনুধাবন", /(\d+)\s*(?:টি|টা)?\s*অনুধাবন/], ["সংক্ষিপ্ত", /(\d+)\s*(?:টি|টা)?\s*সংক্ষিপ্ত/], ["সৃজনশীল", /(\d+)\s*(?:টি|টা)?\s*সৃজনশীল/]];
    map.forEach(([ty, re]) => { const m = t.match(re); if (m) secs.push({ type: ty, n: +m[1], m: ty === "সৃজনশীল" ? 10 : ty === "MCQ" ? 1 : ty === "সংক্ষিপ্ত" ? 3 : 2 }); });
    if (secs.length) D.secs = secs;
    if (/সহজ/.test(t)) D.mix = "easy"; else if (/কঠিন/.test(t)) D.mix = "hard"; else if (/মিশ্র|র‍্যান্ডম|random/i.test(t)) D.mix = "random";
    const nums = [...t.matchAll(/অধ্যায়\s*([\d,\sও\-]+)/g)].flatMap(m => (m[1].match(/\d+/g) || []));
    if (nums.length) { const pick = chV.filter(c => nums.some(n => new RegExp("(^|[^\\d])" + n + "([^\\d]|$)").test(toEn(c)))); if (pick.length) D.chapters = pick; }
  }
  function usedIds() { const s = new Set(); (QB.papers || []).forEach(p => (p.data.ids || []).forEach(i => s.add(i))); return s; }
  async function generate(D, L) {
    const err = m => showErr(m);
    if (!D.secs.length || D.secs.every(s => !s.n)) return err("অন্তত একটি ধরনের সংখ্যা দিন।");
    if (D.noRepeat && !QB.papers) { const r = await api({ action: "a_pp_list" }); QB.papers = r.ok ? r.list : []; }
    const used = D.noRepeat ? usedIds() : new Set();
    const pool = L.filter(x => (!D.cls || x.cls === D.cls) && (!D.subject || x.subject === D.subject) && (!D.chapters.length || D.chapters.includes(x.chapter)));
    const w = d => D.mix === "easy" ? { "সহজ": 3, "মাঝারি": 2, "কঠিন": 1 }[d] : D.mix === "hard" ? { "সহজ": 1, "মাঝারি": 2, "কঠিন": 3 }[d] : 1;
    const wpick = (arr, n) => { const out = [], a = arr.slice(); while (out.length < n && a.length) { const tot = a.reduce((s, x) => s + w(x.diff), 0); let r = Math.random() * tot, k = 0; for (; k < a.length; k++) { r -= w(a[k].diff); if (r <= 0) break; } out.push(a.splice(Math.min(k, a.length - 1), 1)[0]); } return out; };
    const sets = []; const short = [];
    for (let s = 0; s < D.sets; s++) {
      const taken = new Set(sets.flat().map(x => x.id)), picked = [];
      D.secs.forEach((sec, si) => {
        if (!sec.n) return;
        let c = pool.filter(x => x.type === sec.type && !taken.has(x.id) && !picked.some(p => p.q.id === x.id));
        let fresh = c.filter(x => !used.has(x.id)); if (fresh.length >= sec.n) c = fresh; else if (fresh.length) c = fresh.concat(c.filter(x => used.has(x.id)));
        const got = wpick(c, sec.n); if (got.length < sec.n && s === 0) short.push(sec.type + " (" + bnn(got.length) + "/" + bnn(sec.n) + ")");
        got.forEach(q => picked.push({ q, sec: si, m: sec.m }));
      });
      sets.push(picked);
    }
    if (!sets[0].length) return err("এই বাছাইয়ে কোনো প্রশ্ন নেই। শ্রেণি/বিষয়/অধ্যায় বদলে দেখুন।");
    D.picked = sets; D.short = short; renderOut(D);
    if (short.length) toast("ব্যাংকে যথেষ্ট প্রশ্ন নেই: " + short.join(", "), true);
  }
  function renderOut(D) {
    const sets = D.picked, name = i => D.sets > 1 ? (i ? "খ" : "ক") + " সেট" : "";
    $("#mOut").innerHTML = sets.map((set, si) => card(`${h3("পূর্বরূপ " + (name(si) ? "— " + name(si) : ""))}
      ${D.secs.map((sec, k) => { const items = set.map((p, ix) => ({ p, ix })).filter(o => o.p.sec === k); if (!items.length) return ""; return `<p class="text-xs font-semibold text-brand-700 mt-2">${E(sec.type)} (${bnn(items.length)} × ${bnn(sec.m)} = ${bnn(items.length * sec.m)})</p>` + items.map((o, j) => `<div class="flex gap-2 items-start border-b border-slate-100 py-1.5 text-sm"><span class="text-slate-500">${bnn(j + 1)}.</span><span class="flex-1 whitespace-pre-line">${E(o.p.q.text.slice(0, 150))}</span><button type="button" data-sw="${si}:${o.ix}" class="text-base" title="অন্য প্রশ্ন">🔄</button><button type="button" data-rm="${si}:${o.ix}" class="text-red-600" title="বাদ">✕</button></div>`).join(""); }).join("")}
      <p class="text-xs text-slate-500 mt-2">মোট নম্বর: ${bnn(set.reduce((s, p) => s + p.m, 0))}</p>`)).join("") +
      `<div class="grid grid-cols-2 gap-2 mb-4"><button id="oPrint" type="button" class="${btnP}">🖨 PDF / প্রিন্ট</button><button id="oSave" type="button" class="${btnS}">💾 সংরক্ষণ</button></div>`;
    $("#mOut").onclick = e => {
      const sw = e.target.closest("[data-sw]"), rm = e.target.closest("[data-rm]");
      if (rm) { const [s, i] = rm.dataset.rm.split(":").map(Number); D.picked[s].splice(i, 1); return renderOut(D); }
      if (sw) {
        const [s, i] = sw.dataset.sw.split(":").map(Number), cur = D.picked[s][i], all = QB.list.filter(x => x.status === "অনুমোদিত" || x.mine);
        const taken = new Set(D.picked.flat().map(p => p.q.id));
        const c = all.filter(x => x.type === cur.q.type && x.subject === cur.q.subject && (!D.cls || x.cls === D.cls) && (!D.chapters.length || D.chapters.includes(x.chapter)) && !taken.has(x.id));
        if (!c.length) return toast("বদলানোর মতো আর প্রশ্ন নেই", true);
        D.picked[s][i] = { q: c[Math.floor(Math.random() * c.length)], sec: cur.sec, m: cur.m }; renderOut(D);
      }
    };
    $("#oPrint").onclick = () => printPaper(D);
    $("#oSave").onclick = async () => {
      const t = D.exam + " — " + (D.subject || "প্রশ্নপত্র") + " " + (D.cls || ""); const ttl = prompt("প্রশ্নপত্রের নাম:", t); if (!ttl) return;
      const data = { d: { exam: D.exam, cls: D.cls, subject: D.subject, time: D.time, secs: D.secs, sets: D.sets, key: D.key }, ids: [...new Set(D.picked.flat().map(p => p.q.id))], picked: D.picked.map(s => s.map(p => ({ id: p.q.id, sec: p.sec, m: p.m }))) };
      const r = await apiPost({ action: "a_pp_save", title: ttl, data: JSON.stringify(data) });
      if (!r.ok) return toast(r.error || "সংরক্ষণ হয়নি", true); toast("সংরক্ষিত ✅"); QB.papers = null;
    };
  }

  function printPaper(D) {
    const origin = new URL("../icon-192.png", location.href).href;
    const sets = D.picked, nm = i => D.sets > 1 ? (i ? "খ" : "ক") + " সেট" : "";
    const marks = set => set.reduce((s, p) => s + p.m, 0);
    const css = `<style>@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:"Noto Sans Bengali","SolaimanLipi","Kalpurush",system-ui,sans-serif;font-size:13px;line-height:1.55;color:#111;margin:0}
      .pg{page-break-after:always;position:relative;padding:2px}.pg:last-child{page-break-after:auto}.wm{position:fixed;left:50%;top:48%;width:340px;height:340px;margin:-170px 0 0 -170px;opacity:.06;z-index:-1}
      .hd{text-align:center;border-bottom:2px solid #1e3a8a;padding-bottom:6px;margin-bottom:8px}.hd img{height:44px;vertical-align:middle;margin-right:8px}.hd h1{display:inline;font-size:22px;color:#1e3a8a;margin:0}.hd p{margin:2px 0;font-size:12px}
      .mt{display:flex;justify-content:space-between;font-weight:600;margin:6px 0 10px;border-bottom:1px solid #999;padding-bottom:4px}.sec{font-weight:700;margin:12px 0 4px;border-bottom:1px solid #bbb}
      .q{margin:6px 0;break-inside:avoid}.op{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;margin-left:18px}.cr p{margin:2px 0 2px 18px}.st{margin:2px 0 4px 18px;font-style:normal}
      .row{display:flex;gap:6px}.row b{flex:none}.ky td{padding:2px 8px;border:1px solid #bbb}@media print{.noprint{display:none}}</style>`;
    const qHtml = (set) => D.secs.map((sec, k) => {
      const items = set.filter(p => p.sec === k); if (!items.length) return "";
      const head = `<div class="sec">${E(sec.type === "MCQ" ? "বহুনির্বাচনি প্রশ্ন" : sec.type === "সৃজনশীল" ? "সৃজনশীল প্রশ্ন" : sec.type + " প্রশ্ন")} — ${bnn(items.length)} × ${bnn(sec.m)} = ${bnn(items.length * sec.m)}</div>`;
      return head + items.map((p, i) => { const q = p.q;
        if (q.type === "MCQ") return `<div class="q row"><b>${bnn(i + 1)}.</b><div>${E(q.text)}<div class="op">${q.opts.map((o, j) => `<span>${OPT_BN[j]}) ${E(o)}</span>`).join("")}</div></div></div>`;
        if (q.type === "সৃজনশীল") return `<div class="q row"><b>${bnn(i + 1)}.</b><div><p class="st">${E(q.text)}</p><div class="cr">${q.parts.map((pt, j) => `<p>${LB[j]}. ${E(pt.q)} <span style="float:right">${bnn(pt.m)}</span></p>`).join("")}</div></div></div>`;
        return `<div class="q row"><b>${bnn(i + 1)}.</b><div>${E(q.text)}${sec.m ? ` <span style="float:right">${bnn(p.m)}</span>` : ""}</div></div>`; }).join("");
    }).join("");
    const keyTable = set => { const mc = set.filter(p => p.q.type === "MCQ"); const rest = set.filter(p => p.q.type !== "MCQ" && p.q.expl); if (!D.key || !(mc.length || rest.length)) return "";
      let rows = ""; for (let i = 0; i < mc.length; i += 10) rows += "<tr>" + mc.slice(i, i + 10).map((p, j) => `<td>${bnn(i + j + 1)}. <b>${OPT_BN[LE.indexOf(p.q.ans)] || "?"}</b></td>`).join("") + "</tr>";
      return `<div class="pg"><div class="hd"><h1>উত্তরপত্র${nm(sets.indexOf(set)) ? " — " + nm(sets.indexOf(set)) : ""}</h1></div>${mc.length ? `<table class="ky">${rows}</table>` : ""}${rest.map(p => `<p><b>${E(p.q.type)}:</b> ${E(p.q.text.slice(0, 80))}<br>→ ${E(p.q.expl)}</p>`).join("")}</div>`; };
    const pages = sets.map((set, si) => `<div class="pg"><img class="wm" src="${origin}" alt=""><div class="hd"><img src="${origin}" alt=""><h1>সময় সোপান</h1><p>১০৬, খান জাহান আলী রোড, খুলনা (সুন্দরবন কলেজের বিপরীতে) • ০১৫৭৫৮১৭০১৯</p><p><b>${E(D.exam)}</b>${nm(si) ? " — <b>" + nm(si) + "</b>" : ""}</p></div>
      <div class="mt"><span>শ্রেণি: ${E(D.cls || "—")}</span><span>বিষয়: ${E(D.subject || "—")}</span><span>সময়: ${E(D.time)}</span><span>পূর্ণমান: ${bnn(marks(set))}</span></div>${qHtml(set)}</div>` + keyTable(set)).join("");
    const html = `<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>প্রশ্নপত্র</title>${css}</head><body>${pages}</body></html>`;
    const o = document.createElement("div"); o.style.cssText = "position:fixed;inset:0;z-index:99999;background:#fff;display:flex;flex-direction:column";
    o.innerHTML = '<div style="display:flex;gap:8px;padding:8px;background:#1e3a8a"><button id="pxP" type="button" style="flex:1;padding:10px;background:#fff;border-radius:10px;font-weight:700">🖨 প্রিন্ট / PDF সেভ</button><button id="pxC" type="button" style="padding:10px 16px;background:#fff;border-radius:10px;font-weight:700">✕</button></div><iframe style="flex:1;border:0;width:100%"></iframe>';
    document.body.appendChild(o); const fr = o.querySelector("iframe"); fr.srcdoc = html;
    o.querySelector("#pxC").onclick = () => o.remove();
    o.querySelector("#pxP").onclick = () => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { toast("প্রিন্ট খোলা যায়নি", true); } };
  }

  /* ================= সংরক্ষিত ================= */
  async function tSaved() {
    $("#qbBody").innerHTML = loading();
    const r = await api({ action: "a_pp_list" }); if (!r.ok) { $("#qbBody").innerHTML = card(`<p class="text-red-700 text-sm">${E(r.error || "লোড হয়নি")}</p>`); return; }
    QB.papers = r.list;
    $("#qbBody").innerHTML = r.list.length ? r.list.map(p => card(`<p class="font-semibold">${E(p.title)}</p><p class="text-xs text-slate-500">${E(p.date)}${isT() ? "" : " • " + E(p.ownerName)} • ${bnn((p.data.ids || []).length)}টি প্রশ্ন</p>
      <div class="flex gap-2 mt-3"><button type="button" data-po="${E(p.id)}" class="${btnP} !py-2 flex-1">🖨 খুলুন / প্রিন্ট</button><button type="button" data-pd="${E(p.id)}" class="${btnS} text-red-700">🗑</button></div>`)).join("") : card('<p class="text-center text-slate-500 py-6">এখনো কোনো প্রশ্নপত্র সংরক্ষণ করা হয়নি।</p>');
    $("#qbBody").onclick = async e => {
      const o = e.target.closest("[data-po]"), d = e.target.closest("[data-pd]");
      if (d) { if (!confirm("এই প্রশ্নপত্র মুছবেন?")) return; const x = await apiPost({ action: "a_pp_del", id: d.dataset.pd }); if (!x.ok) return toast(x.error || "মোছা যায়নি", true); return tSaved(); }
      if (o) {
        const p = QB.papers.find(z => z.id === o.dataset.po), byId = {}; QB.list.forEach(q => byId[q.id] = q);
        const picked = p.data.picked.map(s => s.map(x => ({ q: byId[x.id], sec: x.sec, m: x.m })).filter(x => x.q));
        if (!picked.some(s => s.length)) return toast("প্রশ্নগুলো ব্যাংক থেকে মুছে গেছে", true);
        printPaper(Object.assign({}, p.data.d, { picked }));
      }
    };
  }
})();
