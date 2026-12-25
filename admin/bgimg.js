/* অ্যাডমিন: প্রতিদিনের ব্যাকগ্রাউন্ড ছবি */
window.vBg = async function () {
  const d = await api({ action: "a_bg_list" });
  if (!d.ok) return failView(d);
  const list = d.list || [];
  $("#view").innerHTML = card(`${h3("🖼️ ব্যাকগ্রাউন্ড ছবি")}<p class="text-sm text-slate-600">এখানে ছবি দিলে সাইটের সব পেজের পেছনে প্রতিদিন একটি করে ছবি দেখাবে (রাত ১২টায় বদলাবে)। ছবি যত বেশি, তত দিন পর পুনরাবৃত্তি। চালু থাকা ছবিগুলোই ঘুরবে।</p>
    <div class="mt-3"><label class="${btnP} inline-block text-center cursor-pointer">➕ ছবি যোগ করুন<input id="bgF" type="file" accept="image/*" multiple class="hidden"></label><p id="bgMsg" class="text-sm mt-2 text-slate-600"></p></div>
    <p class="text-xs text-slate-500 mt-2">চালু ছবি: ${bn(list.filter(x => x.on).length)}টি • মোট: ${bn(list.length)}টি (সর্বোচ্চ ৪০)</p>
    <div class="grid grid-cols-2 gap-3 mt-3">${list.map(x => `<div class="rounded-2xl border border-slate-200 overflow-hidden bg-white"><div style="height:110px;background:#e2e8f0 url('${esc(x.url)}') center/cover"></div><div class="p-2 flex items-center justify-between gap-2"><label class="flex items-center gap-2 text-sm"><input type="checkbox" data-bgon="${esc(x.id)}" ${x.on ? "checked" : ""}> চালু</label><button type="button" data-bgdel="${esc(x.id)}" class="text-red-600 text-sm font-semibold">মুছুন</button></div></div>`).join("") || '<p class="col-span-2 text-center text-slate-500 py-6">এখনো কোনো ছবি নেই।</p>'}</div>`);
  const shrink = f => new Promise((res, rej) => {
    const im = new Image(), u = URL.createObjectURL(f);
    im.onload = () => { const k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", .78).split(",")[1]); };
    im.onerror = () => rej(new Error("ছবি পড়া যায়নি")); im.src = u;
  });
  $("#bgF").onchange = async e => {
    const fs = [...e.target.files], msg = $("#bgMsg"); let n = 0;
    for (const f of fs) {
      msg.textContent = `আপলোড হচ্ছে… ${bn(n + 1)}/${bn(fs.length)}`;
      try { const data = await shrink(f); const r = await apiPost({ action: "a_bg_add", mime: "image/jpeg", data }); if (!r.ok) { msg.textContent = r.error || "হয়নি।"; return; } n++; } catch (x) { msg.textContent = x.message; return; }
    }
    toast("যোগ হয়েছে ✅"); vBg();
  };
  $("#view").onchange = async e => { const c = e.target.closest("[data-bgon]"); if (!c) return; const r = await api({ action: "a_bg_set", id: c.dataset.bgon, on: c.checked ? "1" : "0" }); if (!r.ok) { toast(r.error || "হয়নি।"); c.checked = !c.checked; } else toast("সংরক্ষিত ✅"); };
  $("#view").onclick = async e => { const b = e.target.closest("[data-bgdel]"); if (!b || !confirm("এই ছবি মুছবেন?")) return; const r = await api({ action: "a_bg_del", id: b.dataset.bgdel }); if (!r.ok) return toast(r.error || "হয়নি।"); toast("মুছে গেছে"); vBg(); };
};
