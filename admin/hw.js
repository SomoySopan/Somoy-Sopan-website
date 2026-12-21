/* শিক্ষকের বিষয়ভিত্তিক বাসার পড়া-লেখার টিক (শিক্ষক পোর্টাল) + অ্যাডমিন রিভিউ + শিক্ষকের ক্লাস বরাদ্দ */
(function () {
  "use strict";
  const E = s => esc(s == null ? "" : s);
  const ST = { "1": ["✔ করেছে", "bg-emerald-100 text-emerald-800 border-emerald-300"], "0": ["✖ করেনি", "bg-red-100 text-red-700 border-red-300"], "-": ["— দেওয়া ছিল না", "bg-slate-100 text-slate-600 border-slate-300"] };
  const NEXT = { "1": "0", "0": "-", "-": "1" };
  const today = () => { const d = new Date(Date.now() + 6 * 36e5); return d.toISOString().slice(0, 10); };
  const ago = n => { const d = new Date(Date.now() + 6 * 36e5 - n * 864e5); return d.toISOString().slice(0, 10); };
  const SUBJ = ["ইংরেজি", "গণিত", "অর্থনীতি", "হিসাববিজ্ঞান", "ব্যবসায় সংগঠন", "আইসিটি", "বাংলা", "পদার্থবিজ্ঞান", "রসায়ন", "জীববিজ্ঞান"];

  /* ---------- শিক্ষকের ফর্মে: ক্লাস বরাদ্দের সারি ---------- */
  window.hwRowsHtml = function (classes) {
    const bs = ((S.ov && S.ov.batches) || []).map(b => b.name);
    window.__hwBs = bs;
    const rows = (classes && classes.length ? classes : [{ s: "", b: "" }]).map((c, i) => rowHtml(c, i)).join("");
    return `<div id="hwRows" class="grid gap-2">${rows}</div><button type="button" id="hwAdd" class="${btnS} mt-2 text-sm">＋ আরেকটি বিষয়/ব্যাচ যোগ করুন</button>
      <datalist id="hwSubj">${SUBJ.map(s => `<option value="${E(s)}">`).join("")}</datalist>`;
  };
  function rowHtml(c, i) {
    const bs = window.__hwBs || [], list = bs.slice(); if (c.b && list.indexOf(c.b) < 0) list.push(c.b);
    return `<div class="hwr flex gap-2 items-center"><input class="hws ${inp} flex-1 min-w-0" list="hwSubj" maxlength="40" value="${E(c.s)}" placeholder="বিষয়" aria-label="বিষয়">
      <select class="hwb ${inp} flex-1 min-w-0" aria-label="ব্যাচ/শ্রেণি"><option value="">সব ব্যাচ</option>${list.map(b => `<option ${b === c.b ? "selected" : ""}>${E(b)}</option>`).join("")}</select>
      <button type="button" class="hwx px-3 py-2 rounded-xl border border-red-300 text-red-700" aria-label="সরান">✕</button></div>`;
  }
  window.hwRowsBind = function () {
    $("#hwAdd").onclick = () => { $("#hwRows").insertAdjacentHTML("beforeend", rowHtml({ s: "", b: "" })); };
    $("#hwRows").onclick = e => { const x = e.target.closest(".hwx"); if (!x) return; const r = x.closest(".hwr"); if ($("#hwRows").children.length > 1) r.remove(); else { r.querySelector(".hws").value = ""; r.querySelector(".hwb").value = ""; } };
  };
  window.hwRowsGet = function () {
    return Array.from(document.querySelectorAll("#hwRows .hwr")).map(r => ({ s: r.querySelector(".hws").value.trim(), b: r.querySelector(".hwb").value })).filter(c => c.s);
  };

  /* ---------- শিক্ষক: বাসার পড়া টিক ---------- */
  let T = { classes: [], sel: 0, date: today(), data: null };
  window.vHwT = async function () {
    const d = await api({ action: "a_hw_classes" });
    if (!d.ok) return failView(d);
    T.classes = d.list || [];
    if (!T.classes.length) { $("#view").innerHTML = card(`${h3("📖 বাসার পড়া")}<p class="text-sm text-slate-600">আপনাকে এখনো কোনো ক্লাস বরাদ্দ করা হয়নি। মালিককে জানান।</p>`); return; }
    if (T.sel >= T.classes.length) T.sel = 0;
    $("#view").innerHTML = card(`${h3("📖 বাসার পড়া ও লেখা")}<p class="text-xs text-slate-500 mb-3">যাদের পড়া/লেখা হয়নি তাদের ✖ করুন। কিছু না ছুঁলে সবাই "✔ করেছে" ধরা হবে। মন্তব্য মালিকের কাছে যাবে; মালিক বাছাই করলে তবেই অভিভাবকের রিপোর্টে যাবে।</p>
      <div class="grid grid-cols-2 gap-2"><label class="text-xs text-slate-500">তারিখ<input id="hwD" type="date" class="${inp} mt-1" value="${E(T.date)}" max="${today()}"></label>
      <label class="text-xs text-slate-500">ক্লাস<select id="hwC" class="${inp} mt-1">${T.classes.map((c, i) => `<option value="${i}" ${i === T.sel ? "selected" : ""}>${E(c.s)} — ${E(c.b || "সব ব্যাচ")}</option>`).join("")}</select></label></div>`)
      + `<div id="hwBody" class="mt-3"></div>`;
    $("#hwD").onchange = () => { T.date = $("#hwD").value || today(); load(); };
    $("#hwC").onchange = () => { T.sel = +$("#hwC").value; load(); };
    load();
  };
  async function load() {
    const c = T.classes[T.sel], box = $("#hwBody"); box.innerHTML = loading ? loading() : "লোড হচ্ছে…";
    const d = await api({ action: "a_hw_get", date: T.date, subject: c.s, batch: c.b });
    if (!d.ok) { box.innerHTML = errBox ? `<p class="text-sm text-red-700">${E(d.error || "লোড হয়নি।")}</p>` : ""; return; }
    T.data = d; draw();
  }
  function draw() {
    const d = T.data, box = $("#hwBody");
    if (!d.students.length) { box.innerHTML = card(`<p class="text-sm text-slate-600">এই ব্যাচে কোনো শিক্ষার্থী নেই।</p>`); return; }
    const btn = (i, k, v) => `<button type="button" data-hk="${i}:${k}" class="flex-1 text-xs font-semibold rounded-lg border px-2 py-2 ${ST[v][1]}">${k === "s" ? "📖 " : "✍ "}${ST[v][0]}</button>`;
    box.innerHTML = `<div class="flex flex-wrap gap-2 mb-3"><button type="button" id="hwNoS" class="${btnS} text-xs">আজ পড়া দেওয়া ছিল না</button><button type="button" id="hwNoW" class="${btnS} text-xs">আজ লেখা দেওয়া ছিল না</button><button type="button" id="hwAll" class="${btnS} text-xs">সবাই করেছে</button></div>`
      + d.students.map((s, i) => card(`<p class="font-semibold text-sm">${E(s.roll)} · ${E(s.name)}${s.absent ? ' <span class="text-[11px] bg-amber-100 text-amber-800 rounded-full px-2 py-0.5">অনুপস্থিত ছিল</span>' : ""}</p>
        <div class="flex gap-2 mt-2">${btn(i, "s", s.s)}${btn(i, "w", s.w)}</div>
        <input data-hc="${i}" class="${inp} mt-2 text-sm" maxlength="200" placeholder="মন্তব্য (ঐচ্ছিক)" value="${E(s.c)}">`)).join("")
      + `<button type="button" id="hwSave" class="${btnP} w-full sticky bottom-2">💾 সংরক্ষণ করুন</button>`;
    box.onclick = async e => {
      const b = e.target.closest("[data-hk]");
      if (b) { const [i, k] = b.dataset.hk.split(":"); d.students[+i][k] = NEXT[d.students[+i][k]]; sync(); return draw(); }
      if (e.target.id === "hwNoS") { sync(); d.students.forEach(s => s.s = "-"); return draw(); }
      if (e.target.id === "hwNoW") { sync(); d.students.forEach(s => s.w = "-"); return draw(); }
      if (e.target.id === "hwAll") { sync(); d.students.forEach(s => { s.s = "1"; s.w = "1"; }); return draw(); }
      if (e.target.id === "hwSave") {
        sync(); e.target.disabled = true;
        const r = await apiPost({ action: "a_hw_save", date: T.date, subject: d.subject, batch: d.batch, items: JSON.stringify(d.students.map(s => ({ roll: s.roll, s: s.s, w: s.w, c: s.c }))) });
        e.target.disabled = false;
        if (!r.ok) return toast(r.error || "সংরক্ষণ হয়নি।");
        toast("সংরক্ষিত ✅");
      }
    };
  }
  function sync() { document.querySelectorAll("[data-hc]").forEach(i => { T.data.students[+i.dataset.hc].c = i.value.trim(); }); }

  /* ---------- অ্যাডমিন: শিক্ষকের টিক রিভিউ ও রিপোর্টে দেওয়া ---------- */
  let A = { from: ago(6), to: today(), batch: "", subject: "", tid: "", list: [], sel: new Set() };
  window.vHwA = async function () {
    const ths = await api({ action: "a_teachers" });
    const bs = ((S.ov && S.ov.batches) || []).map(b => b.name);
    const tl = (ths.ok ? ths.list : []);
    $("#view").innerHTML = card(`${h3("✅ শিক্ষকের টিক ও মন্তব্য")}<p class="text-xs text-slate-500 mb-3">শিক্ষকরা যাদের "করেনি/দেওয়া ছিল না" বা মন্তব্য দিয়েছেন তারা এখানে আসে। যেগুলো অভিভাবকের সাপ্তাহিক/মাসিক রিপোর্টে পাঠাতে চান সেগুলো বাছাই করে "রিপোর্টে দিন" চাপুন। বাছাই না করলে কিছুই অভিভাবকের কাছে যাবে না।</p>
      <div class="grid grid-cols-2 gap-2"><label class="text-xs text-slate-500">থেকে<input id="haF" type="date" class="${inp} mt-1" value="${A.from}"></label><label class="text-xs text-slate-500">পর্যন্ত<input id="haT" type="date" class="${inp} mt-1" value="${A.to}"></label>
      <select id="haB" class="${inp}" aria-label="ব্যাচ"><option value="">সব ব্যাচ</option>${bs.map(b => `<option ${b === A.batch ? "selected" : ""}>${E(b)}</option>`).join("")}</select>
      <select id="haE" class="${inp}" aria-label="শিক্ষক"><option value="">সব শিক্ষক</option>${tl.map(t => `<option value="${E(t.id)}" ${t.id === A.tid ? "selected" : ""}>${E(t.name)}</option>`).join("")}</select></div>
      <button type="button" id="haGo" class="${btnP} w-full mt-3">দেখান</button>`) + `<div id="haList" class="mt-3"></div>`;
    $("#haGo").onclick = () => { A.from = $("#haF").value; A.to = $("#haT").value; A.batch = $("#haB").value; A.tid = $("#haE").value; A.sel = new Set(); fetchA(); };
    fetchA();
  };
  async function fetchA() {
    const box = $("#haList"); box.innerHTML = loading ? loading() : "লোড হচ্ছে…";
    const d = await api({ action: "a_hw_list", from: A.from, to: A.to, batch: A.batch, subject: A.subject, tid: A.tid });
    if (!d.ok) { box.innerHTML = `<p class="text-sm text-red-700">${E(d.error || "লোড হয়নি।")}</p>`; return; }
    A.list = d.list; drawA();
  }
  const sTxt = v => v === "0" ? "✖ করেনি" : v === "-" ? "— ছিল না" : "✔";
  function drawA() {
    const box = $("#haList"), L = A.list;
    if (!L.length) { box.innerHTML = card(`<p class="text-sm text-slate-600">এই সময়ে শিক্ষকদের কোনো ✖ বা মন্তব্য নেই।</p>`); return; }
    box.innerHTML = `<div class="flex flex-wrap gap-2 mb-3"><button type="button" id="haAll" class="${btnS} text-xs">সব বাছাই</button><button type="button" id="haInc" class="${btnP} text-xs">📤 রিপোর্টে দিন (${A.sel.size})</button><button type="button" id="haExc" class="${btnS} text-xs">রিপোর্ট থেকে বাদ দিন</button></div>`
      + L.map((x, i) => card(`<label class="flex items-start gap-3"><input type="checkbox" data-hs="${i}" class="w-5 h-5 mt-1" ${A.sel.has(x.id) ? "checked" : ""}><span class="min-w-0 flex-1">
        <span class="block text-sm font-semibold">${E(x.roll)} · ${E(x.name)} <span class="text-xs font-normal text-slate-500">${E(x.batch)}</span>${x.inc ? ' <span class="text-[11px] bg-emerald-100 text-emerald-800 rounded-full px-2 py-0.5">রিপোর্টে আছে</span>' : ""}</span>
        <span class="block text-xs text-slate-500">${E(x.date)} · ${E(x.subject)} · ${E(x.teacher)}</span>
        <span class="block text-sm mt-1">📖 ${sTxt(x.s)} &nbsp; ✍ ${sTxt(x.w)}</span>
        ${x.c ? `<span class="block text-sm mt-1 text-slate-700">💬 ${E(x.c)}</span>` : ""}</span></label>
        <button type="button" data-hm="${i}" class="${btnS} text-xs mt-2">✏ মন্তব্য এডিট</button>`)).join("");
    box.onclick = async e => {
      const c = e.target.closest("[data-hs]");
      if (c) { const id = L[+c.dataset.hs].id; c.checked ? A.sel.add(id) : A.sel.delete(id); const b = $("#haInc"); if (b) b.textContent = `📤 রিপোর্টে দিন (${A.sel.size})`; return; }
      const m = e.target.closest("[data-hm]");
      if (m) { const x = L[+m.dataset.hm], t = prompt("মন্তব্য (ফাঁকা = মুছে যাবে)", x.c || ""); if (t === null) return; const r = await apiPost({ action: "a_hw_comment", id: x.id, comment: t }); if (!r.ok) return toast(r.error || "হয়নি।"); x.c = t.trim(); toast("সংরক্ষিত ✅"); return drawA(); }
      if (e.target.id === "haAll") { L.forEach(x => A.sel.add(x.id)); return drawA(); }
      if (e.target.id === "haInc" || e.target.id === "haExc") {
        if (!A.sel.size) return toast("আগে কয়েকটি বাছাই করুন।");
        const on = e.target.id === "haInc" ? 1 : 0;
        const r = await apiPost({ action: "a_hw_include", ids: JSON.stringify(Array.from(A.sel)), on });
        if (!r.ok) return toast(r.error || "হয়নি।");
        L.forEach(x => { if (A.sel.has(x.id)) x.inc = !!on; }); A.sel = new Set(); toast(on ? "রিপোর্টে যুক্ত ✅" : "রিপোর্ট থেকে বাদ"); drawA();
      }
    };
  }
})();
