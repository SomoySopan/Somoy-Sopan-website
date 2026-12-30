/* অ্যাডমিন: সাপোর্ট চ্যাট — শিক্ষার্থীর বার্তা, উত্তর, যাচাই অনুমোদন */
(function () {
  "use strict";
  const BN = n => bn(n == null ? 0 : n);
  const hm = t => { try { return new Date(t).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } };
  let timer = null;
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  window.vChat = async function (arg) {
    stop();
    if (typeof arg === "string" && arg) return thread(arg);
    const d = await api({ action: "a_chat_list" });
    if (!d.ok) return failView(d);
    if (S.ov) S.ov.chatUnread = d.unread;
    $("#view").innerHTML = card(`${h3("💬 সাপোর্ট চ্যাট")}<p class="text-xs text-slate-500">শিক্ষার্থীরা সাইট থেকে মেসেজ পাঠালে এখানে আসে। যাচাইয়ের কোডও এখানেই আসে।</p>`)
      + card(d.list.length ? d.list.map(x => `<button type="button" data-u="${esc(x.uid)}" class="w-full text-left py-2.5 border-b border-slate-100 flex items-start gap-2">
          <span class="flex-1 min-w-0"><b>${esc(x.name || "নাম নেই")}</b> <span class="text-xs text-slate-500">${esc(x.cls)}</span> ${x.verified ? '<span class="text-[11px] text-emerald-700">✅ যাচাইকৃত</span>' : '<span class="text-[11px] text-amber-700">⏳ অযাচাইকৃত</span>'}
          <span class="block text-sm text-slate-600 truncate">${x.lastWho === "A" ? "আপনি: " : ""}${esc(x.last)}</span></span>
          <span class="text-right shrink-0"><span class="block text-[11px] text-slate-400">${esc(hm(x.at))}</span>${x.unread ? `<span class="inline-block mt-1 rounded-full bg-red-600 text-white text-xs px-2">${BN(x.unread)}</span>` : ""}</span></button>`).join("") : '<p class="text-sm text-slate-500">এখনো কোনো বার্তা আসেনি।</p>');
    document.querySelectorAll("#view [data-u]").forEach(b => b.onclick = () => vChat(b.dataset.u));
    timer = setInterval(() => { if (S.tab === "chat" && !document.querySelector("#chMsg")) vChat(); else if (S.tab !== "chat") stop(); }, 20000);
  };
  async function thread(uid, keep) {
    const d = await api({ action: "a_chat_thread", uid });
    if (!d.ok) return failView(d);
    const typed = keep ? ($("#chMsg") || {}).value || "" : "";
    $("#view").innerHTML = card(`<button type="button" id="chBack" class="text-sm text-brand-700 mb-2">← সব বার্তা</button>
      <p><b>${esc(d.name || "নাম নেই")}</b> <span class="text-xs text-slate-500">${esc(d.cls)} • ${esc(d.phone || "নম্বর নেই")}</span></p>
      <p class="text-xs mt-0.5">${d.verified ? '<span class="text-emerald-700">✅ যাচাইকৃত</span>' : `<span class="text-amber-700">⏳ অযাচাইকৃত</span>${d.code ? ` • কোড: <b>${esc(d.code)}</b>` : ""}`}${d.enrolled ? " • ভর্তিকৃত" : ""}</p>
      <div class="mt-2 flex gap-2">${d.verified ? `<button type="button" id="chUn" class="${btnS} text-sm">যাচাই বাতিল</button>` : `<button type="button" id="chOk" class="${btnP} text-sm">✅ যাচাইকৃত করুন</button>`}</div>`)
      + card(`<div id="chList" class="space-y-2 max-h-[48vh] overflow-y-auto">${d.list.length ? d.list.map(m => `<div class="flex ${m.who === "A" ? "justify-end" : ""}"><div class="max-w-[82%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${m.who === "A" ? "bg-brand-700 text-white" : "bg-slate-100"}">${esc(m.msg)}<div class="text-[10px] opacity-70 mt-0.5">${esc(hm(m.at))}</div></div></div>`).join("") : '<p class="text-sm text-slate-500">কোনো বার্তা নেই।</p>'}</div>
        <div class="mt-3 flex gap-2"><textarea id="chMsg" rows="2" maxlength="600" class="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" placeholder="উত্তর বা প্রশ্ন লিখুন…"></textarea><button type="button" id="chSend" class="${btnP} px-4">পাঠান</button></div><p id="chErr" class="text-xs text-red-700 mt-1"></p>`);
    const L = $("#chList"); if (L) L.scrollTop = L.scrollHeight;
    if (typed) $("#chMsg").value = typed;
    $("#chBack").onclick = () => vChat();
    $("#chSend").onclick = async () => {
      const v = $("#chMsg").value.trim(); if (!v) return;
      const b = $("#chSend"); b.disabled = true;
      const r = await apiPost({ action: "a_chat_reply", uid, msg: v });
      if (!r.ok) { $("#chErr").textContent = r.error || "পাঠানো যায়নি।"; b.disabled = false; return; }
      thread(uid);
    };
    const set = async ok => { const r = await apiPost({ action: "a_verify_set", uid, ok: ok ? "1" : "0" }); if (!r.ok) { $("#chErr").textContent = r.error || "হয়নি।"; return; } toast(ok ? "যাচাইকৃত করা হয়েছে ✅" : "যাচাই বাতিল"); thread(uid); };
    if ($("#chOk")) $("#chOk").onclick = () => set(true);
    if ($("#chUn")) $("#chUn").onclick = () => set(false);
    timer = setInterval(() => { if (S.tab === "chat" && $("#chMsg") && !$("#chMsg").value) thread(uid, true); else if (S.tab !== "chat") stop(); }, 15000);
  }
})();
