/* অ্যাডমিন: শ্রেণি উন্নীতকরণ — এক শ্রেণির সব শিক্ষার্থীকে একসাথে অন্য শ্রেণিতে */
(function () {
  "use strict";
  const NAMES = { 3: "তৃতীয় শ্রেণি", 4: "চতুর্থ শ্রেণি", 5: "পঞ্চম শ্রেণি", 6: "ষষ্ঠ শ্রেণি", 7: "সপ্তম শ্রেণি", 8: "অষ্টম শ্রেণি", 9: "নবম শ্রেণি", 10: "দশম শ্রেণি", 11: "একাদশ শ্রেণি", 12: "দ্বাদশ শ্রেণি", 13: "NU ভর্তি প্রস্তুতি", 17: "এসএসসি পরীক্ষার্থী", 18: "এইচএসসি পরীক্ষার্থী" };
  const NEXT = { 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 17, 11: 12, 12: 18, 17: 13, 18: 13 };
  const opts = sel => Object.keys(NAMES).map(k => `<option value="${k}" ${+k === sel ? "selected" : ""}>${NAMES[k]}</option>`).join("");
  window.vClsMove = function () {
    $("#view").innerHTML = card(`${h3("🎓 শ্রেণি উন্নীতকরণ")}<p class="text-xs text-slate-500 mb-2">এক শ্রেণির সব শিক্ষার্থীর (ভর্তিকৃত ও সাইন-আপ করা) শ্রেণি একসাথে বদলাবে। রোল, ফি, হাজিরা ও ব্যাচ যেমন আছে তেমনই থাকবে।</p>
      <label class="block text-sm font-medium mb-1">কোন শ্রেণি থেকে</label><select id="cmF" class="${inp}">${opts(9)}</select>
      <label class="block text-sm font-medium mb-1 mt-2">কোন শ্রেণিতে</label><select id="cmT" class="${inp}">${opts(10)}</select>
      <label class="flex items-center gap-2 text-sm mt-2"><input type="checkbox" id="cmN" checked> শিক্ষার্থীদের নোটিফিকেশন পাঠান</label>
      <div class="mt-3 flex gap-2"><button type="button" id="cmP" class="${btnP}">👁 প্রিভিউ দেখুন</button><button type="button" id="cmU" class="${btnS}">↩ শেষ ট্রান্সফার ফেরত</button></div>`)
      + `<div id="cmR"></div>`;
    const f = $("#cmF"), t = $("#cmT");
    f.onchange = () => { t.value = NEXT[f.value] || t.value; $("#cmR").innerHTML = ""; };
    t.onchange = () => { $("#cmR").innerHTML = ""; };
    $("#cmP").onclick = async () => {
      const d = await apiPost({ action: "a_class_move", from: f.value, to: t.value });
      if (!d.ok) return toast(d.error || "ব্যর্থ");
      if (!d.count) { $("#cmR").innerHTML = card(`<p class="text-sm">${esc(NAMES[f.value])}-এ কোনো শিক্ষার্থী পাওয়া যায়নি।</p>`); return; }
      $("#cmR").innerHTML = card(`<p class="font-semibold">${bn(d.count)} জন শিক্ষার্থী যাবে (ভর্তিকৃত ${bn(d.enrolled)} জন)</p>
        <p class="text-xs text-slate-500 mt-1">${esc((d.names || []).join("، "))}${d.count > d.names.length ? " …" : ""}</p>
        <p class="text-sm mt-2">${esc(NAMES[f.value])} → <b>${esc(NAMES[t.value])}</b></p>
        <button type="button" id="cmGo" class="${btnP} mt-3">✅ নিশ্চিত, ট্রান্সফার করুন</button>`);
      $("#cmGo").onclick = async () => {
        const r = await apiPost({ action: "a_class_move", from: f.value, to: t.value, go: 1, notify: $("#cmN").checked ? 1 : "" });
        if (!r.ok) return toast(r.error || "ব্যর্থ");
        toast(`✔ ${bn(r.count)} জনের শ্রেণি বদলেছে`); $("#cmR").innerHTML = card(`<p class="text-emerald-700 font-semibold">✔ ${bn(r.count)} জন ${esc(NAMES[t.value])}-এ উন্নীত হয়েছে।</p><p class="text-xs text-slate-500 mt-1">ভুল হলে উপরের "শেষ ট্রান্সফার ফেরত" চাপুন।</p>`);
      };
    };
    $("#cmU").onclick = async () => {
      if (!confirm("শেষ ট্রান্সফারটি কি ফেরত নেবেন?")) return;
      const r = await apiPost({ action: "a_class_undo" });
      toast(r.ok ? `↩ ${bn(r.back)} জনের শ্রেণি আগের অবস্থায় ফিরেছে` : (r.error || "ব্যর্থ"));
    };
  };
})();
