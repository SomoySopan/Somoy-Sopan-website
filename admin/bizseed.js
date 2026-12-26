/* অ্যাডমিন: ব্যবসায় উদ্যোগ — অধ্যায়ভিত্তিক ১২টি পরীক্ষা এক ক্লিকে তৈরি */
window.vBiz = async function () {
  const BN = n => bn(n);
  const d = await (await fetch("biz-exams.json?v=1")).json();
  const ex = await api({ action: "a_exam_list" });
  const have = new Set(((ex && ex.list) || []).map(x => x.title));
  const T = c => `ব্যবসায় উদ্যোগ — অধ্যায় ${BN(c.n)}: ${c.name}`;
  $("#view").innerHTML = card(`${h3("📘 ব্যবসায় উদ্যোগ — ১২টি অধ্যায়ের পরীক্ষা")}
    <p class="text-sm text-slate-600">দশম শ্রেণি • শেষ: ১ এপ্রিল ২০২৭ • অধ্যায় ১ ফ্রি, বাকি ১১টি পেইড (১ টোকেন)। যেগুলো আগে থেকে আছে সেগুলো বাদ যাবে।</p>
    <div class="mt-3 grid gap-2">${d.map(c => `<div class="flex justify-between text-sm rounded-xl border border-slate-200 px-3 py-2"><span>${esc(T(c))}</span><span class="shrink-0 ml-2">${BN(c.rows.length)}টি ${have.has(T(c)) ? "✅" : c.n === 1 ? "🆓" : "🪙"}</span></div>`).join("")}</div>
    <button id="bzGo" class="${btnP} mt-3 w-full">▶ পরীক্ষাগুলো তৈরি করুন</button><p id="bzMsg" class="text-sm mt-2"></p>`);
  $("#bzGo").onclick = async () => {
    const b = $("#bzGo"), m = $("#bzMsg"); b.disabled = true; let ok = 0;
    const pad = n => String(n).padStart(2, "0"), t = new Date(), now = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}T${pad(t.getHours())}:${pad(t.getMinutes())}`;
    for (const c of d) {
      if (have.has(T(c))) continue;
      m.textContent = `তৈরি হচ্ছে… ${BN(c.n)}/${BN(d.length)}`;
      const r = await apiPost({ action: "a_exam_save", title: T(c), cls: "নবম-দশম", subject: "ব্যবসায় উদ্যোগ", kind: "অধ্যায়ভিত্তিক", chapter: `অধ্যায় ${BN(c.n)}: ${c.name}`, start: now, end: "2027-04-01T23:59", dur: Math.max(10, Math.ceil(c.rows.length * 0.8)), shuffle: "সব", ans: "সময়সীমা শেষে", paid: c.n === 1 ? "ফ্রি" : "পেইড", fee: c.n === 1 ? "" : 1, info: "", show: "হ্যাঁ" });
      if (!r.ok) { m.textContent = `অধ্যায় ${BN(c.n)}: ${r.error || "পরীক্ষা হয়নি"}`; b.disabled = false; return; }
      const q = await apiPost({ action: "a_q_import", exam: r.id, rows: JSON.stringify(c.rows.map(x => [x[0], x[1], x[2], x[3], x[4], x[5], x[6], c.name])) });
      if (!q.ok) { m.textContent = `অধ্যায় ${BN(c.n)} প্রশ্ন: ${q.error || "হয়নি"} (পরীক্ষাটি তৈরি হয়েছে, আবার চাপলে বাকিগুলো হবে)`; b.disabled = false; return; }
      ok++;
    }
    toast(`${BN(ok)}টি পরীক্ষা তৈরি ✅`); vBiz();
  };
};
