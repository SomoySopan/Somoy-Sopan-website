/* অ্যাডমিন: ওয়েবসাইট ভিজিটর পরিসংখ্যান */
(function () {
  "use strict";
  const BN = n => bn(n == null ? 0 : n);
  const PN = { index: "হোম", courses: "কোর্স", exams: "পরীক্ষা", faq: "প্রশ্নোত্তর", honor: "সম্মাননা", lab: "ল্যাব", lessons: "পাঠ", practice: "অনুশীলন", resources: "রিসোর্স", routine: "রুটিন", games: "গেম" };
  window.vVis = async function () {
    const d = await api({ action: "a_visits" });
    if (!d.ok) return failView(d);
    const L = d.days.length, last = i => d.visitors[L - 1 - i] || 0, lv = i => d.views[L - 1 - i] || 0;
    const sum = (a, n) => a.slice(-n).reduce((x, y) => x + y, 0);
    const box = (t, a, b) => `<div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-3 text-center"><p class="text-[11px] text-slate-500">${t}</p><p class="text-2xl font-bold text-brand-800">${BN(a)}</p><p class="text-[11px] text-slate-500">${b}</p></div>`;
    const mk = (arr, n) => { const a = arr.slice(-n), m = Math.max(1, ...a); return `<div class="flex items-end gap-[2px] h-28">${a.map((v, i) => `<div class="flex-1 bg-brand-600 rounded-t" style="height:${Math.max(2, Math.round(v / m * 100))}%" title="${esc(d.days.slice(-n)[i])}: ${v}"></div>`).join("")}</div><div class="flex justify-between text-[10px] text-slate-400 mt-1"><span>${esc(d.days.slice(-n)[0].slice(5))}</span><span>${esc(d.days[L - 1].slice(5))}</span></div>`; };
    const pm = Math.max(1, ...d.pages30.map(x => x.views));
    $("#view").innerHTML = `<div class="grid grid-cols-2 gap-3 mb-3">${box("আজকের ভিজিটর", last(0), "পেজ ভিউ " + BN(lv(0)))}${box("গতকাল", last(1), "পেজ ভিউ " + BN(lv(1)))}${box("শেষ ৭ দিন (দিনভিত্তিক যোগ)", sum(d.visitors, 7), "পেজ ভিউ " + BN(sum(d.views, 7)))}${box("সব সময়ে মোট ভিজিটর", d.totalVisitors, d.since ? "গণনা শুরু " + esc(d.since) : "এখনো ডেটা নেই")}</div>`
      + card(`${h3("📈 শেষ ৭ দিনের ভিজিটর")}${mk(d.visitors, 7)}`) + card(`${h3("📈 শেষ ৩০ দিনের ভিজিটর")}${mk(d.visitors, 30)}`)
      + card(`${h3("📄 পেজ অনুযায়ী (শেষ ৩০ দিন)")}${d.pages30.length ? d.pages30.map(x => `<div class="py-1"><div class="flex justify-between text-sm"><span>${esc(PN[x.page] || x.page)}</span><b>${BN(x.views)}</b></div><div class="h-1.5 bg-slate-100 rounded"><div class="h-1.5 bg-brand-600 rounded" style="width:${Math.round(x.views / pm * 100)}%"></div></div></div>`).join("") : '<p class="text-sm text-slate-500">এখনো ডেটা নেই।</p>'}`)
      + `<p class="text-[11px] text-slate-500 mt-2">একই ব্রাউজার দিনে একবার "ভিজিটর" গণ্য হয়। আপনার অ্যাডমিন ব্রাউজার গণনায় আসে না। "সব সময়ে মোট" = গণনা শুরুর পর থেকে আলাদা আলাদা ব্রাউজার।</p>`;
  };
})();
