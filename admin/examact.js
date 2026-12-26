/* অ্যাডমিন: পরীক্ষার কার্যক্রম — আজ ও তারিখভিত্তিক কে কী পরীক্ষা দিল + বিশ্লেষণ */
(function () {
  "use strict";
  const BN = n => bn(n == null ? 0 : n);
  const mm = s => `${BN(Math.floor(s / 60))}মি ${BN(s % 60)}সে`;
  let cur = "";
  window.vEac = async function (date) {
    if (typeof date !== "string") date = cur; cur = date || "";
    const d = await api({ action: "a_exam_act", date: cur });
    if (!d.ok) return failView(d);
    const L = d.list.slice().reverse();
    const exCard = x => `<details class="rounded-xl border border-slate-200 mb-2 bg-white"><summary class="p-3 cursor-pointer"><b>${esc(x.title)}</b><span class="text-xs text-slate-500"> ${esc(x.cls)}</span>
      <div class="text-sm mt-1">👥 ${BN(x.n)} জন • গড় <b>${BN(x.avg)}</b>/${BN(x.total)} • সর্বোচ্চ ${BN(x.max)} • সর্বনিম্ন ${BN(x.min)}</div></summary>
      <div class="px-3 pb-3 text-sm">
        <p class="font-semibold mt-1">ছাত্রভিত্তিক ফল</p>
        ${x.ppl.map((r, i) => `<div class="flex justify-between py-0.5 border-b border-slate-50"><span>${BN(i + 1)}. ${esc(r.name)} <span class="text-xs text-slate-500">${esc(r.cls)}${r.retake ? " • পুনঃ" : ""}</span></span><span><b>${BN(r.score)}</b>/${BN(x.total)} <span class="text-xs text-slate-500">${mm(r.secs)} • ${esc(r.t)}</span></span></div>`).join("")}
        <p class="font-semibold mt-2">🔥 কঠিন প্রশ্ন (বেশি ভুল)</p>
        ${x.hard.length ? x.hard.map(h => `<div class="py-1 border-b border-slate-50"><p>${esc(h.q)}</p><p class="text-xs text-red-700">${BN(h.pct)}% ভুল (${BN(h.wrong)}/${BN(h.n)} জন)</p></div>`).join("") : '<p class="text-slate-500">এখনো ভুলের ডেটা নেই।</p>'}
      </div></details>`;
    $("#view").innerHTML = card(`${h3("📊 পরীক্ষার কার্যক্রম")}<div class="flex gap-2 items-center"><input id="eacD" type="date" value="${esc(d.date)}" class="border border-slate-200 rounded-xl px-3 py-2 text-sm flex-1"><button id="eacB" class="${btnP} px-4">দেখুন</button></div>
      <div class="grid grid-cols-3 gap-2 text-center mt-3">${[["পরীক্ষা জমা", d.subs], ["আলাদা শিক্ষার্থী", d.people], ["পরীক্ষা", d.exams.length]].map(x => `<div class="rounded-xl bg-slate-50 p-2"><p class="text-[11px] text-slate-500">${x[0]}</p><p class="text-xl font-bold text-brand-800">${BN(x[1])}</p></div>`).join("")}</div>`)
      + card(`${h3(esc(d.date) + " — কোন পরীক্ষা, কে দিল")}${d.exams.length ? d.exams.map(exCard).join("") : '<p class="text-sm text-slate-500">এই তারিখে কেউ পরীক্ষা দেয়নি।</p>'}`)
      + card(`${h3("📅 শেষ ৩০ দিন (ট্যাপ করলে ওই দিন)")}<div class="text-sm">${L.map(r => `<button type="button" data-d="${esc(r.d)}" class="w-full flex justify-between py-1.5 border-b border-slate-50 text-left ${r.d === d.date ? "font-bold text-brand-800" : ""}"><span>${esc(r.d)}</span><span>${BN(r.n)} জমা • ${BN(r.people)} জন • ${BN(r.exams)} পরীক্ষা</span></button>`).join("")}</div>`);
    $("#eacB").onclick = () => { const v = $("#eacD").value; if (v) vEac(v); };
    document.querySelectorAll("#view [data-d]").forEach(b => b.onclick = () => vEac(b.dataset.d));
  };
})();
