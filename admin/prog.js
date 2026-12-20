/* সাইটের প্রথম পাতার কোর্স কার্ড — অ্যাডমিন এডিট */
(function () {
  "use strict";
  const E = s => esc(s == null ? "" : s);
  let LIST = [];
  window.vProg = async function () {
    const d = await api({ action: "a_prog_list" });
    if (!d.ok) return failView(d);
    LIST = d.list;
    $("#view").innerHTML = `<button id="pgNew" type="button" class="${btnP} w-full mb-2">➕ নতুন কোর্স কার্ড</button>
      <p class="text-xs text-slate-500 mb-4">এখানে যা বদলাবেন সাইটের প্রথম পাতার "কোর্স ও চলমান ভর্তি" অংশে ও ভর্তি ফরমের কোর্স তালিকায় ৫ মিনিটের মধ্যে দেখাবে। ↑↓ দিয়ে ক্রম বদলান।</p>` +
      (LIST.length ? LIST.map((x, i) => card(`<div class="flex items-start justify-between gap-2"><div class="min-w-0"><p class="font-semibold leading-snug">${E(x.title)}</p><p class="text-xs text-slate-500">${E(x.tag)}</p><p class="text-xs text-slate-500 mt-1">${x.fee ? E(x.fee) + " • " : ""}${x.admissionFee ? "ভর্তি " + E(x.admissionFee) : "ফি দেওয়া নেই"}</p></div>
        <div class="shrink-0 flex flex-col items-end gap-1"><span class="text-xs px-2 py-0.5 rounded-full font-semibold ${x.status === "soon" ? "bg-slate-100 text-slate-700" : "bg-emerald-100 text-emerald-800"}">${x.status === "soon" ? "শীঘ্রই চালু" : "চলমান"}</span>${x.show ? "" : `<span class="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">🙈 লুকানো</span>`}</div></div>
        <div class="flex gap-2 mt-3"><button type="button" data-pe="${i}" class="${btnS} flex-1">✏ এডিট</button><button type="button" data-pm="${E(x.id)}:up" class="${btnS}" ${i === 0 ? "disabled" : ""} aria-label="ওপরে">↑</button><button type="button" data-pm="${E(x.id)}:down" class="${btnS}" ${i === LIST.length - 1 ? "disabled" : ""} aria-label="নিচে">↓</button></div>`)).join("") : card('<p class="text-center text-slate-500 py-6">কোনো কোর্স নেই।</p>'));
    $("#pgNew").onclick = () => form(null);
    $("#view").onclick = async e => {
      const b = e.target.closest("[data-pe]"); if (b) return form(LIST[+b.dataset.pe]);
      const m = e.target.closest("[data-pm]"); if (m) { const [id, dir] = m.dataset.pm.split(":"); const r = await api({ action: "a_prog_move", id, dir }); if (!r.ok) return toast(r.error || "হয়নি", true); window.vProg(); }
    };
  };
  function form(x) {
    const n = !x;
    x = x || { id: "", title: "", tag: "", status: "open", show: true, classes: "", groups: "", subjectClasses: "", info: "", schedule: "", fee: "", admissionFee: "", examLabel: "" };
    const lines = v => String(v || "").split("|").join("\n");
    sheet(`<p class="font-bold text-lg text-brand-800 mb-3">${n ? "নতুন কোর্স কার্ড" : "কোর্স কার্ড এডিট"}</p>
      <form id="pgF" class="grid gap-3" novalidate>
        ${fld("কোর্সের নাম (শিরোনাম)", `<input id="pT" class="${inp}" maxlength="120" value="${E(x.title)}" placeholder="যেমন: নবম-দশম শ্রেণি">`)}
        ${fld("ট্যাগ (ডান কোণার ছোট লেখা)", `<input id="pTag" class="${inp}" maxlength="100" value="${E(x.tag)}" placeholder="যেমন: একাডেমিক ও বিষয়ভিত্তিক">`, "শীঘ্রই-চালু কার্ডে এর বদলে 'শীঘ্রই চালু হবে' দেখায়।")}
        <div class="grid grid-cols-2 gap-3">${fld("অবস্থা", `<select id="pSt" class="${inp}"><option value="open" ${x.status !== "soon" ? "selected" : ""}>✅ চলমান ভর্তি</option><option value="soon" ${x.status === "soon" ? "selected" : ""}>⏳ শীঘ্রই চালু</option></select>`)}${fld("শ্রেণি কোড", `<input id="pCl" class="${inp}" maxlength="60" value="${E(x.classes)}" placeholder="9,10">`)}</div>
        <p class="text-[11px] text-slate-500 -mt-2">কোড: ৩–১২ = শ্রেণি, ১৩ = NU/অনার্স, ১৪ = MOWTS, ১৫ = Honor's English, ১৬ = Honor's Economics। কমা দিয়ে একাধিক। এটি দিয়ে শ্রেণি-বাছাই কাজ করে।</p>
        ${fld("বিবরণ", `<textarea id="pIn" rows="3" maxlength="500" class="${inp}">${E(x.info)}</textarea>`)}
        ${fld("শাখা / ব্যাচের তালিকা (প্রতি লাইনে একটি)", `<textarea id="pGr" rows="3" class="${inp}" placeholder="মানবিক শাখা&#10;ব্যবসায় শাখা">${E(lines(x.groups))}</textarea>`, "ভর্তি ফরমের 'ব্যাচ/বিষয়' ঘরেও এগুলো আসে।")}
        ${fld("বিষয়ভিত্তিক ক্লাস (প্রতি লাইনে একটি)", `<textarea id="pSu" rows="3" class="${inp}" placeholder="ইংরেজি&#10;গণিত">${E(lines(x.subjectClasses))}</textarea>`)}
        ${fld("ব্যাচ সময়সূচি", `<input id="pSc" class="${inp}" maxlength="100" value="${E(x.schedule)}" placeholder="শনি থেকে বৃহস্পতিবার">`)}
        <div class="grid grid-cols-2 gap-3">${fld("মাসিক ফি", `<input id="pFe" class="${inp}" maxlength="60" value="${E(x.fee)}" placeholder="৳ ২,০০০ / মাস">`)}${fld("ভর্তি ফি", `<input id="pAd" class="${inp}" maxlength="60" value="${E(x.admissionFee)}" placeholder="৳ ৫০০ (এককালীন)">`)}</div>
        <p class="text-[11px] text-slate-500 -mt-2">ফি ফাঁকা রাখলে সাইটে "যোগাযোগ করুন" দেখাবে।</p>
        ${fld("পরীক্ষার নাম (শুধু এসএসসি/এইচএসসি ফাইনাল কার্ডের জন্য)", `<input id="pEx" class="${inp}" maxlength="30" value="${E(x.examLabel)}" placeholder="এসএসসি">`)}
        <label class="flex items-center gap-3 p-3 rounded-xl border border-slate-200"><input id="pSh" type="checkbox" class="w-5 h-5" ${x.show ? "checked" : ""}><span>সাইটে দেখান</span></label>
        ${errBox()}<button id="pGo" type="submit" class="${btnP}">সংরক্ষণ করুন</button>
        ${n ? "" : `<button id="pDel" type="button" class="px-4 py-2.5 rounded-xl border border-red-300 text-red-700 font-semibold">🗑 কার্ড মুছুন</button>`}
      </form>`);
    $("#pgF").onsubmit = async ev => {
      ev.preventDefault();
      const j = id => $("#" + id).value.split("\n").map(s => s.trim()).filter(Boolean).join("|");
      const b = $("#pGo"); b.disabled = true;
      const r = await api({ action: "a_prog_save", id: x.id, title: v$("pT"), tag: v$("pTag"), status: $("#pSt").value, classes: v$("pCl"), info: $("#pIn").value, groups: j("pGr"), subjectClasses: j("pSu"), schedule: v$("pSc"), fee: v$("pFe"), admissionFee: v$("pAd"), examLabel: v$("pEx"), show: $("#pSh").checked ? "হ্যাঁ" : "না" });
      b.disabled = false; if (!r.ok) return showErr(r.error || "সংরক্ষণ হয়নি।");
      toast("সংরক্ষিত ✅"); sheetClose(); window.vProg();
    };
    if (!n) $("#pDel").onclick = async () => { if (!confirm(`"${x.title}" কার্ড মুছবেন?`)) return; const r = await api({ action: "a_prog_del", id: x.id }); if (!r.ok) return showErr(r.error || "মোছা যায়নি।"); toast("মোছা হয়েছে"); sheetClose(); window.vProg(); };
  }
})();
