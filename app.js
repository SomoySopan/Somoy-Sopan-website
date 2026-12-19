
/* =====================================================
   ✏️  এখানে আপনার তথ্য বদলান (Edit your data here)
   ===================================================== */
const CONFIG = {
  reviewLink: "",                      // Google রিভিউ লিংক (ফাঁকা থাকলে "রিভিউ দিন" বোতাম দেখাবে না)
  whatsapp: "8801575817019",          // দেশের কোডসহ, + ছাড়া
  phones:   ["01575817019"],          // অফিসিয়াল ফোন নম্বর
  facebook: "https://www.facebook.com/profile.php?id=61578112490169",
  youtube:  "https://youtube.com/@somoysopan?si=jO5M4u7L0qTY6IQH",
  email:    "nuac.ags@gmail.com",      // ভর্তির আবেদন এই ইমেইলে আসবে
  googleFormLink: "https://docs.google.com/forms/d/e/1FAIpQLScTIvKmMBCAiFZxCzm8YwG1QKso0hsbc2Qim4iTeP7SbRjbsA/viewform?usp=pp_url&entry.2003913796=NAME&entry.1214172656=PHONE&entry.500572022=COURSE&entry.1159213273=BATCH&entry.527456532=NOTE",                  // Google Form-এর "Pre-filled link" (নিচের নির্দেশনা দেখুন) — বসালে আবেদন সরাসরি Google Form-এ জমা হবে
  applyScript: "",                     // Google Apps Script Web App লিংক (admission-mailer.gs) — বসালে আবেদন আপনার Gmail ও Sheet-এ যাবে
  noticeSheet: "",                     // ← এখানে নোটিশের Web app লিংক বসবে (notice-sheet.gs চালানোর পর পাওয়া /exec লিংক)
  examApi: "https://script.google.com/macros/s/AKfycbygvtuaN4ctf8HcwyvyLULehdGXUq89w2_xurWhcv3JzTnjevFZUtrr1XDlJKMWHTTw/exec",   // পরীক্ষার Web app লিংক
  firebase: {                          // সাইন ইনের জন্য Firebase কনফিগ
    apiKey: "AIzaSyBLomnbyJxvcOHnnM6vnZ7DRkVAcJKK60c",
    authDomain: "somoy-sopan-website.firebaseapp.com",
    projectId: "somoy-sopan-website",
    storageBucket: "somoy-sopan-website.firebasestorage.app",
    messagingSenderId: "266843031404",
    appId: "1:266843031404:web:b6cfa07f2f36baf2101549",
    measurementId: "G-JMQBJ06D5Q"
  }
};

const MENTORS = [
  { name: "আসাদুল্লাহ আল গালিব", degree: "BBA, MBA",   subject: "English Specialist",                         exp: "9 years of experience", photo: PHOTO.galib },
  { name: "সজীব বিশ্বাস",   degree: "BSS",         subject: "Math, Economics & ICT Specialist",                exp: "8 years of experience", photo: PHOTO.sajib },
  { name: "তাশরিফ হাসনাইন তাইন",  degree: "BBA (ongoing)",  subject: "Accounting & Business Studies Specialist",    exp: "3 years of experience", photo: PHOTO.tashrif }
];

const SUBJECT_CLASSES = ["ইংরেজি", "গণিত", "অর্থনীতি", "হিসাববিজ্ঞান", "তথ্য ও যোগাযোগ প্রযুক্তি"];   // বিষয়ভিত্তিক ক্লাসের তালিকা
const EXAM_YEARS = ["২০২৭", "২০২৮"];                                         // এসএসসি/এইচএসসি ফাইনালের সাল

const PROGRAMS = [
  // status: "open" = চলমান ভর্তি, "soon" = শীঘ্রই চালু হবে। fee/admissionFee না দিলে "যোগাযোগ করুন" দেখাবে।
  {
    id: "c910", classes: [9, 10], status: "open", title: "নবম-দশম শ্রেণি", tag: "একাডেমিক ও বিষয়ভিত্তিক",
    groups: ["মানবিক শাখা", "ব্যবসায় শাখা"], subjectClasses: SUBJECT_CLASSES,
    info: "মানবিক ও ব্যবসায় শাখার পাশাপাশি বিষয়ভিত্তিক ক্লাসের ব্যবস্থা রয়েছে।",
    schedule: "শনি থেকে বৃহস্পতিবার",
    fee: "৳ ২,০০০ / মাস", admissionFee: "৳ ৫০০ (এককালীন)"
  },
  {
    id: "c1112", classes: [11, 12], status: "open", title: "একাদশ-দ্বাদশ শ্রেণি", tag: "একাডেমিক ও বিষয়ভিত্তিক",
    groups: ["মানবিক শাখা", "ব্যবসায় শাখা"], subjectClasses: SUBJECT_CLASSES,
    info: "মানবিক ও ব্যবসায় শাখার পাশাপাশি বিষয়ভিত্তিক ক্লাসের ব্যবস্থা রয়েছে।",
    schedule: "শনি থেকে বৃহস্পতিবার",
    fee: "৳ ২,৫০০ / মাস", admissionFee: "৳ ৫০০ (এককালীন)"
  },
  {
    id: "cnu", classes: [13], status: "open", title: "স্নাতক / অনার্স — NU ভর্তি প্রস্তুতি (NUAC)", tag: "National University Admission Coaching (NUAC)",
    groups: ["মানবিক শাখা", "ব্যবসায় শাখা"], subjectClasses: [],
    info: "স্নাতক/অনার্স শ্রেণিতে জাতীয় বিশ্ববিদ্যালয়ের ভর্তি পরীক্ষার্থীদের জন্য বিশেষ প্রস্তুতি কোর্স।",
    schedule: "", fee: "", admissionFee: ""
  },
  {
    id: "cmowts", classes: [14], status: "open", title: "MOWTS (English)", tag: "কারিগরি বোর্ড",
    groups: [], subjectClasses: [],
    info: "কারিগরি বোর্ডের অধীনে MOWTS প্রোগ্রামের শিক্ষার্থীদের জন্য ইংরেজি কোর্স — গ্রামার, রাইটিং (লিখিত অংশ) ও রিডিং অংশের প্রস্তুতি।",
    schedule: "", fee: "", admissionFee: ""
  },
  {
    id: "chce", classes: [15], status: "open", title: "Honor's (Compulsory English)", tag: "অনার্স",
    groups: [], subjectClasses: [],
    info: "অনার্সের কম্পালসারি ইংরেজি কোর্স। বিভিন্ন বিভাগের শিক্ষার্থীরা যেকোনো বর্ষে এটি করতে পারেন।",
    schedule: "", fee: "", admissionFee: ""
  },
  {
    id: "chec", classes: [16], status: "open", title: "Honor's (Economics)", tag: "অনার্স",
    groups: [], subjectClasses: [],
    info: "অর্থনীতি বিভাগের ক্লাস।",
    schedule: "", fee: "", admissionFee: ""
  },
  {
    id: "cssc", classes: [10], status: "soon", title: "এসএসসি ফাইনাল", tag: "পরীক্ষার্থীদের জন্য", examLabel: "এসএসসি",
    groups: ["শুধুমাত্র পরীক্ষা ব্যাচ", "পরীক্ষা ও ক্লাস ব্যাচ"], subjectClasses: [],
    info: "এসএসসি পরীক্ষার্থীদের জন্য শুধুমাত্র পরীক্ষা ব্যাচ এবং পরীক্ষা ও ক্লাস উভয় ব্যাচ চালু থাকবে।",
    schedule: "", fee: "", admissionFee: ""
  },
  {
    id: "chsc", classes: [12], status: "soon", title: "এইচএসসি ফাইনাল", tag: "পরীক্ষার্থীদের জন্য", examLabel: "এইচএসসি",
    groups: ["শুধুমাত্র পরীক্ষা ব্যাচ", "পরীক্ষা ও ক্লাস ব্যাচ"], subjectClasses: [],
    info: "এইচএসসি পরীক্ষার্থীদের জন্য শুধুমাত্র পরীক্ষা ব্যাচ এবং পরীক্ষা ও ক্লাস উভয় ব্যাচ চালু থাকবে।",
    schedule: "", fee: "", admissionFee: ""
  }
];

const VIDEOS = [
  // আপনার YouTube ভিডিওর লিংক বসিয়ে নিচের লাইনের মতো যোগ করুন (শুরুর // তুলে দিন)।
  // cls ও subject লিখলে শ্রেণি অনুযায়ী ফিল্টার কাজ করবে; না লিখলেও চলবে।
  // { title: "গণিত — বীজগণিত (পর্ব ১)", cls: "নবম-দশম", subject: "গণিত", url: "https://youtu.be/XXXXXXXXXXX" },
];

const NOTICES = [
  // নতুন নোটিশ যোগ করতে নিচের মতো একটি লাইন কপি করে উপরে বসান। color: red / amber / teal
  { type: "ফ্রি ক্লাস", date: "০৪ নভেম্বর ২০২৬", title: "সোপান ফ্রাইডে — প্রতি শুক্রবার ফ্রি ক্লাস", body: "ভর্তিকৃত ও ভর্তি নয় — সকল শিক্ষার্থীর জন্য প্রতি শুক্রবার ফ্রি ক্লাসের ব্যবস্থা রয়েছে।", color: "amber" },
  { type: "সাধারণ নোটিশ", date: "০৪ নভেম্বর ২০২৬", title: "নবম-দশম, একাদশ-দ্বাদশ, NU ভর্তি প্রস্তুতি, MOWTS (English), Honor's (Compulsory English) ও Honor's (Economics) কোর্সে ভর্তি চলছে", body: "আসন সীমিত। আজই অনলাইনে আবেদন করুন অথবা সরাসরি অফিসে যোগাযোগ করুন।", color: "teal" },
  { type: "শীঘ্রই আসছে", date: "০৪ নভেম্বর ২০২৬", title: "এসএসসি ফাইনাল ও এইচএসসি ফাইনাল ব্যাচ শীঘ্রই চালু হবে", body: "শুধুমাত্র পরীক্ষা ব্যাচ এবং পরীক্ষা ও ক্লাস ব্যাচ — আগ্রহীরা এখনই ফরমে আগ্রহ জানাতে পারেন।", color: "red" }
];

/* =====================================================
   Logic — সাধারণত এর নিচে কিছু বদলাতে হবে না
   ===================================================== */
const $ = (s, r = document) => r.querySelector(s);
const waUrl = (text = "") => `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Mobile menu
const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
function toggleMenu(open) {
  const show = open ?? mobileMenu.classList.contains("hidden");
  mobileMenu.classList.toggle("hidden", !show);
  $("#iconOpen").classList.toggle("hidden", show);
  $("#iconClose").classList.toggle("hidden", !show);
  menuBtn.setAttribute("aria-expanded", show);
}
menuBtn.addEventListener("click", () => toggleMenu());
document.querySelectorAll(".mnav").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

// Contact / social links
const defaultMsg = "আসসালামু আলাইকুম, সময় সোপান সম্পর্কে কিছু জানতে চাই।";
["#waFloat", "#contactWa", "#waLink2"].forEach(id => $(id).href = waUrl(defaultMsg));
const firstPhone = CONFIG.phones[0];
$("#contactPhone").textContent = CONFIG.phones.join(", ");
$("#contactPhone").href = "tel:" + firstPhone.replace(/[^\d+]/g, "");
$("#footPhones").textContent = CONFIG.phones.join(", ");
$("#fbLink").href = CONFIG.facebook;
if (CONFIG.reviewLink && /^https:\/\//.test(CONFIG.reviewLink)) { const rb = $("#reviewBtn"); if (rb) { rb.href = CONFIG.reviewLink; rb.classList.remove("hidden"); rb.classList.add("inline-flex"); } }
$("#ytLink").href = CONFIG.youtube;
$("#fbNotice").href = CONFIG.facebook;
$("#year").textContent = new Date().getFullYear().toLocaleString("bn-BD", { useGrouping: false });

// Mentors
$("#mentors").innerHTML = MENTORS.map(m => `
  <div class="bg-white rounded-2xl p-4 text-center shadow-sm border border-slate-100">
    ${m.photo ? `<img src="${m.photo}" alt="${esc(m.name)}" width="112" height="112" loading="lazy" class="w-28 h-28 mx-auto rounded-full object-cover ring-4 ring-brand-100 shadow">` : `<div class="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white grid place-items-center text-4xl font-bold">${esc(m.name.trim().charAt(0))}</div>`}
    <div class="font-semibold mt-2 text-base md:text-lg">${esc(m.name)}</div>
    <div class="text-xs text-slate-500">${esc(m.degree)}</div>
    <div class="text-xs text-slate-500 mt-0.5">${esc(m.exp)}</div>
  </div>`).join("");

// Programs
const programCard = p => {
  const soon = p.status === "soon";
  const chips = p.groups.map(g => `<span class="text-xs ${soon ? "bg-slate-100 text-slate-700" : "bg-brand-100 text-brand-800"} rounded-full px-3 py-1">${esc(g)}</span>`).join("");
  const subj = (p.subjectClasses || []).length
    ? `<div><dt class="font-semibold">📖 বিষয়ভিত্তিক ক্লাস</dt><dd class="text-slate-600">${esc(p.subjectClasses.join(", "))}</dd></div>` : "";
  const sched = p.schedule ? `<div><dt class="font-semibold">🗓️ ব্যাচ সময়সূচি</dt><dd class="text-slate-600">${esc(p.schedule)}</dd></div>` : "";
  const fees = p.fee
    ? `<div class="grid grid-cols-2 gap-3">
        <div class="rounded-xl bg-white border border-slate-100 p-3"><dt class="text-xs text-slate-500">মাসিক ফি</dt><dd class="font-bold text-brand-700">${esc(p.fee)}</dd></div>
        <div class="rounded-xl bg-white border border-slate-100 p-3"><dt class="text-xs text-slate-500">ভর্তি ফি</dt><dd class="font-bold text-brand-700">${esc(p.admissionFee)}</dd></div>
      </div>`
    : `<div class="rounded-xl bg-white border border-slate-100 p-3"><dt class="text-xs text-slate-500">ফি</dt><dd class="font-semibold text-brand-700">${soon ? "চালুর সময় জানানো হবে" : "বিস্তারিত জানতে যোগাযোগ করুন"}</dd></div>`;
  return `
  <article class="rounded-2xl ${soon ? "border-2 border-dashed border-slate-300 bg-white" : "border border-slate-200 bg-gradient-to-b from-white to-brand-50/40"} p-6 shadow-sm">
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-2xl font-bold text-brand-800">${esc(p.title)}</h3>
      <span class="shrink-0 text-xs ${soon ? "bg-slate-100 text-slate-700 border-slate-300" : "bg-gold-400/20 text-amber-700 border-gold-400/40"} border rounded-full px-3 py-1">${soon ? "শীঘ্রই চালু হবে" : esc(p.tag)}</span>
    </div>
    <p class="text-slate-600 text-sm mt-2">${esc(p.info)}</p>
    <div class="flex flex-wrap gap-2 mt-3">${chips}</div>
    <dl class="mt-4 grid gap-3 text-sm">${subj}${sched}${fees}</dl>
    <a href="#admission" data-prog="${p.id}" class="applyBtn block text-center mt-5 py-3 rounded-xl font-semibold ${soon ? "border-2 border-brand-700 text-brand-700 hover:bg-brand-50" : "bg-brand-700 hover:bg-brand-800 text-white"}">${soon ? "আগ্রহ জানান" : "এই কোর্সে ভর্তি হোন"}</a>
  </article>`;
};
function noClsMsg(what) { return `<p class="lg:col-span-2 text-center text-slate-600 py-4">${esc(clsOf(cf.n))} জন্য এখন কোনো ${what} নেই। <button type="button" data-cp="0" class="underline text-brand-700 font-medium">সব শ্রেণির ${what} দেখুন</button></p>`; }
function progRender() {
  const f = p => clsMatch(p), open = PROGRAMS.filter(p => p.status !== "soon" && f(p)), soon = PROGRAMS.filter(p => p.status === "soon" && f(p));
  $("#programCards").innerHTML = open.length ? open.map(programCard).join("") : (cf.n ? noClsMsg("চলমান কোর্স") : "");
  $("#programSoon").innerHTML = soon.length ? soon.map(programCard).join("") : (cf.n ? noClsMsg("আসন্ন কোর্স") : "");
}


// Admission form
const fClass = $("#fClass"), fBatch = $("#fBatch"), fYear = $("#fYear");
PROGRAMS.forEach(p => fClass.insertAdjacentHTML("beforeend", `<option value="${p.id}">${esc(p.title)}${p.status === "soon" ? " (শীঘ্রই চালু হবে)" : ""}</option>`));
function fillBatches() {
  const p = PROGRAMS.find(x => x.id === fClass.value);
  if (!p) {
    fBatch.disabled = true; fBatch.innerHTML = '<option value="">-- আগে শ্রেণি / কোর্স নির্বাচন করুন --</option>';
    $("#yearWrap").classList.add("hidden"); fYear.innerHTML = ""; return;
  }
  fBatch.disabled = false;
  let html = '<option value="">-- ব্যাচ / বিষয় নির্বাচন করুন --</option>';
  if (p.groups.length) html += '<optgroup label="ব্যাচ">' + p.groups.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("") + "</optgroup>";
  if ((p.subjectClasses || []).length) html += '<optgroup label="বিষয়ভিত্তিক ক্লাস">' + p.subjectClasses.map(s => `<option value="বিষয়ভিত্তিক ক্লাস: ${esc(s)}">${esc(s)}</option>`).join("") + "</optgroup>";
  if (!p.groups.length && !(p.subjectClasses || []).length) html = '<option value="সাধারণ ব্যাচ" selected>সাধারণ ব্যাচ (আলাদা শাখা নেই)</option>';   // শাখা/বিষয় না থাকলে একটিই বিকল্প
  fBatch.innerHTML = html;
  if (p.examLabel) {
    $("#yearWrap").classList.remove("hidden");
    $("#yearLabel").textContent = p.examLabel + " পরীক্ষার সাল *";
    fYear.innerHTML = '<option value="">-- সাল নির্বাচন করুন --</option>' + EXAM_YEARS.map(y => `<option value="${esc(p.examLabel)} ${esc(y)}">${esc(p.examLabel)} ${esc(y)}</option>`).join("");
  } else { $("#yearWrap").classList.add("hidden"); fYear.innerHTML = ""; }
}
fClass.addEventListener("change", fillBatches);
document.addEventListener("click", e => { const b = e.target.closest(".applyBtn"); if (b) { fClass.value = b.dataset.prog; fillBatches(); } });

// Google Form pre-filled link → ফর্মের জমা দেওয়ার ঠিকানা ও প্রশ্নের entry আইডি বের করে
function parseFormLink(link) {
  try {
    if (!link) return null;
    const u = new URL(link), map = {};
    u.searchParams.forEach((val, key) => { if (/^entry\./.test(key)) map[val.trim().toUpperCase()] = key; });
    if (!map.NAME || !map.PHONE) return null;
    return { action: u.origin + u.pathname.replace(/\/viewform$/, "/formResponse"), map };
  } catch (_) { return null; }
}

// Bangla → English digits so Bangla-typed numbers also validate
const toEn = s => s.replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));
$("#admissionForm").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#formError"), ok = $("#formOk");
  err.classList.add("hidden"); ok.classList.add("hidden");
  const name = $("#fName").value.trim();
  const phone = toEn($("#fPhone").value.trim()).replace(/[\s-]/g, "");
  const prog = PROGRAMS.find(p => p.id === fClass.value);
  const batch = fBatch.value;
  const year = fYear.value;
  const note = $("#fNote").value.trim();
  let msg = "";
  if (name.length < 3) msg = "অনুগ্রহ করে সঠিক নাম লিখুন।";
  else if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(phone)) msg = "সঠিক মোবাইল নম্বর দিন (যেমন: 01712345678)।";
  else if (!prog) msg = "শ্রেণি / কোর্স নির্বাচন করুন।";
  else if (!batch) msg = "ব্যাচ / বিষয় নির্বাচন করুন।";
  else if (prog.examLabel && !year) msg = prog.examLabel + " পরীক্ষার সাল নির্বাচন করুন।";
  if (msg) { err.textContent = msg; err.classList.remove("hidden"); return; }

  const course = prog.title + (year ? " — " + year : "");
  const form = e.target, btn = $("#submitBtn"), label = btn.textContent;
  const text = `📝 নতুন ভর্তির আবেদন — সময় সোপান\n\nনাম: ${name}\nমোবাইল: ${phone}\nশ্রেণি/কোর্স: ${course}\nব্যাচ/বিষয়: ${batch}` + (note ? `\nমন্তব্য: ${note}` : "");
  btn.disabled = true; btn.textContent = "জমা হচ্ছে…";
  try {
    const gf = parseFormLink(CONFIG.googleFormLink);
    if (gf) {
      // আপনার Google Form-এ জমা (Responses ট্যাবে ও লিংক করা Sheet-এ দেখা যাবে)
      const params = new URLSearchParams();
      const put = (k, v) => { if (gf.map[k]) params.append(gf.map[k], v); };
      put("NAME", name); put("PHONE", phone); put("COURSE", course); put("BATCH", batch); put("NOTE", note || "—");
      await fetch(gf.action, { method: "POST", mode: "no-cors", body: params });
    } else if (CONFIG.applyScript) {
      // আপনার নিজের Google Apps Script — আবেদন Sheet-এ জমা হয় ও আপনার Gmail থেকে ইমেইল যায়
      await fetch(CONFIG.applyScript, {
        method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, phone, course, batch, note })
      });
    } else {
      const res = await fetch("https://formsubmit.co/ajax/" + CONFIG.email, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: "নতুন ভর্তির আবেদন — " + name, _template: "table", _honey: "",
          "শিক্ষার্থীর নাম": name, "মোবাইল": phone, "শ্রেণি/কোর্স": course, "ব্যাচ/বিষয়": batch, "মন্তব্য": note || "—"
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === "false") throw new Error("send failed");
    }
    try { exApi({ action: "apply", name, phone, course, batch, note, hp: "" }).catch(() => {}); } catch (_) {}   // অ্যাডমিন অ্যাপের তালিকার জন্য (ব্যর্থ হলেও আবেদন আটকায় না)
    ok.classList.remove("hidden");
    form.reset(); fillBatches();
  } catch (_) {
    err.innerHTML = `দুঃখিত, আবেদনটি পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন, অথবা <a class="underline font-semibold" target="_blank" rel="noopener" href="${waUrl(text)}">WhatsApp-এ আবেদন পাঠান</a>।`;
    err.classList.remove("hidden");
  } finally {
    btn.disabled = false; btn.textContent = label;
  }
});

// Online classes
const ytId = v => v.id || ((v.url || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/) || [])[1] || "";
const vids = VIDEOS.map(v => ({ ...v, vid: ytId(v) })).filter(v => v.vid);
const classes = ["সব", ...new Set(vids.map(v => v.cls).filter(Boolean))];
let activeCls = "সব";
function renderFilter() {
  const box = $("#classFilter");
  if (classes.length < 3) { box.innerHTML = ""; return; }
  box.innerHTML = classes.map(c =>
    `<button data-c="${esc(c)}" class="shrink-0 px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-medium ${c === activeCls ? "chip-active" : ""}">${esc(c)}</button>`).join("");
  box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { activeCls = b.dataset.c; renderFilter(); renderVideos(); }));
}
function renderVideos() {
  const grid = $("#videoGrid"), more = $("#ytMore");
  const ytBtn = `<a href="${esc(CONFIG.youtube)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">▶ YouTube চ্যানেলে সব ক্লাস দেখুন</a>`;
  if (!vids.length) {
    grid.className = "";
    grid.innerHTML = `<div class="max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
      <div class="text-5xl mb-3">🎬</div>
      <h3 class="font-semibold text-lg text-brand-800">আমাদের ক্লাসের ভিডিওগুলো YouTube-এ</h3>
      <p class="text-slate-600 text-sm mt-2 mb-5">সময় সোপানের সব ভিডিও ক্লাস দেখতে আমাদের চ্যানেলে যান এবং সাবস্ক্রাইব করে বেল (🔔) আইকন বাজিয়ে রাখুন।</p>${ytBtn}</div>`;
    more.innerHTML = ""; return;
  }
  more.innerHTML = ytBtn;
  const list = vids.filter(v => activeCls === "সব" || v.cls === activeCls);
  grid.innerHTML = list.map(v => `
    <article class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
      <div class="relative aspect-video bg-slate-800 grid place-items-center" data-vid="${esc(v.vid)}">
        <img loading="lazy" src="https://img.youtube.com/vi/${esc(v.vid)}/hqdefault.jpg" alt="" class="absolute inset-0 w-full h-full object-cover">
        <button class="playBtn relative w-16 h-16 rounded-full bg-white/90 grid place-items-center shadow-lg" aria-label="ভিডিও চালান"><svg viewBox="0 0 24 24" class="w-8 h-8 fill-brand-700 ml-1"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <div class="p-4">
        <div class="flex gap-2 mb-2">${v.cls ? `<span class="text-xs bg-brand-100 text-brand-800 rounded-full px-2.5 py-0.5">${esc(v.cls)}</span>` : ""}${v.subject ? `<span class="text-xs bg-amber-100 text-amber-700 rounded-full px-2.5 py-0.5">${esc(v.subject)}</span>` : ""}</div>
        <h3 class="font-semibold leading-snug">${esc(v.title || "ক্লাস ভিডিও")}</h3>
      </div>
    </article>`).join("");
  document.querySelectorAll(".playBtn").forEach(btn => btn.addEventListener("click", () => {
    const box = btn.closest("[data-vid]");
    box.innerHTML = `<iframe class="absolute inset-0 w-full h-full" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.vid)}?autoplay=1&rel=0" title="Class video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }));
}
renderFilter(); renderVideos();

// Notices
const colorMap  = { red: "bg-red-100 text-red-700", amber: "bg-amber-100 text-amber-700", teal: "bg-brand-100 text-brand-800" };
const borderMap = { red: "border-l-red-500", amber: "border-l-amber-500", teal: "border-l-brand-600" };
const COLOR_ALIAS = { red: "red", "লাল": "red", amber: "amber", "হলুদ": "amber", teal: "teal", "নীল": "teal", "সবুজ": "teal" };
function renderNotices(list) {
  const box = $("#noticeGrid");
  if (!list.length) { box.innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">এই মুহূর্তে কোনো নতুন নোটিশ নেই।</p>'; return; }
  box.innerHTML = list.map(n => {
    const c = COLOR_ALIAS[String(n.color || "").trim().toLowerCase()] || "teal";
    return `
  <article class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 border-l-4 ${borderMap[c]}">
    <div class="flex items-center justify-between gap-2 mb-2">
      <span class="text-xs rounded-full px-3 py-1 font-medium ${colorMap[c]}">${esc(n.type)}</span>
      <time class="text-xs text-slate-500">${esc(n.date)}</time>
    </div>
    <h3 class="font-semibold leading-snug">${esc(n.title)}</h3>
    <p class="text-sm text-slate-600 mt-1">${esc(n.body)}</p>
  </article>`; }).join("");
}
// CSV parser (quotes, commas, new lines)
function parseCSV(t) {
  const rows = []; let row = [], cur = "", q = false;
  t = t.replace(/^﻿/, "");
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && t[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
// ভর্তি চলছে ব্যানার (অ্যাডমিন অ্যাপ থেকে চালু/বন্ধ হয়)
if (CONFIG.examApi) {
  fetch(CONFIG.examApi + (CONFIG.examApi.includes("?") ? "&" : "?") + "action=banner&_=" + Math.floor(Date.now() / 60000), { cache: "no-store" })
    .then(r => r.json()).then(d => {
      if (!d || !d.ok || !d.on || !d.text) return;
      const key = "ssBanner" + (d.v || ""); try { if (localStorage.getItem(key)) return; } catch (e) {}
      const main = document.querySelector("main"); if (!main) return;
      let href = String(d.link || ""); if (href.charAt(0) === "#" && !document.querySelector(href)) href = "index.html" + href;
      const bar = document.createElement("div");
      bar.className = "bg-gold-500 text-brand-900 text-sm font-semibold flex items-center justify-center gap-3 px-4 py-2";
      bar.setAttribute("role", "status");
      const t = document.createElement(href ? "a" : "span"); t.textContent = d.text; if (href) { t.href = href; t.className = "underline underline-offset-2"; }
      const x = document.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "বন্ধ করুন"); x.textContent = "✕"; x.className = "shrink-0 px-2";
      x.onclick = () => { bar.remove(); try { localStorage.setItem(key, "1"); } catch (e) {} };
      bar.append(t, x); main.insertBefore(bar, main.firstChild);
    }).catch(() => {});
}
if (CONFIG.noticeSheet) {
  $("#noticeGrid").innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">নোটিশ লোড হচ্ছে…</p>';
  fetch(CONFIG.noticeSheet, { cache: "no-store" })
    .then(r => { if (!r.ok) throw new Error("bad"); return r.text(); })
    .then(t => {
      // কলাম: ধরন | তারিখ | শিরোনাম | বিবরণ | রং | দেখান?  (প্রথম সারি = শিরোনাম সারি)
      const list = parseCSV(t).slice(1)
        .filter(r => (r[2] || "").trim() && !/^(না|no|n|0|false|hide)$/i.test((r[5] || "").trim()))
        .map(r => ({ type: (r[0] || "").trim() || "নোটিশ", date: (r[1] || "").trim(), title: r[2].trim(), body: (r[3] || "").trim(), color: r[4] }))
        .reverse().slice(0, 6);   // সবার নিচের (নতুন) সারি সবার আগে দেখাবে
      renderNotices(list);
    })
    .catch(() => renderNotices(NOTICES));
} else if (CONFIG.examApi) {
  // নোটিশ এখন অ্যাডমিন পাতা থেকেই লেখা হয় (একই Google Sheet-এর "নোটিশ" ট্যাব)
  $("#noticeGrid").innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">নোটিশ লোড হচ্ছে…</p>';
  fetch(CONFIG.examApi + (CONFIG.examApi.includes("?") ? "&" : "?") + "action=notices&_=" + Date.now(), { cache: "no-store" })
    .then(r => r.json())
    .then(d => { if (d && d.ok && Array.isArray(d.items)) renderNotices(d.items); else renderNotices(NOTICES); })
    .catch(() => renderNotices(NOTICES));
} else {
  renderNotices(NOTICES);
}

/* ---------- অনলাইন পরীক্ষা / MCQ প্রতিযোগিতা ---------- */
// পরীক্ষা ও প্রশ্ন Google Sheet থেকে আসে (exam-backend.gs)। CONFIG.examApi ফাঁকা থাকলে এই অংশ লুকানো থাকবে।
const CLS_FILTER = ["প্রথম শ্রেণি", "দ্বিতীয় শ্রেণি", "তৃতীয় শ্রেণি", "চতুর্থ শ্রেণি", "পঞ্চম শ্রেণি", "ষষ্ঠ শ্রেণি", "সপ্তম শ্রেণি", "অষ্টম শ্রেণি", "নবম শ্রেণি", "দশম শ্রেণি", "একাদশ শ্রেণি", "দ্বাদশ শ্রেণি", "NU ভর্তি প্রস্তুতি", "MOWTS (English)", "Honor's (Compulsory English)", "Honor's (Economics)"];   // তৃতীয় (৩) থেকে দ্বাদশ (১২)
const EXAM_CLASSES = CLS_FILTER.concat(["অন্যান্য"]);
const EXAM_LETTERS = ["ক", "খ", "গ", "ঘ"];
const ex = { exams: [], offset: 0, run: null, tick: null, loaded: false };
// শ্রেণি অনুযায়ী ছাঁকনি (পরীক্ষা ও রিসোর্স দুই জায়গায় একই)। সাইন ইন করা শিক্ষার্থীর শ্রেণি জানা থাকলে নিজে থেকেই সেটি বাছা থাকে।
const cf = { n: 0, picked: false };
// ---- শ্রেণিভিত্তিক থিম: প্রতি শ্রেণির আলাদা রং (লোগো, নাম ও সোনালি রং সব শ্রেণিতেই একই থাকে) ----
const CLS_THEME = {"3": {"50": "#eefcfa", "100": "#d8f8f4", "500": "#2fdac3", "600": "#22bfaa", "700": "#1c9c8b", "800": "#15796c", "900": "#0f5249"}, "4": {"50": "#eefbf4", "100": "#daf6e6", "500": "#39d078", "600": "#2bb665", "700": "#239552", "800": "#1b7440", "900": "#124e2b"}, "5": {"50": "#f3fbef", "100": "#e4f5db", "500": "#6dcc3e", "600": "#5bb12f", "700": "#4a9127", "800": "#3a711e", "900": "#274d14"}, "6": {"50": "#fcf3ee", "100": "#f8e4d8", "500": "#e46b25", "600": "#c85919", "700": "#a34914", "800": "#7f3910", "900": "#56260b"}, "7": {"50": "#fceef0", "100": "#f8d8dd", "500": "#da2f4b", "600": "#bf223c", "700": "#9c1c31", "800": "#791526", "900": "#520f1a"}, "8": {"50": "#fbeef6", "100": "#f6daec", "500": "#d03999", "600": "#b62b83", "700": "#95236b", "800": "#741b53", "900": "#4e1238"}, "9": {"50": "#f9effa", "100": "#f1dbf5", "500": "#b641c8", "600": "#9d32ae", "700": "#81298e", "800": "#64206f", "900": "#44164b"}, "10": {"50": "#f3effb", "100": "#e4daf6", "500": "#713bce", "600": "#5e2db4", "700": "#4d2593", "800": "#3c1d72", "900": "#29134e"}, "11": {"50": "#eef7fc", "100": "#d8edf8", "500": "#23a5e7", "600": "#168eca", "700": "#1274a5", "800": "#0e5a81", "900": "#0a3d57"}, "12": {"50": "#fbf0ee", "100": "#f6deda", "500": "#d04d39", "600": "#b63d2b", "700": "#953223", "800": "#74271b", "900": "#4e1a12"}, "16": {"50": "#ebfcfe", "100": "#d2f8fe", "500": "#19cae6", "600": "#15aac1", "700": "#118a9c", "800": "#0e6d7c", "900": "#094953"}, "14": {"50": "#fefdec", "100": "#fdfad3", "500": "#dfd220", "600": "#bbb11b", "700": "#988f16", "800": "#787211", "900": "#504c0b"}, "15": {"50": "#f9f4f0", "100": "#f2e6de", "500": "#a67859", "600": "#8b654b", "700": "#71513d", "800": "#5a4130", "900": "#3c2b20"}, "13": {"50": "#f3f5f7", "100": "#e3e8ed", "500": "#6a83a0", "600": "#586f89", "700": "#485a70", "800": "#384657", "900": "#26303b"}};
const CLS_SHORT = ["প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ", "পঞ্চম", "ষষ্ঠ", "সপ্তম", "অষ্টম", "নবম", "দশম", "একাদশ", "দ্বাদশ", "NU ভর্তি", "MOWTS (English)", "Honor's (Compulsory English)", "Honor's (Economics)"];
const CLS_PICKABLE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const clsLabel = n => n === 13 ? "NU ভর্তি প্রস্তুতি" : n >= 14 ? CLS_SHORT[n - 1] : (CLS_SHORT[n - 1] || "") + " শ্রেণি";
const clsOf = n => clsLabel(n) + (n >= 14 ? "-এর" : "র");   // "…র জন্য" / "…-এর জন্য"
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(" ");
function applyTheme(n) {
  const r = document.documentElement, t = CLS_THEME[n];
  ["50", "100", "500", "600", "700", "800", "900"].forEach(k => { if (t) r.style.setProperty("--b" + k, hexRgb(t[k])); else r.style.removeProperty("--b" + k); });
  r.dataset.cls = n ? String(n) : "";
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t ? t["700"] : "#1b2aa6");
}
const LS_CLS = "ssCls";
(() => { try { const v = localStorage.getItem(LS_CLS); if (v !== null) { const n = +v; if (n === 0 || CLS_PICKABLE.includes(n)) { cf.n = n; cf.picked = true; } } } catch (e) {} applyTheme(cf.n); })();
function clsGridHtml() {
  return '<button type="button" data-cp="0" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold text-sm col-span-3 sm:col-span-1 md:col-span-1' + (!cf.n ? ' ring-4 ring-gold-400' : '') + '">সব শ্রেণি</button>'
    + CLS_PICKABLE.map(n => `<button type="button" data-cp="${n}" style="background:${CLS_THEME[n]["700"]}" class="py-3 rounded-xl text-white font-semibold text-sm shadow-sm hover:opacity-90${cf.n === n ? " ring-4 ring-gold-400" : ""}">${n === 13 ? "NU ভর্তি" : clsLabel(n)}</button>`).join("");
}
// সাইন-ইন করা সাধারণ অ্যাকাউন্টের শ্রেণি প্রোফাইলে তালাবদ্ধ: হোম/ফিল্টারে বদলানো যায় না (বদলাতে প্রোফাইল থেকে অনুরোধ)। শুধু বিশেষ (পূর্ণ-দর্শন) অ্যাকাউন্ট বদলাতে পারে।
function clsLockedTo() {
  try { const p = au.user && au.profile; if (!p || p.fv || !p.cls || !p.clsLocked) return 0; const n = clsNum(p.cls); return CLS_PICKABLE.includes(n) ? n : 0; } catch (e) { return 0; }
}
function clsUiSync() {
  const lk = clsLockedTo();
  const cp = $("#clsPick"); if (cp) cp.style.display = lk ? "none" : "";
  const g = $("#clsGridHome"); if (g) g.innerHTML = clsGridHtml();
  const st = $("#clsStrip");
  if (st && lk) st.innerHTML = `<span class="font-semibold">🎓 ${clsLabel(lk)}</span><span class="hidden sm:inline text-slate-600">— সাইট শুধু তোমার শ্রেণির জন্য</span><span class="text-xs text-slate-500">(বদলাতে চাইলে "আমার পাতা"য় অনুরোধ পাঠাও)</span>`;
  else if (st) st.innerHTML = cf.n
    ? `<span class="font-semibold">🎓 ${clsLabel(cf.n)}</span><span class="hidden sm:inline text-slate-600">— সাইট এখন শুধু এই শ্রেণির জন্য</span><button type="button" data-cstrip="pick" class="underline font-medium">শ্রেণি বদলান</button><button type="button" data-cp="0" class="underline font-medium">সব শ্রেণি দেখুন</button>`
    : `<span>🎓 নিজের শ্রেণি বেছে নিলে সাইট তোমার জন্য সাজবে</span><button type="button" data-cstrip="pick" class="px-3 py-1 rounded-full bg-brand-700 text-white font-semibold">শ্রেণি বাছুন</button>`;
}
function clsStripInit() {
  const main = document.querySelector("main"); if (!main || $("#clsStrip")) return;
  const d = document.createElement("div"); d.id = "clsStrip"; d.className = "bg-brand-50 border-b border-brand-100 text-brand-800 text-sm flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2";
  main.insertBefore(d, main.firstChild);
}
function clsModal() {
  if (clsLockedTo()) return;
  let m = $("#clsModalBox");
  if (!m) { m = document.createElement("div"); m.id = "clsModalBox"; m.className = "fixed inset-0 z-[80] bg-black/60 flex items-end sm:items-center justify-center p-4 hidden"; document.body.appendChild(m); m.addEventListener("click", e => { if (e.target === m) m.classList.add("hidden"); }); }
  m.innerHTML = `<div class="bg-white rounded-2xl p-5 w-full max-w-md" role="dialog" aria-label="শ্রেণি বাছুন"><div class="flex items-center justify-between mb-3"><h3 class="font-bold text-lg text-brand-800">🎓 তুমি কোন শ্রেণিতে পড়ো?</h3><button type="button" data-cm="x" class="px-2 text-xl" aria-label="বন্ধ">✕</button></div><div class="grid grid-cols-3 gap-2">${clsGridHtml()}</div></div>`;
  m.classList.remove("hidden");
}
document.addEventListener("click", e => {
  const cp = e.target.closest("[data-cp]"); if (cp) { clsPick(+cp.dataset.cp); const m = $("#clsModalBox"); if (m) m.classList.add("hidden"); return; }
  if (e.target.closest("[data-cstrip]")) { if ($("#clsPick") && !$("#clsPick").classList.contains("pg-off")) { $("#clsPick").scrollIntoView({ behavior: "smooth", block: "center" }); } else clsModal(); return; }
  if (e.target.closest("[data-cm]")) { $("#clsModalBox").classList.add("hidden"); }
});
const clsNum = label => { const i = CLS_FILTER.indexOf(label); return i < 0 ? 0 : i + 1; };
const clsMatch = it => !cf.n || !it.classes || !it.classes.length || it.classes.includes(cf.n);
function clsOptions() { return '<option value="0">সব শ্রেণি</option>' + CLS_FILTER.map((c, i) => `<option value="${i + 1}" ${cf.n === i + 1 ? "selected" : ""}>${c}</option>`).join(""); }
function clsSync() { const lk = clsLockedTo(); ["#exFilterCls", "#resCls"].forEach(id => { const s = $(id); if (s) { s.innerHTML = lk ? `<option value="${lk}" selected>${CLS_FILTER[lk - 1]}</option>` : clsOptions(); s.disabled = !!lk; } }); clsUiSync(); }
function clsRefresh() {
  applyTheme(cf.n); clsSync();
  if (ex.loaded) exRender();
  resRender(); if (typeof rtRender === "function" && rt.items) rtRender(); if (typeof crRender === "function") crRender(); progRender();
  if (cf.n && honor.d) { const l = CLS_FILTER[cf.n - 1]; if (honor.d.classes.some(c => c.cls === l)) honor.cls = l; honorRender(); }
}
function clsPick(n) { const lk = clsLockedTo(); if (lk && n !== lk) return; cf.n = n; cf.picked = true; if (lk) { clsRefresh(); return; } try { localStorage.setItem(LS_CLS, String(n)); } catch (e) {} clsRefresh(); }
function clsFromProfile() {
  const lk = clsLockedTo();
  if (lk) { cf.n = lk; cf.picked = true; clsRefresh(); return; }
  if (cf.picked) return;
  const n = au.profile ? clsNum(au.profile.cls) : 0;
  if (n && n !== cf.n && CLS_PICKABLE.includes(n)) { cf.n = n; clsRefresh(); }
}
clsStripInit(); clsSync(); progRender();
$("#exFilterCls").addEventListener("change", e => clsPick(+e.target.value));
$("#exSearch").addEventListener("input", () => exRender());

const bnD = s => String(s).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const fmtMS = s => { s = Math.max(0, Math.round(s)); return bnD(String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0")); };
const fmtDT = ms => { try { const o = { timeZone: "Asia/Dhaka" }; return new Intl.DateTimeFormat("bn-BD", Object.assign({ day: "numeric", month: "long" }, o)).format(ms) + ", " + new Intl.DateTimeFormat("bn-BD", Object.assign({ hour: "numeric", minute: "2-digit", hour12: true }, o)).format(ms); } catch (e) { return new Date(ms).toLocaleString(); } };
const exNow = () => Date.now() + ex.offset;
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const au = { fb: null, user: null, profile: null, then: null, ready: false };
async function exPost(params) {
  if (au.user) { try { params.idt = await au.user.getIdToken(); } catch (e) {} }
  const r = await fetch(CONFIG.examApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(params) });
  if (!r.ok) throw new Error("net");
  return r.json();
}
// ছবি: ফোনের যেকোনো ছবি বেছে নিলে মাঝখান থেকে বর্গাকারে কেটে ১৬০×১৬০ ছোট করা হয় (প্রায় ৮–১৫ KB)
function photoShrink(file) {
  return new Promise((ok, no) => {
    if (!file || !/^image\//.test(file.type)) return no(new Error("type"));
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const S = 160, c = document.createElement("canvas"); c.width = c.height = S;
      const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2;
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, S, S); g.drawImage(img, sx, sy, m, m, 0, 0, S, S);
      URL.revokeObjectURL(url);
      let q = 0.78, d = c.toDataURL("image/jpeg", q);
      while (d.length > 30000 && q > 0.3) { q -= 0.1; d = c.toDataURL("image/jpeg", q); }
      ok(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("load")); };
    img.src = url;
  });
}
const avatarHtml = (photo, name, size) => photo
  ? `<img src="${esc(photo)}" alt="" class="rounded-full object-cover shrink-0" style="width:${size}px;height:${size}px">`
  : `<span class="rounded-full bg-brand-100 text-brand-700 font-bold grid place-items-center shrink-0" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.45)}px">${esc(((name || "?").trim()[0] || "?").toUpperCase())}</span>`;
async function exApi(params) {
  if (au.user) { try { params.idt = await au.user.getIdToken(); } catch (e) {} }
  const u = new URL(CONFIG.examApi);
  Object.keys(params).forEach(k => u.searchParams.set(k, params[k]));
  u.searchParams.set("_", Date.now());
  const r = await fetch(u.toString(), { cache: "no-store" });
  if (!r.ok) throw new Error("net");
  const d = await r.json();
  if (d && d.code === "auth" && au.fb) { au.fb.signOut().catch(() => {}); }   // মেয়াদোত্তীর্ণ সাইন ইন
  return d;
}
const NET_MSG = "ইন্টারনেট সংযোগে সমস্যা হচ্ছে। সংযোগ দেখে আবার চেষ্টা করুন।";

// টোকেন থেকে নির্দিষ্ট (প্রতি শিক্ষার্থীর জন্য আলাদা) এলোমেলো ক্রম
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}
function shuffled(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ----- তালিকা ----- */
function exStatus(e) { const n = exNow(); return n < e.start ? "upcoming" : (n <= e.end ? "live" : "ended"); }
function exFetchList() {
  return exApi({ action: "list" }).then(d => {
    if (!d.ok) throw new Error("bad");
    ex.offset = d.now - Date.now();
    ex.hidden = d.hidden || 0; ex.exams = d.exams; ex.loaded = true; ex.settings = d.pay || {}; ex.enrolled = !!d.enrolled; tkSet(d.tokens);
    return d;
  });
}
// ---- ⋯ আরও মেনু ----
(function () {
  const b = $("#moreBtn"), m = $("#moreMenu"); if (!b || !m) return;
  const set = o => { m.classList.toggle("hidden", !o); b.setAttribute("aria-expanded", String(o)); };
  b.addEventListener("click", e => { e.stopPropagation(); set(m.classList.contains("hidden")); });
  m.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", e => { if (!e.target.closest("#moreWrap")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();

// ---- সোপান সম্মাননা ----
const honor = { d: null, tab: "m", cls: "", photos: {} };
const MEDAL = ["🥇", "🥈", "🥉"];
function honorRow(r, showCls) {
  const m = r.rank <= 3 ? MEDAL[r.rank - 1] : bnD(r.rank);
  return `<div class="flex items-center gap-3 py-2 border-t border-slate-100 first:border-0"><span class="w-8 text-center text-lg shrink-0">${m}</span>
    <span class="min-w-0 flex-1"><span class="font-semibold text-slate-800">${esc(r.name || "—")}</span>${showCls && r.cls ? ` <span class="text-xs text-slate-500">(${esc(r.cls)})</span>` : ""}</span>
    <span class="text-right shrink-0"><span class="font-bold text-brand-700">${bnD(r.pct)}%</span>${r.got !== undefined ? `<span class="block text-[11px] text-slate-500">${bnD(r.got)}/${bnD(r.total)}</span>` : (r.exams ? `<span class="block text-[11px] text-slate-500">${bnD(r.exams)}টি পরীক্ষা</span>` : "")}</span></div>`;
}
function honorRender() {
  const d = honor.d; if (!d) return;
  const mb = $("#hTabM"), eb = $("#hTabE"), body = $("#honorBody");
  mb.textContent = bnD(d.monthLabel) + "-এর সেরা";
  [[mb, "m"], [eb, "e"]].forEach(([b, k]) => { const on = honor.tab === k; b.setAttribute("aria-selected", on); b.className = "px-4 py-2 rounded-full text-sm font-semibold border " + (on ? "bg-brand-700 text-white border-brand-700" : "bg-white text-brand-700 border-brand-200 hover:bg-brand-50"); });
  if (honor.tab === "m") {
    if (!d.classes.length) { body.innerHTML = '<p class="text-center text-slate-500">এই মাসের ফল এখনো যোগ হয়নি। <button type="button" id="hGoE" class="underline text-brand-700">পরীক্ষা অনুযায়ী সেরাদের দেখুন</button></p>'; const g = $("#hGoE"); if (g) g.onclick = () => { honor.tab = "e"; honorRender(); }; return; }
    if (!d.classes.some(c => c.cls === honor.cls)) honor.cls = d.classes[0].cls;
    const cur = d.classes.find(c => c.cls === honor.cls);
    body.innerHTML = `<div class="flex flex-wrap justify-center gap-2 mb-5">${d.classes.map(c => `<button type="button" data-hc="${esc(c.cls)}" class="px-3 py-1.5 rounded-full text-sm border ${c.cls === honor.cls ? "bg-gold-500 text-white border-gold-500" : "bg-white text-slate-700 border-slate-300"}">${esc(c.cls)}</button>`).join("")}</div>
      <div class="max-w-md mx-auto bg-white rounded-2xl border border-amber-200 shadow-sm p-4"><p class="font-bold text-brand-800 mb-1">${esc(cur.cls)} — ${bnD(esc(d.monthLabel))}</p><p class="text-xs text-slate-500 mb-2">এই মাসের সব পরীক্ষার গড় নম্বরের ভিত্তিতে</p>${cur.list.map(r => honorRow(r, false)).join("")}</div>`;
    body.querySelectorAll("[data-hc]").forEach(b => b.onclick = () => { honor.cls = b.dataset.hc; honorRender(); });
  } else {
    if (!d.exams.length) { body.innerHTML = '<p class="text-center text-slate-500">এখনো কোনো পরীক্ষার সম্মাননা যোগ হয়নি।</p>'; return; }
    body.innerHTML = `<div class="grid md:grid-cols-2 gap-4">${d.exams.map((g, i) => `<details class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4" ${i < 2 ? "open" : ""}>
      <summary class="cursor-pointer list-none flex items-start justify-between gap-2"><span class="min-w-0"><span class="block font-bold text-brand-800">${esc(g.title)}</span><span class="block text-xs text-slate-500">${g.date ? bnD(esc(g.date)) + " • " : ""}${bnD(g.count)} জন অংশ নিয়েছে</span></span>
      <span class="shrink-0 text-[11px] rounded-full px-2 py-0.5 ${g.kind === "online" ? "bg-sky-100 text-sky-800" : "bg-emerald-100 text-emerald-800"}">${g.kind === "online" ? "অনলাইন" : "অফলাইন"}</span></summary>
      <div class="mt-2">${g.top.map(r => honorRow(r, true)).join("")}</div></details>`).join("")}</div>`;
  }
}
function honorStars() {
  const box = $("#honorStars"), st = honor.d.stars || [];
  if (!st.length) { box.classList.add("hidden"); return; }
  box.classList.remove("hidden");
  box.innerHTML = `<div class="flex gap-4 overflow-x-auto pb-2 snap-x">${st.map(x => `<div class="snap-start shrink-0 w-40 bg-white rounded-2xl border border-amber-200 shadow-sm p-3 text-center">
    <div class="mx-auto mb-2 flex justify-center" data-pk="${esc(x.pk)}">${avatarHtml("", x.name, 72)}</div>
    <p class="font-bold text-slate-800 truncate">${esc(x.name)}</p><p class="text-xs text-slate-500 truncate">${esc(x.cls)}</p>
    <p class="text-sm font-bold text-brand-700 mt-1">${bnD(x.pct)}%</p><p class="text-[11px] text-slate-500 line-clamp-2">${esc(x.why)}</p><button type="button" data-card="${esc(x.pk)}" class="mt-2 w-full text-xs py-1.5 rounded-lg border border-amber-400 text-amber-800 font-semibold">🖼 কার্ড</button></div>`).join("")}</div>`;
  box.querySelectorAll("[data-card]").forEach(b => b.addEventListener("click", () => { const x = st.find(y => y.pk === b.dataset.card); if (x) honorCard(x); }));
  box.querySelectorAll("[data-pk]").forEach(el => {
    const k = el.dataset.pk, nm = (st.find(x => x.pk === k) || {}).name;
    const put = ph => { if (ph && /^data:image\/jpeg;base64,/.test(ph)) el.innerHTML = avatarHtml(ph, nm, 72); };
    if (honor.photos[k]) return put(honor.photos[k]);
    exApi({ action: "honor_photo", k }).then(r => { if (r && r.ok) { honor.photos[k] = r.photo; put(r.photo); } }).catch(() => {});
  });
}
function honorLoad() {
  exApi({ action: "honor" }).then(d => {
    if (!d || !d.ok || (!d.exams.length && !d.classes.length)) return;
    honor.d = d;
    $("#honor").classList.remove("hidden");
    document.querySelectorAll(".honorNav").forEach(a => a.classList.remove("hidden"));
    $("#hTabM").onclick = () => { honor.tab = "m"; honorRender(); };
    $("#hTabE").onclick = () => { honor.tab = "e"; honorRender(); };
    honor.tab = d.classes.length ? "m" : "e";
    honorStars(); honorRender();
  }).catch(() => {});
}
function exLoad() {
  const grid = $("#examGrid");
  $("#exams").classList.remove("hidden");
  document.querySelectorAll(".examNav").forEach(a => a.classList.remove("hidden"));
  if (!ex.exams.length) grid.innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">পরীক্ষার তালিকা লোড হচ্ছে…</p>';
  return exFetchList().then(() => { exRender(); dailyLoad(); resLoad(); rtLoad(); crLoad(); honorLoad(); if (!lr.hashDone) { lr.hashDone = true; lrHash(); } exDeep(); }).catch(() => {
    if (!ex.exams.length) grid.innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">এই মুহূর্তে পরীক্ষার তালিকা আনা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।</p>';
  });
}
function exAction(e, st) {
  const id = esc(e.id);
  if (st === "upcoming") return `<div class="w-full py-3 rounded-xl bg-slate-100 text-slate-500 text-center font-medium">${esc(fmtDT(e.start))} থেকে শুরু</div>`;
  if (st !== "live") return "";
  if (e.access === "login") return `<button type="button" data-act="login-start" data-id="${id}" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">🔒 সাইন ইন করে পরীক্ষা দিন</button>`;
  if (e.access === "locked") return `<button type="button" data-act="start" data-id="${id}" class="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-semibold">🪙 ${bnD(e.fee)} টোকেন দিয়ে পরীক্ষা দিন</button>`;
  if (e.access === "pending") return `<div class="w-full py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-center font-medium">⏳ পেমেন্ট যাচাই চলছে</div>`;
  return `<button type="button" data-act="start" data-id="${id}" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">পরীক্ষা দিন</button>`;
}
// ---- পরীক্ষা খোঁজা: নাম, অধ্যায়/বিষয় ও শ্রেণি ধরে; বাংলা-ইংরেজি সংখ্যা সমান; কিছু সমার্থক শব্দও ধরে ----
const EX_SYN = [["গণিত", "অঙ্ক", "math", "maths", "mathematics"], ["ইংরেজি", "english"], ["বিজ্ঞান", "science"], ["পদার্থ", "পদার্থবিজ্ঞান", "physics"], ["রসায়ন", "chemistry"], ["জীব", "জীববিজ্ঞান", "biology"], ["হিসাব", "হিসাববিজ্ঞান", "accounting"], ["ব্যবসায়", "ব্যবসা", "business"], ["অর্থনীতি", "economics"], ["আইসিটি", "ict", "তথ্য ও যোগাযোগ প্রযুক্তি"], ["বাংলা", "bangla", "bengali"], ["উচ্চতর গণিত", "higher math"]];
const exNorm = t => String(t || "").normalize("NFC").replace(/[\u200c\u200d]/g, "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)).toLowerCase();
function exHay(e) {
  const names = ((e.classes && e.classes.length) ? e.classes : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]).map(n => (CLS_NAMES_BN[n - 1] || "") + " " + n + " class " + n);
  return exNorm([e.title, e.kind, e.chapter, e.cls, names.join(" "), "শ্রেণি", "class"].join(" "));
}
const CLS_NAMES_BN = ["প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ", "পঞ্চম", "ষষ্ঠ", "সপ্তম", "অষ্টম", "নবম", "দশম", "একাদশ", "দ্বাদশ", "NU ভর্তি", "MOWTS (English)", "Honor's (Compulsory English)", "Honor's (Economics)"];
function exSearchMatch(e, q) {
  const hay = exHay(e), toks = exNorm(q).split(/[\s,;]+/).filter(Boolean);
  return toks.every(t => {
    const vars = [t];
    EX_SYN.forEach(g => { const ng = g.map(exNorm); if (ng.some(w => w.includes(t) || (t.length >= 2 && t.includes(w)))) ng.forEach(w => vars.push(w)); });
    return vars.some(v => hay.includes(v));
  });
}
function hidNote(n) {
  if (!n) return "";
  const t = au && au.user ? `🔒 ${bnD(n)}টি কনটেন্ট অন্য শ্রেণির জন্য, তাই এখানে দেখানো হচ্ছে না। অন্য শ্রেণির কিছু দেখতে চাইলে প্রোফাইল থেকে "শ্রেণি বদলাতে চাই" অনুরোধ পাঠান।`
    : `🔒 ${bnD(n)}টি কনটেন্ট শুধু নির্দিষ্ট শ্রেণির শিক্ষার্থীদের জন্য। সাইন ইন করে আপনার শ্রেণি বেছে নিলে সেগুলো দেখা যাবে।`;
  return `<p class="md:col-span-2 lg:col-span-3 text-sm text-center rounded-xl bg-slate-50 border border-slate-200 text-slate-600 px-3 py-2">${t}</p>`;
}
function exRender() { exRender0(); const g = $("#examGrid"); if (g && ex.hidden) g.insertAdjacentHTML("afterbegin", hidNote(ex.hidden)); }
function exRender0() {
  const grid = $("#examGrid");
  const q = ($("#exSearch") || {}).value || "";
  const base = ex.exams.filter(clsMatch), all = q.trim() ? base.filter(e => exSearchMatch(e, q)) : base;
  if (q.trim() && ex.exams.length && !all.length) {
    const other = ex.exams.filter(e => exSearchMatch(e, q)).length;
    grid.innerHTML = `<div class="md:col-span-2 lg:col-span-3 text-center text-slate-600"><p>"${esc(q.trim())}" নামে কোনো পরীক্ষা পাওয়া যায়নি।${other && cf.n ? ` অন্য শ্রেণিতে ${bnD(other)}টি পরীক্ষা আছে — "সব শ্রেণি" বেছে দেখুন।` : ""}</p><button type="button" id="exSearchClr" class="mt-3 px-4 py-2 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">সব পরীক্ষা দেখুন</button></div>`;
    $("#exSearchClr").onclick = () => { $("#exSearch").value = ""; exRender(); };
    return;
  }
  if (ex.exams.length && !all.length) { grid.innerHTML = `<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">${esc(CLS_FILTER[cf.n - 1] || "")}-এর জন্য এখন কোনো পরীক্ষা নেই। "সব শ্রেণি" বেছে অন্য শ্রেণির পরীক্ষা দেখতে পারেন।</p>`; return; }
  if (!ex.exams.length) { grid.innerHTML = '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">এখন কোনো পরীক্ষা নেই — শীঘ্রই নতুন পরীক্ষা আসছে। নোটিশ বোর্ডে নজর রাখুন।</p>'; return; }
  const drill = exDrill(all);
  if (drill.html) { grid.innerHTML = drill.html; return; }
  const order = { live: 0, upcoming: 1, ended: 2 };
  let list = drill.list.slice().sort((a, b) => {
    const sa = exStatus(a), sb = exStatus(b);
    return order[sa] - order[sb] || (sa === "ended" ? b.end - a.end : a.start - b.start);
  });
  const exMode = ssSort.mode("exam", "st");
  list = ssSort.sort(list, exMode, { id: e => e.id, subject: e => e.subject || e.kind, chapter: e => e.chapter, time: e => e.start || 0, todo: e => exStatus(e) !== "ended", title: e => e.title });
  const sortBar = ssSort.bar("exam", { modes: ["st", "ch", "new", "old", "fav", "sub", "todo"], def: "st", subjects: [...new Set(drill.list.map(e => e.subject || e.kind).filter(Boolean))] });
  const badge = { live: ["চলমান", "bg-emerald-100 text-emerald-800"], upcoming: ["শীঘ্রই", "bg-amber-100 text-amber-800"], ended: ["শেষ হয়েছে", "bg-slate-100 text-slate-600"] };
  grid.innerHTML = list.map(e => {
    const st = exStatus(e), b = badge[st];
    const canReview = exNow() >= e.reviewAt;
    const unlocked = e.paid && e.fee > 0 && e.access === "granted";
    return `<article class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="flex items-center gap-1">${ssSort.star(e.id)}<span class="text-xs rounded-full px-3 py-1 font-medium ${b[1]}">${b[0]}</span></span>
        ${e.paid && e.fee > 0 ? `<span class="text-xs rounded-full px-3 py-1 font-semibold ${unlocked ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-gold-500/15 text-amber-800 border border-amber-300"}">${unlocked ? "✔ আনলক" : "🪙 " + bnD(e.fee) + " টোকেন"}</span>` : `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-sky-50 text-sky-700 border border-sky-200">ফ্রি</span>`}
      </div>
      <h3 class="font-semibold text-lg text-brand-800 leading-snug">${esc(e.title)}</h3>
      ${e.kind ? `<p class="mt-1"><span class="text-[11px] rounded-full bg-gold-500/15 text-amber-800 border border-amber-300 px-2 py-0.5 font-medium">${esc(e.kind)}</span></p>` : ""}
      ${e.chapter ? `<p class="text-sm text-brand-700 mt-0.5">📖 ${esc(e.chapter)}</p>` : ""}
      ${e.classes && e.classes.length ? `<div class="flex flex-wrap gap-1 mt-1.5">${e.classes.map(n => `<span class="text-[11px] rounded-full bg-brand-50 text-brand-800 px-2 py-0.5">${CLS_NAMES_BN[n - 1] || bnD(n)}</span>`).join("")}</div>` : e.cls ? `<p class="text-xs text-slate-500 mt-0.5">${esc(e.cls)}</p>` : ""}
      <ul class="text-sm text-slate-600 mt-3 space-y-1">
        <li>📝 ${bnD(e.count)}টি প্রশ্ন &nbsp;•&nbsp; ⏱ ${bnD(e.dur)} মিনিট</li>
        <li>🗓 ${esc(fmtDT(e.start))} — ${esc(fmtDT(e.end))}</li>
      </ul>
      <div class="mt-auto pt-4 grid gap-2">
        ${exAction(e, st)}
        <div class="grid grid-cols-${st === "ended" && canReview ? 2 : 1} gap-2">
          ${st !== "upcoming" ? `<button type="button" data-act="board" data-id="${esc(e.id)}" class="py-2.5 rounded-xl border-2 border-brand-700 text-brand-700 hover:bg-brand-50 font-semibold text-sm">🏆 র‍্যাংকিং</button>` : ""}
          ${st === "ended" && canReview ? `<button type="button" data-act="review" data-id="${esc(e.id)}" class="py-2.5 rounded-xl border-2 border-gold-500 text-amber-700 hover:bg-amber-50 font-semibold text-sm">✅ সঠিক উত্তর</button>` : ""}
        </div>
        ${exShareBtn(e)}
      </div>
    </article>`;
  }).join("");
  grid.insertAdjacentHTML("afterbegin", sortBar);
  if (drill.nav) grid.insertAdjacentHTML("afterbegin", drill.nav);
}
window.ssSortRedraw = window.ssSortRedraw || {}; window.ssSortRedraw.exam = () => exRender();
/* ===== পরীক্ষার কার্ড-পদ্ধতি: শ্রেণি → ধরন → পরীক্ষা ===== */
const exd = { c: 0, s: "", ch: "", k: "", flat: false };
function exdGo(st, noPush) {
  exd.c = st.c || 0; exd.s = st.s || ""; exd.ch = st.ch || ""; exd.k = st.k || ""; exd.flat = !!st.flat;
  if (!noPush) { try { history.pushState({ exd: 1, c: exd.c, s: exd.s, ch: exd.ch, k: exd.k, flat: exd.flat }, ""); } catch (e) {} }
  exRender(); const g = $("#examGrid"); if (g) window.scrollTo({ top: Math.max(0, g.getBoundingClientRect().top + scrollY - 160) });
}
window.addEventListener("popstate", ev => { if (!$("#examGrid") || !$("#exams")) return; const st = ev.state && ev.state.exd ? ev.state : {}; exd.c = st.c || 0; exd.s = st.s || ""; exd.ch = st.ch || ""; exd.k = st.k || ""; exd.flat = !!st.flat; exRender(); });
// শ্রেণি → বিষয় → অধ্যায় → ধরন → পরীক্ষা (যে ধাপে একটাই বিকল্প, সেটি বাদ যায়)
function exDrill(all) {
  const W = "md:col-span-2 lg:col-span-3";
  const bk = (k, label) => `<button type="button" data-exback="${k}" class="px-3 py-1.5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-brand-700">← ${label}</button>`;
  if (exd.flat) return { list: all, nav: `<div class="${W} flex items-center gap-2">${bk("root", "কার্ড দেখুন")}<span class="text-sm text-slate-500">সব পরীক্ষা (${bnD(all.length)}টি)</span></div>` };
  const lk = clsLockedTo(), own = lk || cf.n || 0;
  const inCls = (e, n) => !e.classes || !e.classes.length || e.classes.includes(n);
  const clsAvail = CLS_PICKABLE.filter(n => (!own || n === own) && all.some(e => inCls(e, n)));
  if (!clsAvail.length) return { list: all };
  let c = exd.c; if (own && clsAvail.length === 1) c = clsAvail[0]; if (c && !clsAvail.includes(c)) c = 0;
  const single = own && clsAvail.length === 1;
  const th = n => { const t = typeof CLS_THEME !== "undefined" && CLS_THEME[n]; return t ? [t["700"], t["900"] || t["800"]] : ["#1b2aa6", "#12197a"]; };
  const flatBtn = `<div class="${W} text-center mt-1"><button type="button" data-exflat="1" class="text-sm text-brand-700 underline underline-offset-4">📋 সব পরীক্ষা এক তালিকায় দেখুন</button></div>`;
  const srt = (x, y, last) => x === last ? 1 : y === last ? -1 : x.localeCompare(y, "bn");
  const live = its => { const n = its.filter(e => exStatus(e) === "live").length; return n ? ` • 🔴 ${bnD(n)} চলছে` : ""; };
  const ICON = { "বিজ্ঞান": "🔬", "গণিত": "📐", "ইংরেজি": "🔤", "বাংলা": "📖", "ICT": "💻", "আইসিটি": "💻", "অর্থনীতি": "📈", "হিসাব": "🧮", "ব্যবসায়": "💼", "পদার্থ": "⚛️", "রসায়ন": "🧪", "জীব": "🧬" };
  const icon = nm => { for (const k in ICON) if (String(nm).includes(k)) return ICON[k]; return "📘"; };
  if (!c) {
    return { html: clsAvail.map(n => { const its = all.filter(e => inCls(e, n)), [a, b] = th(n), lv = its.filter(e => exStatus(e) === "live").length;
      return `<button type="button" data-exc="${n}" class="text-left rounded-2xl p-5 text-white shadow-md active:scale-95 transition" style="background:linear-gradient(135deg,${a},${b})"><span class="text-3xl">🎓</span><span class="block font-bold text-lg mt-2 leading-snug">${esc(clsLabel(n))}</span><span class="block text-sm opacity-90 mt-1">${bnD(its.length)}টি পরীক্ষা</span>${lv ? `<span class="inline-block mt-2 text-xs bg-white/25 rounded-full px-2 py-0.5">🔴 ${bnD(lv)}টি চলছে</span>` : ""}</button>`; }).join("") + flatBtn };
  }
  const mine = all.filter(e => inCls(e, c)), cname = clsLabel(c), [a0] = th(c);
  const sOf = e => (e.subject || "").trim() || "অন্যান্য", chOf = e => (e.chapter || "").trim() || "সাধারণ", kOf = e => (e.kind || "").trim() || "অন্যান্য";
  const card = (attr, val, ic, name, its) => `<button type="button" data-${attr}="${esc(val)}" class="text-left rounded-2xl p-5 bg-white border border-slate-200 shadow-sm active:scale-95 transition" style="border-top:5px solid ${a0}"><span class="text-3xl">${ic}</span><span class="block font-bold text-lg mt-2 text-brand-800 leading-snug">${esc(name)}</span><span class="block text-sm text-slate-500 mt-1">${bnD(its.length)}টি পরীক্ষা${live(its)}</span></button>`;
  const crumb = (backKey, backLabel, parts) => `<div class="${W} flex items-center flex-wrap gap-2">${backKey ? bk(backKey, backLabel) : ""}<span class="text-sm text-slate-500">${parts.map(esc).join(" › ")}</span></div>`;
  // বিষয়
  if (exd.s && !mine.some(e => sOf(e) === exd.s)) { exd.s = ""; exd.ch = ""; exd.k = ""; }
  if (!exd.s) {
    const subs = [...new Set(mine.map(sOf))].sort((x, y) => srt(x, y, "অন্যান্য"));
    return { html: crumb(single ? "" : "c", "শ্রেণি", [cname]) + subs.map(sb => card("exs", sb, icon(sb), sb, mine.filter(e => sOf(e) === sb))).join("") + flatBtn };
  }
  const inS = mine.filter(e => sOf(e) === exd.s);
  // অধ্যায়
  const chs = [...new Set(inS.map(chOf))].sort((x, y) => (lsNum(x) - lsNum(y)) || srt(x, y, "সাধারণ"));
  if (exd.ch && !chs.includes(exd.ch)) { exd.ch = ""; exd.k = ""; }
  if (chs.length > 1 && !exd.ch) return { html: crumb("s", "বিষয়", [cname, exd.s]) + chs.map(ch => card("exch", ch, "📖", ch, inS.filter(e => chOf(e) === ch))).join("") + flatBtn };
  const ch = exd.ch || chs[0], inCh = inS.filter(e => chOf(e) === ch);
  // ধরন
  const kinds = [...new Set(inCh.map(kOf))].sort((x, y) => EX_KINDS_ORDER(x) - EX_KINDS_ORDER(y));
  if (exd.k && !kinds.includes(exd.k)) exd.k = "";
  const path = [cname, exd.s].concat(chs.length > 1 ? [ch] : []);
  if (kinds.length > 1 && !exd.k) return { html: crumb(chs.length > 1 ? "ch" : "s", chs.length > 1 ? "অধ্যায়" : "বিষয়", path) + kinds.map(k => card("exk", k, "📝", k, inCh.filter(e => kOf(e) === k))).join("") + flatBtn };
  const k = exd.k || kinds[0];
  const backKey = kinds.length > 1 ? "k" : chs.length > 1 ? "ch" : "s", backLbl = kinds.length > 1 ? "ধরন" : chs.length > 1 ? "অধ্যায়" : "বিষয়";
  return { list: inCh.filter(e => kOf(e) === k), nav: crumb(backKey, backLbl, path.concat(kinds.length > 1 ? [k] : [])) };
}
const EX_KINDS_ORDER = k => { const i = ["মডেল টেস্ট", "অধ্যায়ভিত্তিক পরীক্ষা", "সাপ্তাহিক পরীক্ষা", "মাসিক পরীক্ষা", "অনুশীলন পরীক্ষা", "চূড়ান্ত পরীক্ষা", "ভর্তি পরীক্ষা"].indexOf(k); return i < 0 ? 50 : i; };
// সাইন ইন করা থাকলে সরাসরি, না হলে সাইন ইন করিয়ে তারপর কাজটি চালায়
function exRequireLogin(then) { if (au.user) then(); else exAuth("in", "", then); }
// সাইন ইনের পর সর্বশেষ অবস্থা এনে পরীক্ষার ধাপে যায়
async function exGo(id) {
  try { await exFetchList(); exRender(); } catch (x) {}
  const e = ex.exams.find(x => x.id === id); if (!e) return exClose(true);
  if (e.access === "login") return exAuth("in", "", () => exGo(id));
  if (e.access === "pending") return exOpen(`${exTop(e.title)}<div class="text-center py-16"><div class="text-4xl mb-3">⏳</div><p class="font-semibold text-brand-800">আপনার পেমেন্ট যাচাই চলছে</p><p class="text-sm text-slate-600 mt-2">অনুমোদন হলেই পরীক্ষা খুলে যাবে।</p></div>`);
  exEntry(e);
}
function exDo(a, e) {
  if (a === "start") exEntry(e);
  else if (a === "login-start") { if (au.user) exGo(e.id); else exAuth("in", "", () => exGo(e.id)); }
  else if (a === "board") exBoard(e);
  else exReview(e);
}
$("#examGrid").addEventListener("click", ev => {
  const nv = ev.target.closest("[data-exc],[data-exs],[data-exch],[data-exk],[data-exback],[data-exflat]");
  if (nv) {
    const d = nv.dataset, cur = { c: exd.c, s: exd.s, ch: exd.ch, k: exd.k };
    if (d.exflat) exdGo(Object.assign(cur, { flat: true }));
    else if (d.exback !== undefined) exdGo(d.exback === "k" ? { c: cur.c, s: cur.s, ch: cur.ch } : d.exback === "ch" ? { c: cur.c, s: cur.s } : d.exback === "s" ? { c: cur.c } : {});
    else if (d.exc !== undefined) exdGo({ c: +d.exc });
    else if (d.exs !== undefined) exdGo({ c: cur.c, s: d.exs });
    else if (d.exch !== undefined) exdGo({ c: cur.c, s: cur.s, ch: d.exch });
    else exdGo({ c: cur.c, s: cur.s, ch: cur.ch, k: d.exk });
    return;
  }
  const b = ev.target.closest("button[data-act]"); if (!b) return;
  const e = ex.exams.find(x => x.id === b.dataset.id); if (!e) return;
  exDo(b.dataset.act, e);
});

/* ----- পরীক্ষা শেয়ার ও সরাসরি লিংক ----- */
function exShareUrl(e) {
  const base = location.href.replace(/[?#].*$/, "").replace(/[^\/]*$/, "exams.html");
  return base + "?exam=" + encodeURIComponent(e.id);
}
function exShareText(e) {
  const cls = e.classes && e.classes.length ? e.classes.map(n => (CLS_NAMES_BN[n - 1] || n) + (n <= 12 ? " শ্রেণি" : "")).join(", ") : (e.cls || "");
  const price = e.paid && e.fee > 0 ? "🪙 " + bnD(e.fee) + " টোকেন" : "ফ্রি";
  return `📝 ${e.title}\n` + (e.chapter ? `📖 ${e.chapter}\n` : "") + (cls ? `🎓 ${cls} • ` : "") + `${price}\n⏱ ${bnD(e.dur)} মিনিট • ${bnD(e.count)}টি প্রশ্ন\n🗓 ${fmtDT(e.start)} — ${fmtDT(e.end)}\n\nসময় সোপানে পরীক্ষাটি দিন 👇`;
}
const exShareBtn = (e, cls) => `<button type="button" data-share="${esc(e.id)}" class="${cls || "w-full py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"}">🔗 শেয়ার করুন</button>`;
async function exShare(e, btn) {
  const url = exShareUrl(e), text = exShareText(e);
  if (navigator.share) {
    try { await navigator.share({ title: e.title, text, url }); return; } catch (x) { if (x && x.name === "AbortError") return; }
  }
  const old = document.getElementById("exShP"); if (old) old.remove();
  const full = text + "\n" + url, enc = encodeURIComponent;
  const a = (h, t, c) => `<a target="_blank" rel="noopener" href="${h}" class="text-center py-2 rounded-lg text-white text-sm font-semibold ${c}">${t}</a>`;
  btn.insertAdjacentHTML("afterend", `<div id="exShP" class="mt-2 grid grid-cols-2 gap-2">
    ${a("https://wa.me/?text=" + enc(full), "WhatsApp", "bg-[#25D366]")}${a("https://www.facebook.com/sharer/sharer.php?u=" + enc(url) + "&quote=" + enc(text), "Facebook", "bg-[#1877F2]")}
    ${a("https://t.me/share/url?url=" + enc(url) + "&text=" + enc(text), "Telegram", "bg-[#229ED9]")}<button type="button" id="exShCp" class="py-2 rounded-lg border-2 border-brand-700 text-brand-700 text-sm font-semibold">🔗 লিংক কপি</button></div>`);
  $("#exShCp").onclick = async ev => {
    let ok = false;
    try { await navigator.clipboard.writeText(full); ok = true; } catch (x) {
      const t = document.createElement("textarea"); t.value = full; document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (y) {} t.remove();
    }
    ev.target.textContent = ok ? "✔ কপি হয়েছে" : "কপি করা যায়নি";
  };
}
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-share]"); if (!b) return;
  const e = ex.exams.find(x => x.id === b.dataset.share); if (e) exShare(e, b);
});
// শেয়ার করা লিংক (?exam=আইডি) থেকে এলে সরাসরি ওই পরীক্ষার পাতা খোলে
function exDeep() {
  if (ex.deepDone) return; ex.deepDone = true;
  let id = ""; try { id = new URLSearchParams(location.search).get("exam") || ""; } catch (x) {}
  if (!id) return;
  try { const u = new URL(location.href); u.searchParams.delete("exam"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (x) {}
  const e = ex.exams.find(x => x.id === id);
  if (!e) {
    exOpen(`${exTop("পরীক্ষা")}<div class="text-center py-14"><div class="text-4xl mb-3">🔎</div><p class="text-slate-700">পরীক্ষাটি পাওয়া যাচ্ছে না। এটি মুছে ফেলা হয়ে থাকতে পারে, অথবা শুধু নির্দিষ্ট শ্রেণির শিক্ষার্থীদের জন্য।</p>${au.user ? "" : '<p class="text-sm text-slate-500 mt-2">সাইন ইন করে আপনার শ্রেণি বেছে নিলে আবার দেখতে পারেন।</p>'}<button type="button" id="exX2" class="mt-5 px-5 py-2.5 rounded-xl bg-brand-700 text-white font-semibold">সব পরীক্ষা দেখুন</button></div>`);
    $("#exX2").onclick = () => exClose(true);
    return;
  }
  const st = exStatus(e), canReview = exNow() >= e.reviewAt;
  const paidTag = e.paid && e.fee > 0 ? `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-gold-500/15 text-amber-800 border border-amber-300">🪙 ${bnD(e.fee)} টোকেন</span>` : `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-sky-50 text-sky-700 border border-sky-200">ফ্রি</span>`;
  exOpen(`${exTop(e.title)}<div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
    <div class="flex items-center gap-2 mb-2">${paidTag}${e.kind ? `<span class="text-[11px] rounded-full bg-gold-500/15 text-amber-800 border border-amber-300 px-2 py-0.5 font-medium">${esc(e.kind)}</span>` : ""}</div>
    ${e.chapter ? `<p class="text-sm text-brand-700">📖 ${esc(e.chapter)}</p>` : ""}${e.cls ? `<p class="text-xs text-slate-500 mt-0.5">${esc(e.cls)}</p>` : ""}
    <ul class="text-sm text-slate-600 mt-3 space-y-1"><li>📝 ${bnD(e.count)}টি প্রশ্ন &nbsp;•&nbsp; ⏱ ${bnD(e.dur)} মিনিট</li><li>🗓 ${esc(fmtDT(e.start))} — ${esc(fmtDT(e.end))}</li></ul>
    <div class="mt-4 grid gap-2">${exAction(e, st)}
      ${st !== "upcoming" ? `<button type="button" data-act="board" data-id="${esc(e.id)}" class="py-2.5 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold text-sm">🏆 র‍্যাংকিং</button>` : ""}
      ${st === "ended" && canReview ? `<button type="button" data-act="review" data-id="${esc(e.id)}" class="py-2.5 rounded-xl border-2 border-gold-500 text-amber-700 font-semibold text-sm">✅ সঠিক উত্তর</button>` : ""}
      ${exShareBtn(e)}</div></div>`);
  $("#examBody").querySelectorAll("button[data-act]").forEach(b => b.addEventListener("click", () => exDo(b.dataset.act, e)));
}

/* ----- মডাল ----- */
function exOpen(html) {
  const m = $("#examModal");
  $("#examBody").innerHTML = html;
  if (m.classList.contains("hidden")) { m.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
  m.scrollTop = 0;
}
function exClose(force) {
  if (ex.run && !ex.run.done && !force && !confirm("পরীক্ষা চলছে! এখন বের হলেও টাইমার চলতে থাকবে। একই মোবাইল নম্বর দিয়ে সময় থাকতে আবার ঢুকে চালিয়ে যেতে পারবেন। বের হবেন?")) return;
  clearInterval(ex.tick); ex.run = null; au.then = null; if (window.SS_SND) SS_SND.music(false);
  $("#examModal").classList.add("hidden");
  $("#examBody").innerHTML = "";      // ব্যক্তিগত তথ্য (ফি, উপস্থিতি, ফল) পাতায় রেখে যাওয়া হয় না
  document.body.style.overflow = "";
  exLoad();
}
const exTop = (title, back) => `<div class="flex items-center justify-between gap-3 mb-4">
  <h2 class="font-bold text-brand-800 text-lg leading-snug">${esc(title)}</h2>
  <button type="button" id="exX" class="shrink-0 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-sm">${back || "✕ বন্ধ"}</button></div>`;
const exInput = "w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white";
document.addEventListener("click", ev => { if (ev.target.closest("#exX")) exClose(); });
window.addEventListener("beforeunload", e => { if (ex.run && !ex.run.done) { e.preventDefault(); e.returnValue = ""; } });

/* ----- প্রবেশ ফরম ----- */
function exEntry(e, msg) {
  if (!au.user) return exAuth("in", "", () => exGo(e.id));            // পরীক্ষা দিতে সাইন ইন ও মোবাইল যাচাই লাগে
  if (exNeedVerify(() => exGo(e.id))) return;
  const saved = lsGet("ss_ex_" + e.id) || {};
  const pf = au.profile || {};
  const need = (e.paid && e.access === "locked") ? (e.fee || 0) : 0;
  if (need && (au.tokens || 0) < need) return exPay(e);      // টোকেন কম — আগে কিনতে হবে
  exOpen(`${exTop(e.title)}<div class="mb-3 -mt-2">${exShareBtn(e, "px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-medium bg-white")}</div>
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <ul class="text-sm text-slate-600 space-y-1 mb-4">
        <li>📝 ${bnD(e.count)}টি প্রশ্ন &nbsp;•&nbsp; ⏱ ${bnD(e.dur)} মিনিট</li>
        <li>🚫 পরীক্ষা চলাকালীন অন্য অ্যাপ বা ট্যাবে সর্বোচ্চ <b>একবার</b> যাওয়া যাবে। দ্বিতীয়বার গেলেই উত্তর নিজে থেকে জমা হয়ে যাবে।</li>
        <li>⚠ "পরীক্ষা শুরু করুন" চাপলেই টাইমার চালু হবে; সময় শেষ হলে উত্তর নিজে থেকেই জমা হবে।</li>
        <li>একই মোবাইল নম্বর${au.user ? "/অ্যাকাউন্ট" : ""} দিয়ে একবারই অংশ নেওয়া যাবে। আবার দিতে চাইলে অ্যাডমিনের একদিনের অনুমতি লাগবে।</li>
        <li>ভুল উত্তরে নম্বর কাটা যাবে না।</li>
        ${need ? `<li class="text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 list-none">🪙 <b>শুরু করলেই ${bnD(need)} টোকেন কাটা যাবে</b> (ফেরত নেই)। আপনার টোকেন: ${bnD(au.tokens || 0)}</li>` : ""}
        ${e.info ? `<li class="text-slate-700">${esc(e.info)}</li>` : ""}
      </ul>
      <form id="exForm" class="grid gap-4" novalidate>
        <div><label class="block text-sm font-medium mb-1" for="exName">নাম *</label>
          <input id="exName" type="text" maxlength="60" placeholder="আপনার নাম" value="${esc(pf.name || saved.name || "")}" class="${exInput}"></div>
        <div><label class="block text-sm font-medium mb-1" for="exPhone">মোবাইল নম্বর *</label>
          <input id="exPhone" type="tel" inputmode="numeric" maxlength="14" placeholder="01XXXXXXXXX" value="${esc(pf.phone || saved.phone || "")}" class="${exInput}"></div>
        <div><label class="block text-sm font-medium mb-1" for="exCls">শ্রেণি *</label>
          <select id="exCls" class="${exInput}"><option value="">-- শ্রেণি নির্বাচন করুন --</option>${EXAM_CLASSES.map(c => `<option ${(pf.cls || saved.cls || CLS_FILTER[cf.n - 3]) === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
        <p id="exErr" class="${msg ? "" : "hidden "}text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">${esc(msg || "")}</p>
        <div id="exErrExtra"></div>
        <button id="exGo" type="submit" class="w-full py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-lg">পরীক্ষা শুরু করুন</button>
        <p class="text-xs text-slate-500">র‍্যাংকিং তালিকায় শুধু নামের প্রথম অংশ, শ্রেণি ও নম্বর দেখানো হয়; মোবাইল নম্বর কাউকে দেখানো হয় না।</p>
      </form></div>`);
  let fc = false;
  $("#exForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    $("#exErrExtra").innerHTML = "";
    const name = $("#exName").value.trim(), phone = $("#exPhone").value.trim(), cls = $("#exCls").value;
    const err = t => { const p = $("#exErr"); p.textContent = t; p.classList.remove("hidden"); };
    if (name.length < 2) return err("আপনার নাম লিখুন।");
    if (!/^(\+?88)?01[3-9][\d০-৯]{8}$/.test(phone.replace(/[\s-]/g, "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)))) return err("সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।");
    if (!cls) return err("শ্রেণি বেছে নিন।");
    if (window.SS_SND) SS_SND.unlock();          // স্পর্শের মুহূর্তেই শব্দ চালুর অনুমতি নেওয়া হয়
    const btn = $("#exGo"); btn.disabled = true; btn.textContent = "অপেক্ষা করুন…";
    try {
      const d = await exApi(Object.assign({ action: "start", exam: e.id, name, phone, cls }, (need || fc) ? { confirm: "1" } : {}));
      if (d && typeof d.tokens === "number") tkSet(d.tokens);
      if (!d.ok) {
        btn.disabled = false; btn.textContent = "পরীক্ষা শুরু করুন"; err(d.error || "শুরু করা যায়নি।");
        const extra = $("#exErrExtra");
        const add = (id, label, fn) => { extra.innerHTML = `<button type="button" id="${id}" class="w-full py-2.5 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">${label}</button>`; $("#" + id).addEventListener("click", fn); };
        if (d.code === "done") exRetake(e, extra, () => $("#exForm").requestSubmit());
        else if (d.code === "confirm") { err(d.error || "টোকেন কাটা যাবে।"); add("exSeeConf", "✅ নিশ্চিত করে শুরু করুন", () => { fc = true; $("#exForm").requestSubmit(); }); }
        else if (d.code === "login" || d.code === "auth") add("exSeeLogin", "সাইন ইন করুন", () => exAuth("in", "", () => exGo(e.id)));
        else if (d.code === "tokens") add("exSeePay", "🪙 টোকেন কিনুন", () => exPay(e));
        else if (d.code === "verify") add("exSeeVer", "📱 মোবাইল যাচাই করুন", () => exVerify(() => exGo(e.id)));
        return;
      }
      lsSet("ss_ex_" + e.id, Object.assign(saved, { name, phone, cls }));
      exBegin(e, d);
    } catch (x) { btn.disabled = false; btn.textContent = "পরীক্ষা শুরু করুন"; err(NET_MSG); }
  });
}

/* ----- দ্বিতীয়বার দেওয়ার অনুমতি ----- */
async function exRetake(e, box, retry) {
  const btn = (id, label, cls) => `<button type="button" id="${id}" class="w-full py-2.5 rounded-xl ${cls || "border-2 border-brand-700 text-brand-700"} font-semibold">${label}</button>`;
  box.innerHTML = '<p class="text-sm text-slate-500 text-center py-2">দেখা হচ্ছে…</p>';
  let d;
  try { d = await exApi({ action: "retake_state", exam: e.id }); } catch (x) { d = null; }
  if (!d || !d.ok) { box.innerHTML = `<p class="text-sm text-red-700">${esc((d && d.error) || NET_MSG)}</p>`; return; }
  const prev = d.prev ? `<p class="text-xs text-slate-600">আগের স্কোর: <b>${bnD(d.prev.score)}/${bnD(d.prev.total)}</b></p>` : "";
  const fee = d.fee && !(au.profile && au.profile.enrolled) ? `<p class="text-xs text-amber-900 mt-1">🪙 আবার দিলে ${bnD(d.fee)} টোকেন কাটা যাবে।</p>` : "";
  const board = btn("exSeeBoard", "🏆 র‍্যাংকিং দেখুন", "border border-slate-300 text-slate-700 mt-2");
  const wrap = h => { box.innerHTML = `<div class="rounded-xl border border-brand-200 bg-brand-50 p-3 space-y-2">${h}</div>`; const b = $("#exSeeBoard"); if (b) b.addEventListener("click", () => exBoard(e)); };
  if (d.state === "approved") {
    $("#exErr").classList.add("hidden");
    wrap(`<p class="text-sm font-semibold text-emerald-800">✅ অ্যাডমিন অনুমতি দিয়েছেন — একবার আবার দিতে পারবেন।</p>${prev}${fee}${btn("exRtGo", "▶ আবার পরীক্ষা শুরু করুন", "bg-brand-700 text-white")}`);
    $("#exRtGo").addEventListener("click", retry);
    return;
  }
  const ask = label => { wrap(`<p class="text-sm text-slate-800">এই পরীক্ষা আপনি আগেই দিয়েছেন। আবার দিতে হলে <b>একদিনের অনুমতি</b> লাগবে।</p>${prev}${fee}${btn("exRtAsk", label, "bg-brand-700 text-white")}${board}`);
    $("#exRtAsk").addEventListener("click", async () => {
      $("#exRtAsk").disabled = true;
      try { const r = await exApi({ action: "retake_req", exam: e.id }); if (!r.ok) throw new Error(r.error); exRetake(e, box, retry); }
      catch (x) { $("#exRtAsk").disabled = false; const p = $("#exErr"); p.textContent = x.message || NET_MSG; p.classList.remove("hidden"); }
    });
  };
  if (d.state === "pending") {
    wrap(`<p class="text-sm font-semibold text-amber-900">⏳ অনুমতির অপেক্ষায় — অ্যাডমিন দেখলে আপনি জানতে পারবেন।</p>${prev}${btn("exRtRef", "🔄 আবার দেখুন")}${board}`);
    $("#exRtRef").addEventListener("click", () => exRetake(e, box, retry));
  } else if (d.state === "rejected") ask("🔓 আবার অনুমতি চাই");
  else ask("🔓 অনুমতি চাই");
}

/* ----- পরীক্ষা চলছে ----- */
$("#examBody").addEventListener("click", ev => {
  const b = ev.target.closest(".exopt");
  if (b && ex.run && !ex.run.submitting && !ex.run.done) {
    const qi = b.dataset.q, k = +b.dataset.k;
    if (ex.run.ans[qi] === k) delete ex.run.ans[qi]; else ex.run.ans[qi] = k;
    const saved = lsGet("ss_ex_" + ex.run.e.id) || {}; saved.token = ex.run.token; saved.ans = ex.run.ans; lsSet("ss_ex_" + ex.run.e.id, saved);
    exMark();
    // শুধু প্রথমবার উত্তর বাছলে পরের প্রশ্নে নেমে যায়; পরে বদলালে পর্দা নড়ে না
    const rn = ex.run, first = !rn.seen[qi]; rn.seen[qi] = 1;
    if (first && rn.ans[qi] === k) setTimeout(() => {
      if (!ex.run || ex.run !== rn || rn.done || rn.submitting) return;
      const sec = b.closest("section[data-qi]"); if (!sec) return;
      const nx = sec.nextElementSibling, tg = nx && nx.matches("section[data-qi]") ? nx : $("#exSubmit");
      if (tg) { tg.style.scrollMarginTop = "90px"; tg.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }, 400);
  }
  if (ev.target.closest("#exBlank") && ex.run && !ex.run.done) exGoBlank();
  if (ev.target.closest("#exSubmit")) exSubmit(false);
});
function exGoBlank() {
  const r = ex.run, secs = [...document.querySelectorAll("#examBody section[data-qi]")];
  const blank = sc => { const q = sc.dataset.qi; return r.ans[q] === undefined && !(r.fill[q] && r.fill[q].some(x => String(x || "").trim())); };
  const hdr = 90, cur = Math.max(0, secs.findIndex(sc => sc.getBoundingClientRect().bottom > hdr + 10));
  let tg = null;
  for (let j = 1; j <= secs.length; j++) { const sc = secs[(cur + j) % secs.length]; if (blank(sc)) { tg = sc; break; } }
  if (!tg) { const sb = $("#exSubmit"); if (sb) { sb.style.scrollMarginTop = "90px"; sb.scrollIntoView({ behavior: "smooth", block: "start" }); } const t = $("#exBlank"); if (t) { t.textContent = "✅ সব প্রশ্নের উত্তর দেওয়া হয়েছে"; setTimeout(() => { const t2 = $("#exBlank"); if (t2) t2.textContent = "⏭ ফাঁকা প্রশ্নে যান"; }, 2500); } return; }
  tg.style.scrollMarginTop = "90px"; tg.scrollIntoView({ behavior: "smooth", block: "start" });
}
$("#examBody").addEventListener("input", ev => {
  const t = ev.target.closest(".exfill");
  if (!t || !ex.run || ex.run.submitting || ex.run.done) return;
  const qi = t.dataset.q, bi = +t.dataset.b, f = ex.run.fill;
  const arr = f[qi] || (f[qi] = []); arr[bi] = t.value;
  if (!arr.some(x => String(x || "").trim())) delete f[qi];
  const saved = lsGet("ss_ex_" + ex.run.e.id) || {}; saved.token = ex.run.token; saved.fill = f; lsSet("ss_ex_" + ex.run.e.id, saved);
  exMark();
});
function exBegin(e, d) {
  const rnd = seeded(d.token);
  let items = d.questions.map((q, i) => Object.assign({ i }, q));
  if (d.exam.shuffleQ) items = shuffled(items, rnd);
  if (d.exam.shuffleO) items.forEach(q => { if (!q.fill) q.opts = shuffled(q.opts, rnd); });
  const saved = lsGet("ss_ex_" + e.id) || {};
  const ans = (saved.token === d.token && saved.ans) ? saved.ans : {};
  const fill = (saved.token === d.token && saved.fill) ? saved.fill : {};
  ex.run = { e, token: d.token, items, n: items.length, ans, fill, seen: Object.assign({}, ...Object.keys(ans).map(k => ({ [k]: 1 }))), deadline: Date.now() + d.remaining * 1000, done: false, submitting: false, sw: 0, swt: 0, hideAt: 0 };
  lsSet("ss_ex_" + e.id, Object.assign(saved, { token: d.token, ans, fill }));
  exPaper();
  if (window.SS_SND) { SS_SND.music(true); SS_SND.refresh(); }
}
// শূন্যস্থান পূরণ: প্রশ্নের ___ জায়গায় লেখার ঘর বসায়
function exFillText(q, vals) {
  let n = 0;
  return esc(q.q).replace(/_{3,}/g, () => { const b = n++; return `<span style="white-space:nowrap"><sup class="text-brand-700 font-bold" style="font-size:.7em">${bnD(b + 1)}</sup><input type="text" class="exfill" data-q="${q.i}" data-b="${b}" value="${esc((vals && vals[b]) || "")}" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="শূন্যস্থান ${bnD(b + 1)}" style="display:inline-block;min-width:6.5rem;max-width:60vw;width:8rem;border:0;border-bottom:2px solid #1e3a8a;background:#eff6ff;border-radius:6px 6px 0 0;padding:2px 6px;margin:0 3px 0 1px;font:inherit;text-align:center"></span>`; });
}
function exFillDone(r) { return Object.keys(r.fill || {}).length; }
function exPaper() {
  const r = ex.run;
  const qHtml = r.items.map((q, pos) => `<section class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-4" data-qi="${q.i}">
      <p class="font-medium leading-relaxed" style="white-space:pre-line">${bnD(pos + 1)}. ${q.fill ? exFillText(q, r.fill[q.i]) : esc(q.q)}</p>
      ${q.img ? `<img src="${esc(q.img)}" alt="প্রশ্নের ছবি" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-64 mx-auto my-3" onerror="this.style.display='none'">` : ""}
      ${q.fill ? "" : `<div class="grid gap-2 mt-3">${q.opts.map((o, j) => `<button type="button" role="radio" aria-checked="false" data-q="${q.i}" data-k="${o.k}" class="exopt text-left flex gap-3 items-start rounded-xl border px-3 py-3 border-slate-300 bg-white active:bg-brand-50">
        <span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 grid place-items-center text-sm font-semibold">${EXAM_LETTERS[j]}</span><span class="pt-0.5">${esc(o.t)}</span></button>`).join("")}</div>`}
    </section>`).join("");
  exOpen(`<div class="sticky top-0 z-10 -mx-4 px-4 py-3 bg-slate-50/95 backdrop-blur border-b border-slate-200 mb-4">
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0"><div class="font-bold text-brand-800 truncate">${esc(r.e.title)}</div><div class="text-xs text-slate-500">উত্তর দেওয়া হয়েছে: <span id="exCnt"></span>/${bnD(r.n)}</div><div id="exSw" class="text-xs text-amber-700 font-medium hidden"></div><button type="button" id="exBlank" class="mt-1 text-xs font-semibold text-brand-700 underline">⏭ ফাঁকা প্রশ্নে যান</button></div>
        <div class="shrink-0 flex items-center gap-2"><button type="button" id="exSnd" class="w-9 h-9 rounded-full border border-slate-300 bg-white text-lg leading-none" title="সুর বন্ধ/চালু">🎵</button><div id="exTimer" class="px-3 py-1.5 rounded-lg bg-brand-800 text-white font-bold tabular-nums text-lg">--:--</div></div>
      </div></div>
    ${qHtml}
    <button type="button" id="exSubmit" class="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-gold-400 text-white font-semibold text-lg mb-3">উত্তর জমা দিন</button>
    <p class="text-xs text-slate-500 text-center mb-2">সময় শেষ হলে উত্তর নিজে থেকেই জমা হয়ে যাবে।</p><p class="text-xs text-slate-400 text-center mb-8">পরীক্ষার সময় অন্য অ্যাপ/ট্যাবে গেলে তা গণনা হয়ে শিক্ষককে জানানো হয়।</p>`);
  exSwShow();
  exMark();
  clearInterval(ex.tick);
  const t = () => {
    const rem = Math.ceil((r.deadline - Date.now()) / 1000);
    const el = $("#exTimer"); if (!el) return;
    el.textContent = fmtMS(rem);
    el.classList.toggle("bg-red-600", rem <= 60);
    el.classList.toggle("bg-brand-800", rem > 60);
    if (rem <= 0) { clearInterval(ex.tick); exSubmit(true); }
  };
  t(); ex.tick = setInterval(t, 250);
}
const EX_MAX_LEAVE = 1;   // পরীক্ষা চলাকালীন সর্বোচ্চ কতবার অন্য অ্যাপ/ট্যাবে যাওয়া চলবে
function exLeaveWarn() {
  if (document.getElementById("exLeaveBox")) return;
  const d = document.createElement("div"); d.id = "exLeaveBox"; d.setAttribute("role", "alertdialog"); d.setAttribute("aria-modal", "true");
  d.className = "fixed inset-0 z-[90] bg-black/70 flex items-center justify-center p-5";
  d.innerHTML = `<div class="bg-white rounded-2xl p-6 max-w-sm text-center"><div class="text-4xl mb-2">⚠️</div><p class="font-bold text-red-700 text-lg">আপনি পরীক্ষা ছেড়ে বাইরে গিয়েছিলেন!</p><p class="text-slate-700 mt-2 text-sm leading-relaxed">এটা আপনার <b>প্রথম ও শেষ সুযোগ</b> ছিল। আর একবার অন্য অ্যাপ বা ট্যাবে গেলে আপনার উত্তর নিজে থেকেই জমা হয়ে যাবে।</p><button type="button" class="mt-4 w-full py-3 rounded-xl bg-brand-700 text-white font-semibold">বুঝেছি, পরীক্ষা চালিয়ে যাই</button></div>`;
  d.querySelector("button").onclick = () => d.remove(); document.body.appendChild(d);
}
function exSwShow() {
  const r = ex.run, el = $("#exSw"); if (!r || !el) return;
  if (r.sw > 0) { el.textContent = "⚠ অন্য অ্যাপ/ট্যাবে গেছেন " + bnD(r.sw) + " বার (আর একবার গেলে উত্তর জমা হয়ে যাবে)"; el.classList.remove("hidden"); } else el.classList.add("hidden");
}
document.addEventListener("visibilitychange", () => {
  const r = ex.run; if (!r || r.done || r.submitting) return;
  if (document.hidden) {
    if (!r.hideAt) { r.hideAt = Date.now(); r.sw++; if (r.sw > EX_MAX_LEAVE) { r.kicked = true; exSubmit("leave"); } }
  } else if (r.hideAt) {
    r.swt += Math.round((Date.now() - r.hideAt) / 1000); r.hideAt = 0; exSwShow();
    if (r.sw === EX_MAX_LEAVE) exLeaveWarn();
  }
});
function exMark() {
  const r = ex.run; if (!r) return;
  document.querySelectorAll(".exopt").forEach(b => {
    const on = r.ans[b.dataset.q] === +b.dataset.k;
    b.setAttribute("aria-checked", on);
    b.classList.toggle("border-brand-600", on); b.classList.toggle("bg-brand-50", on); b.classList.toggle("ring-2", on); b.classList.toggle("ring-brand-500", on);
    b.classList.toggle("border-slate-300", !on); b.classList.toggle("bg-white", !on);
  });
  const c = $("#exCnt"); if (c) c.textContent = bnD(Object.keys(r.ans).length + exFillDone(r));
}
async function exSubmit(auto) {
  const r = ex.run; if (!r || r.submitting || r.done) return;
  const blanks = r.n - Object.keys(r.ans).length - exFillDone(r);
  if (!auto && !confirm((blanks ? `${bnD(blanks)}টি প্রশ্নের উত্তর দেননি। ` : "") + "উত্তর জমা দিলে আর বদলানো যাবে না। জমা দেবেন?")) return;
  r.submitting = true; clearInterval(ex.tick); if (window.SS_SND) SS_SND.music(false);
  exOpen(`<div class="text-center py-24"><div class="text-4xl mb-3">⏳</div><p class="font-semibold text-brand-800">${auto === "leave" ? "দ্বিতীয়বার অন্য অ্যাপে যাওয়ায় " : auto ? "সময় শেষ! " : ""}উত্তর জমা হচ্ছে…</p><p class="text-sm text-slate-500 mt-1">পেজটি বন্ধ করবেন না।</p></div>`);
  if (r.hideAt) { r.swt += Math.round((Date.now() - r.hideAt) / 1000); r.hideAt = 0; }
  const arr = []; for (let i = 0; i < r.n; i++) arr.push(r.ans[i] === undefined ? "" : r.ans[i]);
  let d = null, lastErr = NET_MSG;
  for (let t = 0; t < 8 && !d; t++) {
    try {
      const fo = {}; r.items.forEach(q => { if (q.fill && r.fill[q.i]) fo[q.i] = r.fill[q.i].map(v => String(v || "").slice(0, 100)); });
      const sp = { action: "submit", token: r.token, ans: arr.join(","), sw: r.sw, swt: r.swt };
      if (Object.keys(fo).length) sp.fill = JSON.stringify(fo);
      const x = sp.fill ? await exPost(sp) : await exApi(sp);
      if (x.ok) d = x; else { lastErr = x.error || "জমা নেওয়া যায়নি।"; break; }
    } catch (e) { lastErr = NET_MSG; await new Promise(s => setTimeout(s, 3000)); }
  }
  if (!d) {
    r.submitting = false;
    exOpen(`<div class="text-center py-20"><div class="text-4xl mb-3">⚠</div><p class="font-semibold text-red-700">${esc(lastErr)}</p>
      <button type="button" id="exRetry" class="mt-5 px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold">আবার চেষ্টা করুন</button></div>`);
    $("#exRetry").addEventListener("click", () => exSubmit(true));
    return;
  }
  r.done = true;
  const saved = lsGet("ss_ex_" + r.e.id) || {}; delete saved.token; delete saved.ans; delete saved.fill; lsSet("ss_ex_" + r.e.id, saved);
  exResult(r.e, d);
}

/* ----- ফলাফল ----- */
function exResult(e, d) {
  exOpen(`${exTop("ফলাফল")}
    <div class="bg-gradient-to-br from-brand-800 to-brand-700 text-white rounded-2xl p-6 text-center shadow-md">
      <p class="text-sm text-brand-100">${esc(e.title)}</p>
      <p class="text-5xl font-bold mt-2">${bnD(d.score)} <span class="text-2xl text-brand-100">/ ${bnD(d.total)}</span></p>
      <div class="grid grid-cols-3 gap-2 mt-5 text-sm">
        <div class="bg-white/10 rounded-xl py-2">✅ সঠিক<br><b class="text-lg">${bnD(d.correct)}</b></div>
        <div class="bg-white/10 rounded-xl py-2">❌ ভুল<br><b class="text-lg">${d.wrong === null ? "-" : bnD(d.wrong)}</b></div>
        <div class="bg-white/10 rounded-xl py-2">➖ ফাঁকা<br><b class="text-lg">${d.blank === null ? "-" : bnD(d.blank)}</b></div>
      </div>
      <p class="mt-4 text-sm">⏱ সময় লেগেছে ${fmtMS(d.secs)} &nbsp;•&nbsp; ${d.test ? "🧪 <b>পরীক্ষামূলক চেষ্টা</b> — ফল কোথাও জমা বা গণনা হয়নি" : "🏆 এখন পর্যন্ত অবস্থান: <b>" + bnD(d.rank) + "</b> / " + bnD(d.of)}</p>
    </div>
    <p class="text-xs text-slate-500 mt-2">অন্যরা অংশ নিলে র‍্যাংকিং বদলাতে পারে। নম্বর সমান হলে যে কম সময়ে শেষ করেছে সে এগিয়ে থাকে।</p>
    <div class="grid gap-3 mt-5">
      <button type="button" id="exBoardBtn" class="py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">🏆 র‍্যাংকিং তালিকা দেখুন</button>
      ${d.review ? "" : `<p class="text-sm text-slate-600 bg-white border border-slate-200 rounded-xl p-3">✅ সঠিক উত্তর ও ব্যাখ্যা পরীক্ষার সময়সীমা শেষ হওয়ার পর (${esc(fmtDT(d.reviewAt))}-এর পর) এই পরীক্ষার কার্ডেই দেখা যাবে।</p>`}
      ${!d.review && !au.user && CONFIG.firebase ? `<p class="text-sm text-brand-800 bg-brand-50 border border-brand-100 rounded-xl p-3">💡 সাইন ইন করে পরীক্ষা দিলে ফল জমা থাকে এবং জমা দেওয়ার পরপরই সঠিক উত্তর ও ব্যাখ্যা দেখা যায়।</p>` : ""}
      ${au.user ? `<button type="button" id="exMyBtn" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">📋 আমার পাতা (সব ফল)</button>` : ""}
    </div>
    ${d.review ? `<div class="mt-4">${exRetryBtn(d.review)}</div><h3 class="font-semibold text-brand-800 mt-6 mb-3">সঠিক উত্তর ও ব্যাখ্যা</h3>${exReviewHtml(d.review)}` : ""}
    <div class="h-10"></div>`);
  if (d.review) exRetryBind(e.title, d.review);
  $("#exBoardBtn").addEventListener("click", () => exBoard(e, true));
  const my = $("#exMyBtn"); if (my) my.addEventListener("click", () => exMyPage());
}
function exFillReview(q, n) {
  const sp = i => `<sup class="text-emerald-700 font-bold" style="font-size:.7em">${bnD(i + 1)}</sup><span class="inline-block px-2 mx-0.5 rounded border-b-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold">${esc((q.ans[i] || []).join(" / "))}</span>`;
  let k = 0;
  const filled = esc(q.q).replace(/_{3,}/g, () => sp(k++));
  const rows = q.given ? q.ans.map((a, i) => {
    const g = q.given[i] || "", ok = q.hit && q.hit[i];
    return `<div class="flex items-start gap-2 rounded-xl border px-3 py-2 ${ok ? "border-emerald-500 bg-emerald-50" : (g ? "border-red-400 bg-red-50" : "border-slate-200 bg-white")}">
      <span class="shrink-0 w-6 h-6 rounded-full border border-slate-300 bg-white grid place-items-center text-xs font-semibold">${bnD(i + 1)}</span>
      <span class="text-sm pt-0.5">আপনার উত্তর: <b>${g ? esc(g) : "দেননি"}</b> ${ok ? '<b class="text-emerald-700">✔</b>' : '<b class="text-red-600">✘</b>'}<br>সঠিক উত্তর: <b class="text-emerald-700">${esc(a.join(" / "))}</b> <span class="text-xs text-slate-500">(${bnD(q.ms[i])} নম্বর)</span></span></div>`;
  }).join("") : q.ans.map((a, i) => `<div class="text-sm rounded-xl border border-emerald-500 bg-emerald-50 px-3 py-2">${bnD(i + 1)}) সঠিক উত্তর: <b class="text-emerald-700">${esc(a.join(" / "))}</b></div>`).join("");
  return `<section class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-3">
    <p class="font-medium leading-loose" style="white-space:pre-line">${bnD(n + 1)}. ${filled}</p>
    ${q.img ? `<img src="${esc(q.img)}" alt="প্রশ্নের ছবি" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-64 mx-auto my-3" onerror="this.style.display='none'">` : ""}
    <div class="grid gap-2 mt-3">${rows}</div>
    ${q.given ? `<p class="text-xs text-slate-600 mt-2">পেয়েছেন ${bnD(q.pts)} / ${bnD(q.marks)} নম্বর</p>` : ""}
    ${q.explain ? `<p class="text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3" style="white-space:pre-line">💡 ${esc(q.explain)}</p>` : ""}
  </section>`;
}
// ভুল/ফাঁকা MCQ আবার চেষ্টা (শুধু নিজের ফোনে; ফল জমা বা গণনা হয় না)
let exRt = null;
function exRetryBtn(list) {
  const n = (list || []).filter(q => !q.fill && q.yours !== q.correct).length;
  return n ? `<button type="button" id="exRetryBtn" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-gold-400 text-white font-semibold">🔁 ভুল ও ফাঁকা ${bnD(n)}টি প্রশ্ন আবার চেষ্টা করুন</button>` : "";
}
function exRetryBind(title, list) { const b = $("#exRetryBtn"); if (b) b.addEventListener("click", () => exRetry(title, list)); }
function exRetry(title, list) {
  const qs = list.filter(q => !q.fill && q.yours !== q.correct);
  exRt = { qs, done: {}, ok: 0 };
  exOpen(`${exTop("আবার চেষ্টা — " + title)}<p class="text-sm text-slate-600 mb-3">আগে যেগুলো ভুল বা ফাঁকা ছিল সেগুলো আবার চেষ্টা করুন। এটি শুধু অনুশীলন — নম্বর বা র‍্যাংকিং বদলাবে না।</p>
    <p class="text-sm font-semibold text-brand-800 mb-3">সঠিক: <span id="rtOk">${bnD(0)}</span> / ${bnD(qs.length)}</p>
    ${qs.map((q, i) => `<section class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-3" data-rt="${i}">
      <p class="font-medium leading-relaxed" style="white-space:pre-line">${bnD(i + 1)}. ${esc(q.q)}</p>
      ${q.img ? `<img src="${esc(q.img)}" alt="প্রশ্নের ছবি" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-64 mx-auto my-3" onerror="this.style.display='none'">` : ""}
      <div class="grid gap-2 mt-3">${q.opts.map(o => `<button type="button" data-rt-i="${i}" data-rt-k="${o.k}" class="text-left flex gap-3 items-start rounded-xl border px-3 py-2.5 border-slate-300 bg-white"><span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 grid place-items-center text-sm font-semibold">${EXAM_LETTERS[o.k]}</span><span class="pt-0.5">${esc(o.t)}</span></button>`).join("")}</div>
      <div data-rt-fb="${i}"></div></section>`).join("")}<div class="h-10"></div>`);
}
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-rt-i]"); if (!b || !exRt) return;
  const i = +b.dataset.rtI, k = +b.dataset.rtK, q = exRt.qs[i]; if (!q || exRt.done[i]) return;
  exRt.done[i] = 1; const ok = k === q.correct; if (ok) exRt.ok++;
  document.querySelectorAll(`[data-rt-i="${i}"]`).forEach(x => {
    const xk = +x.dataset.rtK;
    if (xk === q.correct) x.className += " !border-emerald-500 !bg-emerald-50"; else if (xk === k) x.className += " !border-red-400 !bg-red-50";
  });
  const fb = document.querySelector(`[data-rt-fb="${i}"]`);
  if (fb) fb.innerHTML = `<p class="mt-3 font-semibold ${ok ? "text-emerald-700" : "text-red-600"}">${ok ? "🎉 সঠিক!" : "❌ ভুল — সঠিক উত্তর: " + EXAM_LETTERS[q.correct]}</p>${q.explain ? `<p class="text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-2" style="white-space:pre-line">💡 ${esc(q.explain)}</p>` : ""}`;
  const c = $("#rtOk"); if (c) c.textContent = bnD(exRt.ok);
});
function exReviewHtml(list) {
  return list.map((q, n) => q.fill ? exFillReview(q, n) : `<section class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-3">
    <p class="font-medium leading-relaxed" style="white-space:pre-line">${bnD(n + 1)}. ${esc(q.q)}</p>
    ${q.img ? `<img src="${esc(q.img)}" alt="প্রশ্নের ছবি" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-64 mx-auto my-3" onerror="this.style.display='none'">` : ""}
    <div class="grid gap-2 mt-3">${q.opts.map(o => {
      const right = o.k === q.correct, mine = q.yours === o.k;
      const cls = right ? "border-emerald-500 bg-emerald-50" : (mine ? "border-red-400 bg-red-50" : "border-slate-200 bg-white");
      return `<div class="flex gap-3 items-start rounded-xl border px-3 py-2.5 ${cls}"><span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 bg-white grid place-items-center text-sm font-semibold">${EXAM_LETTERS[o.k]}</span>
        <span class="pt-0.5">${esc(o.t)}${right ? ' <b class="text-emerald-700">✔ সঠিক</b>' : ""}${mine && !right ? ' <b class="text-red-600">✘ আপনার উত্তর</b>' : ""}${mine && right ? ' <b class="text-emerald-700">(আপনার উত্তর)</b>' : ""}</span></div>`;
    }).join("")}</div>
    ${q.yours === -1 ? '<p class="text-xs text-slate-500 mt-2">এই প্রশ্নের উত্তর দেননি।</p>' : ""}
    ${q.explain ? `<p class="text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3" style="white-space:pre-line">💡 ${esc(q.explain)}</p>` : ""}
  </section>`).join("");
}


/* ===== অনুশীলন · ভুল থেকে শেখা · আমার বিশ্লেষণ (শুধু নিজের তথ্য) ===== */
const lr = { tab: "exams", run: null };
const lrBtn = "px-4 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold";
const lrCard = "bg-white rounded-2xl border border-slate-100 shadow-sm p-5";
const lrP = () => $("#exPanel");
function lrMsg(t, extra) { lrP().innerHTML = `<div class="${lrCard} text-center text-slate-600 text-sm">${t}${extra || ""}</div>`; }
function exTab(t) {
  lr.tab = t; lr.run = null;
  document.querySelectorAll("#exTabs [data-tab]").forEach(b => {
    const on = b.dataset.tab === t;
    b.classList.toggle("bg-brand-700", on); b.classList.toggle("text-white", on);
    b.classList.toggle("bg-white", !on); b.classList.toggle("text-brand-700", !on);
    b.setAttribute("aria-selected", String(on));
  });
  $("#exTabExams").classList.toggle("hidden", t !== "exams");
  lrP().classList.toggle("hidden", t === "exams");
  if (t === "practice") lrPractice(); else if (t === "bank") lrBank(); else if (t === "stats") lrStats();
}
function exGoTab(t) {
  const sec = $("#exams");
  if (sec && !sec.closest(".pg-off")) { exClose(true); exTab(t); sec.scrollIntoView(); }
  else location.href = "exams.html#t-" + t;
}
// সাইন ইন/যাচাই ঠিক থাকলে ডেটা ফেরত দেয়, নইলে প্যানেলে সঠিক বার্তা দেখায়
async function lrCall(params) {
  if (!au.user) {
    lrMsg("🔒 এই অংশটি নিজের অ্যাকাউন্টের তথ্য দিয়ে চলে। আগে সাইন ইন করুন।", `<div class="mt-4"><button type="button" id="lrIn" class="${lrBtn}">সাইন ইন করুন</button></div>`);
    $("#lrIn").addEventListener("click", () => exAuth("in", "", () => { exClose(true); exTab(lr.tab); }));
    return null;
  }
  lrMsg("লোড হচ্ছে…");
  let d; try { d = await exApi(params); } catch (x) { lrMsg(NET_MSG); return null; }
  if (!d.ok) {
    if (d.code === "verify") {
      lrMsg("📱 শুরুর আগে আপনার মোবাইল নম্বর যাচাই করতে হবে (বিনামূল্যে)।", `<div class="mt-4"><button type="button" id="lrVer" class="${lrBtn}">নম্বর যাচাই করুন</button></div>`);
      $("#lrVer").addEventListener("click", () => exVerify(() => { exClose(true); exTab(lr.tab); }));
    } else if (d.code === "login") lrMsg("সাইন ইন করুন।");
    else lrMsg(esc(d.error || NET_MSG));
    return null;
  }
  return d;
}
const lrPct = n => bnD(Math.round(n * 10) / 10) + "%";
function lrOptsHtml(q, mark) {   // mark: {chosen, done}
  return q.opts.map(o => {
    let cls = "border-slate-200 bg-white hover:border-brand-500", tag = "";
    if (mark && mark.done) {
      if (o.k === q.correct) { cls = "border-emerald-500 bg-emerald-50"; tag = ' <b class="text-emerald-700">✔ সঠিক</b>'; }
      else if (o.k === mark.chosen) { cls = "border-red-400 bg-red-50"; tag = ' <b class="text-red-600">✘ আপনার উত্তর</b>'; }
      else cls = "border-slate-200 bg-white opacity-70";
    }
    return `<button type="button" data-k="${o.k}" ${mark && mark.done ? "disabled" : ""} class="lrOpt w-full text-left flex gap-3 items-start rounded-xl border px-3 py-2.5 ${cls}"><span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 bg-white grid place-items-center text-sm font-semibold">${EXAM_LETTERS[o.k]}</span><span class="pt-0.5">${esc(o.t)}${tag}</span></button>`;
  }).join("");
}
const lrImg = q => q.img ? `<img src="${esc(q.img)}" alt="প্রশ্নের ছবি" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-64 mx-auto my-3" onerror="this.style.display='none'">` : "";

/* ---- অনুশীলন ---- */
function prCards(topics) {
  const one = (val, icon, name, sub, on) => `<button type="button" data-pt="${esc(val)}" aria-pressed="${on}" class="prc text-left rounded-xl border-2 p-3 transition ${on ? "border-brand-600 bg-brand-50" : "border-slate-200 bg-white"}"><span class="text-xl">${icon}</span><span class="block font-semibold text-sm text-brand-800 leading-snug mt-1">${esc(name)}</span><span class="block text-xs text-slate-500 mt-0.5">${sub}</span></button>`;
  return one("", "🎲", "সব বিষয়/অধ্যায় মিলিয়ে", "এলোমেলো প্রশ্ন", true) + topics.map(t => one(t.topic, "📘", t.topic, bnD(t.count) + "টি প্রশ্ন", false)).join("");
}
document.addEventListener("click", ev => {
  const b = ev.target.closest(".prc"); if (!b) return;
  const h = $("#prTopic"); if (!h) return; h.value = b.dataset.pt;
  document.querySelectorAll(".prc").forEach(x => { const on = x === b; x.setAttribute("aria-pressed", on); x.classList.toggle("border-brand-600", on); x.classList.toggle("bg-brand-50", on); x.classList.toggle("border-slate-200", !on); x.classList.toggle("bg-white", !on); });
});
async function lrPractice() {
  const d = await lrCall({ action: "practice_info" }); if (!d) return;
  let fc = null; try { const f = await exApi({ action: "my_focus" }); if (f && f.ok) fc = f; } catch (x) {}
  const opts = ['<option value="">সব বিষয়/অধ্যায়</option>'].concat(d.topics.map(t => `<option value="${esc(t.topic)}">${esc(t.topic)} (${bnD(t.count)}টি)</option>`)).join("");
  lrP().innerHTML = lrFocusHtml(fc, d) + `<div class="${lrCard} mt-4">
      <h3 class="font-bold text-brand-800 text-lg">🎯 অনুশীলন মোড</h3>
      <p class="text-sm text-slate-600 mt-1">টাইমার নেই। প্রতিটি উত্তর দেওয়ামাত্র সঠিক/ভুল ও ব্যাখ্যা দেখুন। প্রশ্ন আসে আপনার শ্রেণির শেষ হওয়া পরীক্ষাগুলো থেকে। এটি সবার জন্য বিনামূল্যে।</p>
      ${d.total ? `<div class="grid gap-3 mt-4">
        <div class="text-sm">বিষয়/অধ্যায় বেছে নিন<input type="hidden" id="prTopic" value=""><div id="prCards" class="grid grid-cols-2 gap-2 mt-2">${prCards(d.topics)}</div></div>
        <label class="text-sm">প্রশ্নসংখ্যা<select id="prN" class="${exInput} mt-1">${[5, 10, 20, 30, 50].map(n => `<option value="${n}" ${n === 10 ? "selected" : ""}>${bnD(n)}টি</option>`).join("")}</select></label>
        <button type="button" id="prGo" class="${lrBtn}">অনুশীলন শুরু করি</button>
        <p class="text-xs text-slate-500 text-center">মোট ${bnD(d.total)}টি প্রশ্ন আছে।</p></div>`
      : `<p class="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 mt-4">এখনো অনুশীলনের প্রশ্ন নেই। কোনো পরীক্ষা শেষ হয়ে সঠিক উত্তর প্রকাশের সময় পেরোলে তার প্রশ্ন এখানে আসবে।</p>`}
    </div>
    <div class="${lrCard} mt-4">
      <h3 class="font-semibold text-brand-800">🔁 শুধু ভুলগুলো অনুশীলন</h3>
      <p class="text-sm text-slate-600 mt-1">আপনার ভুল ও ফাঁকা রাখা প্রশ্ন: <b>${bnD(d.bankOpen)}টি</b> বাকি, ✅ শিখে ফেলেছেন ${bnD(d.bankLearned)}টি।</p>
      <button type="button" id="prWrong" ${d.bankOpen ? "" : "disabled"} class="${lrBtn} mt-3 w-full ${d.bankOpen ? "" : "opacity-50"}">ভুলগুলো আবার অনুশীলন করি</button>
    </div>`;
  const go = $("#prGo"); if (go) go.addEventListener("click", () => lrStart({ mode: "topic", topic: $("#prTopic").value, n: $("#prN").value }));
  const w = $("#prWrong"); if (w) w.addEventListener("click", () => lrStart({ mode: "wrong", n: 20 }));
  lrFocusBind(fc);
}
/* ---- আমার ফোকাস: পরের করণীয়, দুর্বল টপিক, ঝালাই, স্ট্রিক ---- */
function lrHabitLine(h) {
  if (!h) return "";
  const a = [`🔥 টানা <b>${bnD(h.streak)}</b> দিন`];
  if (h.freezes) a.push(`❄️ ফ্রিজ ${bnD(h.freezes)}টি`);
  if (h.next && h.streak) a.push(`🎯 পরের লক্ষ্য ${bnD(h.next)} দিন (আর ${bnD(h.toNext)})`);
  return a.join(" &nbsp;•&nbsp; ");
}
function lrFocusHtml(f, d) {
  if (!f) return "";
  const rec = f.rec || { kind: "none" };
  const recTxt = rec.kind === "review" ? `🧠 আজ <b>${bnD(rec.n)}টি</b> ভুল-করা প্রশ্ন ঝালাই করার সময় হয়েছে` : rec.kind === "topic" ? `📉 <b>${esc(rec.topic)}</b>-এ আপনি একটু দুর্বল (${lrPct(rec.pc)})। এই টপিকের ১০টি প্রশ্ন করে ফেলুন` : rec.kind === "wrong" ? `🔁 আপনার <b>${bnD(rec.n)}টি</b> ভুল প্রশ্ন বাকি। আগে সেগুলো ঠিক করুন` : rec.kind === "mixed" ? "🎯 আজ ১০টি মিশ্র প্রশ্ন করে হাত চালু রাখুন" : "";
  const weak = (f.weak || []).map(t => `<div class="flex items-center justify-between gap-2 py-2 border-t border-slate-100 first:border-0"><div class="min-w-0"><p class="font-medium truncate">${esc(t.topic)}</p><div class="h-1.5 bg-slate-100 rounded mt-1 w-32"><div class="h-1.5 rounded bg-red-400" style="width:${Math.max(4, Math.round(t.pc))}%"></div></div></div><span class="text-xs text-slate-500 shrink-0">${lrPct(t.pc)}</span>${t.pool ? `<button type="button" data-wt="${esc(t.topic)}" class="shrink-0 px-3 py-1.5 rounded-lg bg-brand-700 text-white text-sm">অনুশীলন</button>` : ""}</div>`).join("");
  return `<div class="${lrCard}">
      <h3 class="font-bold text-brand-800 text-lg">🧭 আমার ফোকাস</h3>
      <p class="text-sm text-amber-800 mt-1">${lrHabitLine(f.habit)}${f.habit && !f.habit.today ? " — আজ একটি কাজ করলেই ধারা থাকবে" : ""}</p>
      ${recTxt ? `<div class="mt-3 rounded-xl bg-brand-50 border border-brand-100 p-3"><p class="text-sm">${recTxt}</p><button type="button" id="fcGo" class="${lrBtn} mt-2 w-full">এখনই শুরু করি</button></div>` : '<p class="text-sm text-slate-500 mt-3">পরীক্ষা দিলে বা অনুশীলন করলে এখানে আপনার করণীয় ও দুর্বল টপিক দেখা যাবে।</p>'}
      ${weak ? `<h4 class="font-semibold text-sm mt-4 mb-1">দুর্বল টপিক</h4>${weak}` : ""}
      ${f.due ? `<p class="text-xs text-slate-500 mt-3">🧠 শিখে ফেলা ভুলগুলো ৭, ১৪, ২১, ৩০ দিন পর আবার আসে — যাতে ভুলে না যান। এখন ঝালাইয়ের অপেক্ষায়: ${bnD(f.due)}টি।</p><button type="button" id="fcRev" class="w-full mt-2 py-2.5 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">🧠 ঝালাই করি</button>` : ""}
    </div>`;
}
function lrFocusBind(f) {
  if (!f) return;
  const rec = f.rec || {};
  const go = $("#fcGo"); if (go) go.addEventListener("click", () => lrStart(rec.kind === "review" ? { mode: "review", n: Math.min(20, rec.n) } : rec.kind === "topic" ? { mode: "topic", topic: rec.topic, n: 10 } : rec.kind === "wrong" ? { mode: "wrong", n: 20 } : { mode: "topic", topic: "", n: 10 }));
  const rv = $("#fcRev"); if (rv) rv.addEventListener("click", () => lrStart({ mode: "review", n: Math.min(20, f.due) }));
  document.querySelectorAll("[data-wt]").forEach(b => b.addEventListener("click", () => lrStart({ mode: "topic", topic: b.dataset.wt, n: 10 })));
}
async function lrStart(par) {
  lr.tab = "practice";
  const d = await lrCall(Object.assign({ action: "practice_pool" }, par)); if (!d) return;
  if (!d.items.length) { lrMsg("এই বাছাইয়ে এখন কোনো প্রশ্ন নেই।", `<div class="mt-4"><button type="button" id="lrBk" class="${lrBtn}">ফিরে যাই</button></div>`); $("#lrBk").addEventListener("click", () => exTab("practice")); return; }
  lr.run = { items: d.items, i: 0, res: [], chosen: null, done: false, par };
  lrQuestion();
}
function lrQuestion() {
  const r = lr.run, q = r.items[r.i], n = r.items.length;
  if (!r.shuf || r.shufI !== r.i) { r.shuf = q.opts.slice().sort(() => Math.random() - 0.5); r.shufI = r.i; }
  const qq = Object.assign({}, q, { opts: r.shuf });
  lrP().innerHTML = `<div class="${lrCard}">
      <div class="flex items-center justify-between text-xs text-slate-500 mb-2"><span>প্রশ্ন ${bnD(r.i + 1)} / ${bnD(n)}</span><span class="rounded-full bg-brand-50 text-brand-700 px-2 py-0.5">${esc(q.topic)}</span></div>
      <div class="h-1.5 bg-slate-100 rounded mb-4"><div class="h-1.5 bg-brand-700 rounded" style="width:${Math.round(r.i / n * 100)}%"></div></div>
      <p class="font-medium leading-relaxed" style="white-space:pre-line">${esc(q.q)}</p>${lrImg(q)}
      <div id="lrOpts" class="grid gap-2 mt-4">${lrOptsHtml(qq, null)}</div>
      <div id="lrFb"></div>
      <div class="flex justify-between items-center mt-5"><button type="button" id="lrStop" class="text-sm underline text-slate-500">এখানেই থামি</button><span id="lrNextW"></span></div>
    </div>`;
  $("#lrOpts").addEventListener("click", ev => {
    const b = ev.target.closest(".lrOpt"); if (!b || r.done) return;
    const k = +b.dataset.k; r.done = true; r.res.push({ key: q.key, chosen: k, ok: k === q.correct, q });
    $("#lrOpts").innerHTML = lrOptsHtml(qq, { chosen: k, done: true });
    $("#lrFb").innerHTML = `<p class="mt-3 font-semibold ${k === q.correct ? "text-emerald-700" : "text-red-600"}">${k === q.correct ? "🎉 সঠিক!" : "❌ ভুল হয়েছে"}</p>${q.explain ? `<p class="text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-2" style="white-space:pre-line">💡 ${esc(q.explain)}</p>` : ""}`;
    $("#lrNextW").innerHTML = `<button type="button" id="lrNext" class="${lrBtn}">${r.i + 1 < n ? "পরের প্রশ্ন →" : "ফল দেখি"}</button>`;
    $("#lrNext").addEventListener("click", () => { r.done = false; r.i++; r.i < n ? lrQuestion() : lrFinish(); });
  });
  $("#lrStop").addEventListener("click", () => { if (!r.res.length || confirm("এখানেই থামবেন? এ পর্যন্তকার উত্তর সংরক্ষণ হবে।")) { r.done = false; r.res.length ? lrFinish() : exTab("practice"); } });
}
async function lrFinish() {
  const r = lr.run, ok = r.res.filter(x => x.ok).length, bad = r.res.length - ok;
  lrMsg("ফল সংরক্ষণ হচ্ছে…");
  let sv = null, fail = false;
  try { sv = await exApi({ action: "practice_save", res: r.res.map(x => x.key + "|" + x.chosen).join(";") }); fail = !sv.ok; } catch (e) { fail = true; }
  const wrongs = r.res.filter(x => !x.ok);
  lrP().innerHTML = `<div class="bg-gradient-to-br from-brand-800 to-brand-700 text-white rounded-2xl p-6 text-center shadow-md">
      <p class="text-sm text-brand-100">অনুশীলনের ফল</p>
      <p class="text-5xl font-bold mt-2">${bnD(ok)} <span class="text-2xl text-brand-100">/ ${bnD(r.res.length)}</span></p>
      <p class="mt-2 text-sm">✅ সঠিক ${bnD(ok)} &nbsp;•&nbsp; ❌ ভুল ${bnD(bad)} &nbsp;•&nbsp; ${lrPct(ok * 100 / r.res.length)}</p>
      ${sv && sv.habit ? `<p class="mt-3 bg-white/15 rounded-xl py-2 text-sm">${sv.habit.hit ? "🏆 " + bnD(sv.habit.hit) + " দিনের মাইলফলক ছুঁয়েছেন! " : ""}${lrHabitLine(sv.habit)}</p>` : ""}
      ${sv && sv.learnedNow && sv.learnedNow.length ? `<p class="mt-3 bg-white/15 rounded-xl py-2 text-sm">🌟 ${bnD(sv.learnedNow.length)}টি ভুল প্রশ্ন আপনি শিখে ফেলেছেন!</p>` : ""}
    </div>
    ${fail ? '<p class="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">⚠ এই ফল সংরক্ষণ করা যায়নি (ইন্টারনেট সমস্যা)। অগ্রগতিতে যোগ হবে না।</p>' : ""}
    ${wrongs.length ? `<h3 class="font-semibold text-brand-800 mt-5 mb-2">যেগুলো ভুল হলো</h3>${wrongs.map(x => lrBankCard(Object.assign({}, x.q, { yours: x.chosen }), false)).join("")}` : '<p class="text-center text-emerald-700 font-semibold mt-5">সবগুলো সঠিক! দারুণ! 👏</p>'}
    <div class="grid gap-2 mt-5"><button type="button" id="lrAgain" class="${lrBtn}">আবার অনুশীলন করি</button><button type="button" id="lrToBank" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">🔁 ভুল থেকে শেখা দেখুন</button></div>`;
  lr.run = null;
  $("#lrAgain").addEventListener("click", () => exTab("practice"));
  $("#lrToBank").addEventListener("click", () => exTab("bank"));
}

/* ---- ভুল থেকে শেখা ---- */
function lrBankCard(q, meta) {
  return `<section class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-3">
    ${meta ? `<div class="flex flex-wrap items-center gap-2 text-xs mb-2"><span class="rounded-full bg-brand-50 text-brand-700 px-2 py-0.5">${esc(q.topic)}</span><span class="text-slate-500">${esc(q.title)}</span>${q.learned ? '<span class="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 font-semibold">✅ শিখে ফেলেছেন</span>' : `<span class="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5">পরপর সঠিক ${bnD(Math.min(q.streak, 2))}/২</span>`}</div>` : ""}
    <p class="font-medium leading-relaxed" style="white-space:pre-line">${esc(q.q)}</p>${lrImg(q)}
    <div class="grid gap-2 mt-3">${q.opts.map(o => {
      const right = o.k === q.correct, mine = q.yours === o.k;
      const cls = right ? "border-emerald-500 bg-emerald-50" : (mine ? "border-red-400 bg-red-50" : "border-slate-200 bg-white");
      return `<div class="flex gap-3 items-start rounded-xl border px-3 py-2.5 ${cls}"><span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 bg-white grid place-items-center text-sm font-semibold">${EXAM_LETTERS[o.k]}</span><span class="pt-0.5">${esc(o.t)}${right ? ' <b class="text-emerald-700">✔ সঠিক</b>' : ""}${mine && !right ? ' <b class="text-red-600">✘ আপনার উত্তর</b>' : ""}</span></div>`;
    }).join("")}</div>
    ${q.yours === -1 ? '<p class="text-xs text-slate-500 mt-2">পরীক্ষায় এই প্রশ্নের উত্তর দেননি।</p>' : ""}
    ${q.explain ? `<p class="text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3" style="white-space:pre-line">💡 ${esc(q.explain)}</p>` : ""}
  </section>`;
}
async function lrBank() {
  const d = await lrCall({ action: "my_bank" }); if (!d) return;
  if (!d.total) { lrMsg("🎉 আপনার কোনো ভুল প্রশ্ন জমা নেই।", '<p class="mt-2">পরীক্ষা দিলে বা অনুশীলনে ভুল হলে প্রশ্নগুলো এখানে জমা হবে, যাতে আপনি আবার শিখতে পারেন।</p>'); return; }
  const topics = Array.from(new Set(d.items.map(x => x.topic)));
  const st = { topic: "", learned: false };
  const draw = () => {
    const list = d.items.filter(x => (!st.topic || x.topic === st.topic) && (st.learned || !x.learned));
    $("#bkList").innerHTML = list.length ? list.map(x => lrBankCard(x, true)).join("") : '<p class="text-center text-slate-500 text-sm py-8">এই বাছাইয়ে কোনো প্রশ্ন নেই।</p>';
  };
  lrP().innerHTML = `<div class="${lrCard}">
      <h3 class="font-bold text-brand-800 text-lg">🔁 ভুল থেকে শেখা</h3>
      <p class="text-sm text-slate-600 mt-1">আপনার ভুল বা ফাঁকা রাখা প্রশ্ন: <b>${bnD(d.open)}টি</b> বাকি • ✅ শিখে ফেলেছেন ${bnD(d.learned)}টি। কোনো প্রশ্ন অনুশীলনে পরপর দুইবার ঠিক করলে সেটি "শিখে ফেলেছেন" হয়।</p>
      <button type="button" id="bkPr" ${d.open ? "" : "disabled"} class="${lrBtn} mt-3 w-full ${d.open ? "" : "opacity-50"}">ভুলগুলো আবার অনুশীলন করি</button>
      <div class="grid grid-cols-2 gap-2 mt-3"><select id="bkTopic" class="${exInput}"><option value="">সব বিষয়</option>${topics.map(t => `<option>${esc(t)}</option>`).join("")}</select>
      <label class="flex items-center gap-2 text-sm"><input type="checkbox" id="bkLearned"> শেখা প্রশ্নও দেখান</label></div>
    </div><div id="bkList" class="mt-4"></div>`;
  draw();
  $("#bkPr").addEventListener("click", () => lrStart({ mode: "wrong", n: 20 }));
  $("#bkTopic").addEventListener("change", e => { st.topic = e.target.value; draw(); });
  $("#bkLearned").addEventListener("change", e => { st.learned = e.target.checked; draw(); });
}

/* ---- আমার বিশ্লেষণ ---- */
function lrChart(h) {
  const W = 320, H = 150, L = 28, R = 10, T = 10, B = 22, w = W - L - R, hh = H - T - B;
  const x = i => L + (h.length === 1 ? w / 2 : i * w / (h.length - 1)), y = v => T + hh - v / 100 * hh;
  const grid = [0, 50, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0"/><text x="${L - 4}" y="${y(v) + 3}" font-size="9" fill="#64748b" text-anchor="end">${v}</text>`).join("");
  const pts = h.map((e, i) => `${x(i)},${y(e.pct)}`).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" class="w-full" role="img" aria-label="পরীক্ষাভিত্তিক নম্বরের শতাংশের রেখাচিত্র">${grid}${h.length > 1 ? `<polyline points="${pts}" fill="none" stroke="#1b2aa6" stroke-width="2"/>` : ""}${h.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.pct)}" r="3.5" fill="#f0b000" stroke="#1b2aa6"/><text x="${x(i)}" y="${H - 8}" font-size="9" fill="#64748b" text-anchor="middle">${bnD(i + 1)}</text>`).join("")}</svg>`;
}
async function lrStats() {
  const d = await lrCall({ action: "my_stats" }); if (!d) return;
  if (!d.count) { lrMsg("এখনো কোনো পরীক্ষা দেননি।", '<p class="mt-2">পরীক্ষা দিলে এখানে আপনার নম্বরের ধারা, শক্তি ও দুর্বল অধ্যায় দেখতে পাবেন।</p>'); return; }
  const tile = (a, b) => `<div class="rounded-xl bg-brand-50 py-3 text-center"><p class="text-xs text-slate-500">${a}</p><p class="font-bold text-xl text-brand-800">${b}</p></div>`;
  const rt = d.ratio, tot = rt.c + rt.w + rt.b;
  const seg = (n, c) => tot ? `<div style="width:${n * 100 / tot}%;background:${c}"></div>` : "";
  const col = pc => pc >= 70 ? "#059669" : pc >= 40 ? "#d97706" : "#dc2626";
  const noAns = d.history.filter(h => !h.has).length;
  const onlyOther = d.topics.length === 1 && d.topics[0].topic === "অন্যান্য";
  lrP().innerHTML = `<div class="${lrCard}">
      <h3 class="font-bold text-brand-800 text-lg">📊 আমার বিশ্লেষণ</h3>
      <div class="grid grid-cols-3 gap-2 mt-3">${tile("পরীক্ষা", bnD(d.count) + "টি")}${tile("গড়", lrPct(d.avg))}${tile("সেরা", lrPct(d.best))}</div>
    </div>
    <div class="${lrCard} mt-4"><h3 class="font-semibold text-brand-800 mb-2">নম্বরের ধারা (শতাংশ)</h3>${lrChart(d.history)}
      <ul class="mt-3 divide-y divide-slate-100 text-sm">${d.history.map((h, i) => {
        const diff = h.avg !== null && h.of >= 3 ? Math.round((h.pct - h.avg) * 10) / 10 : null;
        return `<li class="py-2"><div class="flex justify-between gap-2"><span class="min-w-0 truncate">${bnD(i + 1)}. ${esc(h.title)}</span><b class="shrink-0">${lrPct(h.pct)}</b></div>
        <p class="text-xs text-slate-500">${bnD(h.score)}/${bnD(h.total)} • 🏆 ${bnD(h.rank)}/${bnD(h.of)}${diff !== null ? ` • পরীক্ষার গড়ের চেয়ে <b style="color:${diff >= 0 ? "#059669" : "#dc2626"}">${diff >= 0 ? "↑ " : "↓ "}${bnD(Math.abs(diff))}% ${diff >= 0 ? "বেশি" : "কম"}</b>` : ""}</p></li>`;
      }).join("")}</ul></div>
    ${tot ? `<div class="${lrCard} mt-4"><h3 class="font-semibold text-brand-800 mb-2">সঠিক · ভুল · ফাঁকা</h3>
      <div class="flex h-4 rounded-full overflow-hidden bg-slate-100">${seg(rt.c, "#059669")}${seg(rt.w, "#dc2626")}${seg(rt.b, "#94a3b8")}</div>
      <p class="text-sm mt-2">✅ ${bnD(rt.c)} (${lrPct(rt.c * 100 / tot)}) &nbsp; ❌ ${bnD(rt.w)} (${lrPct(rt.w * 100 / tot)}) &nbsp; ➖ ${bnD(rt.b)} (${lrPct(rt.b * 100 / tot)})</p></div>` : ""}
    <div class="${lrCard} mt-4"><h3 class="font-semibold text-brand-800 mb-2">অধ্যায়/বিষয় অনুযায়ী</h3>
      ${d.topics.length ? d.topics.map((t, i) => `<div class="mb-3"><div class="flex justify-between text-sm gap-2"><span class="truncate">${esc(t.topic)} <span class="text-xs text-slate-400">(${bnD(t.n)}টি)</span></span><b style="color:${col(t.pc)}">${lrPct(t.pc)}</b></div>
        <div class="h-2 bg-slate-100 rounded mt-1"><div class="h-2 rounded" style="width:${t.pc}%;background:${col(t.pc)}"></div></div>
        ${t.pc < 60 && t.topic !== "অন্যান্য" ? `<button type="button" data-prt="${i}" class="mt-1.5 text-xs px-3 py-1 rounded-lg border border-brand-700 text-brand-700 font-semibold">এটি অনুশীলন করুন</button>` : ""}</div>`).join("")
      : '<p class="text-sm text-slate-500">প্রশ্নভিত্তিক তথ্য এখনো নেই।</p>'}
      ${onlyOther ? '<p class="text-xs text-slate-500 mt-1">প্রশ্নগুলোতে এখনো অধ্যায় লেখা হয়নি, তাই অধ্যায়ভিত্তিক ভাগ দেখা যাচ্ছে না।</p>' : ""}
    </div>
    <div class="${lrCard} mt-4"><h3 class="font-semibold text-brand-800 mb-1">অনুশীলন ও ভুল শোধরানো</h3>
      <p class="text-sm text-slate-700">অনুশীলনে ${bnD(d.practice.tries)}বার উত্তর দিয়েছেন, সঠিক ${bnD(d.practice.right)}টি। ভুল-তালিকায় বাকি ${bnD(d.bank.open)}টি, শিখে ফেলেছেন ${bnD(d.bank.learned)}টি।</p>
      <div class="grid grid-cols-2 gap-2 mt-3"><button type="button" id="stPr" class="${lrBtn} text-sm">🎯 অনুশীলন</button><button type="button" id="stBk" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold text-sm">🔁 ভুল থেকে শেখা</button></div></div>
    ${noAns ? `<p class="text-xs text-slate-500 mt-3">${bnD(noAns)}টি পুরোনো পরীক্ষার প্রশ্নভিত্তিক উত্তর সংরক্ষিত নেই, তাই শুধু মোট নম্বর গোনা হয়েছে।</p>` : ""}
    <p class="text-xs text-slate-400 mt-1">এই পাতার সব তথ্য শুধু আপনি দেখতে পান।</p>`;
  document.querySelectorAll("[data-prt]").forEach(b => b.addEventListener("click", () => lrStart({ mode: "topic", topic: d.topics[+b.dataset.prt].topic, n: 10 })));
  $("#stPr").addEventListener("click", () => exTab("practice"));
  $("#stBk").addEventListener("click", () => exTab("bank"));
}
document.querySelectorAll("#exTabs [data-tab]").forEach(b => b.addEventListener("click", () => exTab(b.dataset.tab)));
function lrHash() {
  const m = /^#t-(practice|bank|stats)$/.exec(location.hash || ""); if (!m) return;
  history.replaceState(null, "", location.pathname + location.search);
  exTab(m[1]);
}


/* ===== নোটিফিকেশন (🔔) — Firebase Cloud Messaging ===== */
const pn = { cfg: null, btn: null };
const pnSaved = () => lsGet("ss_push") || null;
const pnIsIos = /iPhone|iPad|iPod/.test(navigator.userAgent);
const pnStandalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const pnSupported = () => "serviceWorker" in navigator && "Notification" in window && "PushManager" in window;
async function pnToken(vapid) {
  if (!window.firebase) await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
  await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
  if (!firebase.apps.length) firebase.initializeApp(CONFIG.firebase);
  const reg = await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready;
  return firebase.messaging().getToken({ vapidKey: vapid, serviceWorkerRegistration: reg });
}
function pnClsSelect(cur) {
  return `<select id="pnCls" class="${exInput} mt-1"><option value="0">সব শ্রেণি (সব বার্তা)</option>${CLS_FILTER.map((c, i) => `<option value="${i + 1}" ${cur === i + 1 ? "selected" : ""}>${c}</option>`).join("")}</select>`;
}
function pnOpen() {
  const sv = pnSaved(), perm = pnSupported() ? Notification.permission : "unsupported";
  const on = sv && perm === "granted";
  let body;
  if (pnIsIos && !pnSupported()) {
    body = `<p class="text-sm text-slate-700">iPhone-এ নোটিফিকেশন পেতে হলে প্রথমে সাইটটি হোম স্ক্রিনে যোগ করতে হবে:</p>
      <ol class="text-sm text-slate-700 list-decimal pl-5 mt-2 space-y-1"><li>Safari-তে সাইটটি খুলে নিচের <b>শেয়ার</b> (□↑) বোতাম চাপুন।</li><li><b>"Add to Home Screen"</b> চাপুন।</li><li>হোম স্ক্রিনের <b>সময় সোপান</b> আইকন থেকে খুলে আবার 🔔 চাপুন।</li></ol>
      <p class="text-xs text-slate-500 mt-2">এর জন্য iOS ১৬.৪ বা নতুন ভার্সন লাগবে।</p>`;
  } else if (perm === "denied") {
    body = `<p class="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">এই ব্রাউজারে নোটিফিকেশন বন্ধ করা আছে। ব্রাউজারের ঠিকানা-বারের 🔒 বা সাইট-সেটিংসে গিয়ে "Notifications" অনুমতি দিন, তারপর আবার চেষ্টা করুন।</p>`;
  } else {
    body = `${on ? '<p class="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-3">✅ নোটিফিকেশন চালু আছে।</p>' : '<p class="text-sm text-slate-700 mb-3">নতুন পরীক্ষা, নোটিশ ও আপডেটের খবর সরাসরি ফোনে পেতে চালু করুন। বার্তায় কোনো ব্যক্তিগত তথ্য থাকে না।</p>'}
      <label class="text-sm">আপনার শ্রেণি (শুধু সেই শ্রেণির বার্তা পাবেন)${pnClsSelect(sv ? sv.cls : (au.profile ? clsNum(au.profile.cls) : 0))}</label>
      <div class="grid gap-2 mt-4"><button type="button" id="pnGo" class="${lrBtn}">${on ? "শ্রেণি হালনাগাদ করুন" : "🔔 নোটিফিকেশন চালু করুন"}</button>${on ? '<button type="button" id="pnOff" class="py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold">বন্ধ করুন</button>' : ""}</div>
      <p id="pnMsg" class="text-sm text-center mt-3"></p>`;
  }
  exOpen(`${exTop("🔔 নোটিফিকেশন")}<div class="${lrCard}">${body}</div>`);
  const go = $("#pnGo"), off = $("#pnOff"), msg = t => { const m = $("#pnMsg"); if (m) m.textContent = t; };
  if (go) go.addEventListener("click", async () => {
    go.disabled = true; msg("অপেক্ষা করুন…");
    try {
      const cls = +$("#pnCls").value;
      if (Notification.permission !== "granted") { const r = await Notification.requestPermission(); if (r !== "granted") { msg("অনুমতি দেওয়া হয়নি, তাই চালু হয়নি।"); go.disabled = false; return; } }
      const token = await pnToken(pn.cfg.vapid);
      if (!token) throw new Error("tok");
      const d = await exApi({ action: "push_sub", token, cls });
      if (!d.ok) throw new Error(d.error || "x");
      lsSet("ss_push", { token, cls, at: Date.now() });
      pnShow(); pnOpen(); msg("✅ সংরক্ষণ হয়েছে! নতুন খবর এলে ফোনে জানাব।"); return;
    } catch (e) { msg("চালু করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।"); }
    go.disabled = false; pnShow();
  });
  if (off) off.addEventListener("click", async () => {
    off.disabled = true;
    try {
      const sv2 = pnSaved(); if (sv2) await exApi({ action: "push_unsub", token: sv2.token });
      try { await firebase.messaging().deleteToken(); } catch (e) {}
    } catch (e) {}
    lsSet("ss_push", null); pnShow(); pnOpen();
  });
}
function pnShow() { if (pn.btn) pn.btn.textContent = pnSaved() && Notification.permission === "granted" ? "🔔" : "🔕"; }
// দিনে একবার টোকেন নতুন করে মিলিয়ে নেয় (টোকেন বদলালে সার্ভারে হালনাগাদ)
async function pnSync() {
  const sv = pnSaved(); if (!sv || !pnSupported() || Notification.permission !== "granted" || Date.now() - (sv.at || 0) < 864e5) return;
  try {
    const t = await pnToken(pn.cfg.vapid); if (!t) return;
    const d = await exApi({ action: "push_sub", token: t, cls: sv.cls });
    if (d.ok) lsSet("ss_push", { token: t, cls: sv.cls, at: Date.now() });
  } catch (e) {}
}
async function pnInit() {
  if (!CONFIG.examApi || !CONFIG.firebase || !/^https?:$/.test(location.protocol)) return;
  if (!pnSupported() && !(pnIsIos && !pnStandalone())) return;
  let d; try { d = await exApi({ action: "push_cfg" }); } catch (e) { return; }
  if (!d || !d.ok || !d.on) return;
  pn.cfg = d;
  const a = $("#authBtn"); if (!a || !a.parentNode) return;
  const b = document.createElement("button");
  b.type = "button"; b.id = "pushBtn"; b.setAttribute("aria-label", "নোটিফিকেশন");
  b.className = "px-2.5 py-1.5 rounded-lg border border-slate-300 text-lg leading-none hover:bg-slate-50";
  a.parentNode.insertBefore(b, a); pn.btn = b; pnShow();
  b.addEventListener("click", pnOpen);
  pnSync();
}
window.addEventListener("load", () => setTimeout(pnInit, 1200));

/* ----- র‍্যাংকিং ----- */
async function exBoard(e, fromResult) {
  exOpen(`${exTop("র‍্যাংকিং — " + e.title)}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  let d;
  try { d = await exApi({ action: "board", exam: e.id }); if (!d.ok) throw new Error(d.error); }
  catch (x) { exOpen(`${exTop("র‍্যাংকিং")}<p class="text-center text-slate-600 py-16">${esc(x && x.message && x.message !== "net" && !/fetch|Failed|json|JSON/i.test(x.message) ? x.message : NET_MSG)}</p>`); return; }
  const classes = Array.from(new Set(d.list.map(r => r.cls))).filter(Boolean).sort((a, b) => EXAM_CLASSES.indexOf(a) - EXAM_CLASSES.indexOf(b));
  const medal = n => n === 1 ? "🥇" : n === 2 ? "🥈" : n === 3 ? "🥉" : bnD(n);
  const row = r => `<tr class="border-t border-slate-100 ${r.me ? "bg-brand-50 font-semibold ring-1 ring-inset ring-brand-500" : (r.rank <= 3 ? "bg-amber-50" : "")}">
      <td class="py-2.5 pl-3 pr-2 font-semibold">${medal(r.rank)}</td><td class="py-2.5 pr-2">${esc(r.name)}${r.me ? ' <span class="text-[11px] text-brand-700">(আপনি)</span>' : ""}</td>
      <td class="py-2.5 pr-2 text-xs text-slate-600">${esc(r.cls)}</td><td class="py-2.5 pr-2 font-semibold text-brand-800">${bnD(r.score)}<span class="text-slate-400 text-xs">/${bnD(r.total)}</span></td>
      <td class="py-2.5 pr-3 text-xs text-slate-600 tabular-nums">${fmtMS(r.secs)}</td></tr>`;
  const draw = f => {
    const rows = d.list.filter(r => !f || r.cls === f);
    $("#exRows").innerHTML = (rows.length ? rows.map(row).join("") : '<tr><td colspan="5" class="py-8 text-center text-slate-500">কোনো ফলাফল নেই।</td></tr>')
      + (d.mine && !f ? '<tr><td colspan="5" class="text-center text-slate-400 text-xs py-1">⋮</td></tr>' + row(d.mine) : "");
  };
  exOpen(`${exTop("র‍্যাংকিং — " + d.title)}
    <p class="text-sm text-slate-500 mb-3">মোট অংশগ্রহণকারী: ${bnD(d.count)} জন${d.count > 100 ? " (শীর্ষ ১০০ জন দেখানো হচ্ছে)" : ""}</p>
    ${classes.length > 1 ? `<select id="exFilter" class="${exInput} mb-3"><option value="">সব শ্রেণি</option>${classes.map(c => `<option>${esc(c)}</option>`).join("")}</select>` : ""}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"><table class="w-full text-sm">
      <thead class="bg-brand-50 text-brand-800 text-left text-xs"><tr><th class="py-2 pl-3 pr-2">অবস্থান</th><th class="py-2 pr-2">নাম</th><th class="py-2 pr-2">শ্রেণি</th><th class="py-2 pr-2">নম্বর</th><th class="py-2 pr-3">সময়</th></tr></thead>
      <tbody id="exRows"></tbody></table></div>
    <p class="text-xs text-slate-500 mt-3">নম্বর সমান হলে যে কম সময়ে শেষ করেছে সে এগিয়ে। গোপনীয়তার জন্য শুধু নামের প্রথম অংশ দেখানো হয়।${au.user ? "" : " সাইন ইন করে পরীক্ষা দিলে এখানে আপনার অবস্থান আলাদা করে চিহ্নিত থাকে।"}</p><div class="h-10"></div>`);
  draw("");
  const f = $("#exFilter"); if (f) f.addEventListener("change", () => draw(f.value));
}

/* ----- সঠিক উত্তর (পরীক্ষার সময়সীমা শেষে সবার জন্য; সাইন ইন করা অংশগ্রহণকারী নিজের পরীক্ষার উত্তর আগেই দেখে) ----- */
async function exReview(e) {
  exOpen(`${exTop("সঠিক উত্তর — " + e.title)}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  try {
    const d = await exApi({ action: "review", exam: e.id });
    if (!d.ok) {
      exOpen(`${exTop("সঠিক উত্তর")}<div class="text-center py-14"><p class="text-slate-700">${esc(d.error || "এখন দেখা যাচ্ছে না।")}</p>
        <div id="exRvAct" class="mt-5"></div></div>`);
      const full = ex.exams.find(x => x.id === e.id) || e;
      const act = $("#exRvAct");
      if (d.code === "login") { act.innerHTML = '<button type="button" id="exRvB" class="px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold">সাইন ইন করুন</button>'; $("#exRvB").addEventListener("click", () => exAuth("in", "", () => exReview(e))); }
      return;
    }
    exOpen(`${exTop("সঠিক উত্তর — " + d.title)}<div class="mb-4">${exRetryBtn(d.review)}</div>${exReviewHtml(d.review)}<div class="h-10"></div>`);
    exRetryBind(d.title, d.review);
  } catch (x) { exOpen(`${exTop("সঠিক উত্তর")}<p class="text-center text-slate-600 py-16">${NET_MSG}</p>`); }
}

/* ----- সাইন ইন / সাইন আপ (Firebase Authentication) ----- */
// CONFIG.firebase ফাঁকা থাকলে সাইন ইনের বোতাম লুকানো থাকবে।
const AUTH_ERR = {
  "auth/invalid-credential": "ইমেইল বা পাসওয়ার্ড ঠিক নয়।", "auth/wrong-password": "ইমেইল বা পাসওয়ার্ড ঠিক নয়।", "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট নেই। আগে সাইন আপ করুন।",
  "auth/email-already-in-use": "এই ইমেইলে আগেই অ্যাকাউন্ট আছে। সাইন ইন করুন।", "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।", "auth/invalid-email": "সঠিক ইমেইল লিখুন।",
  "auth/popup-closed-by-user": "সাইন ইন সম্পন্ন হয়নি। আবার চেষ্টা করুন।", "auth/cancelled-popup-request": "সাইন ইন সম্পন্ন হয়নি। আবার চেষ্টা করুন।",
  "auth/popup-blocked": "পপআপ আটকে গেছে। ব্রাউজারে পপআপের অনুমতি দিয়ে আবার চেষ্টা করুন, অথবা ইমেইল দিয়ে সাইন ইন করুন।",
  "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।", "auth/network-request-failed": NET_MSG, "auth/missing-password": "পাসওয়ার্ড দিন।",
  "auth/unauthorized-domain": "এই ওয়েবসাইটের ঠিকানা সাইন ইনের জন্য অনুমোদিত নয় (Firebase → Authorized domains-এ যোগ করতে হবে)।"
};
const authMsg = e => AUTH_ERR[e && e.code] || "সাইন ইন করা যায়নি। আবার চেষ্টা করুন।";
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
function authBtnUpdate() {
  const b = $("#authBtn"); if (!b) return;
  const nm = au.user ? ((au.profile && au.profile.name) || au.user.displayName || (/\.invalid$/.test(au.user.email || "") ? "" : au.user.email) || "আমি").split(" ")[0] : "";
  if (!au.user) { b.textContent = "সাইন ইন"; return; }
  const ph = au.profile && au.profile.photo;
  b.innerHTML = `<span class="ss-acc inline-flex items-center gap-1.5">${ph ? avatarHtml(ph, nm, 22) : "👤"} <span class="ss-nm">${esc(nm)}</span>${typeof au.tokens === "number" ? `<span class="ss-tk">🪙${bnD(au.tokens)}</span>` : ""}</span>`;
}
function tkSet(n) { if (typeof n === "number" && au.user) { au.tokens = n; authBtnUpdate(); } }
async function authInit() {
  const c = CONFIG.firebase;
  if (!c || !c.apiKey || !CONFIG.examApi) return false;
  $("#authBtn").classList.remove("hidden");
  $("#authBtn").addEventListener("click", () => { if (au.user) exMyPage(); else exAuth("in", "", null); });
  try {
    const v = "10.12.2";
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-auth-compat.js`);
    firebase.initializeApp(c);
    au.fb = firebase.auth(); au.fb.languageCode = "bn";
    au.fb.onAuthStateChanged(async u => {
      au.user = u; au.ready = true;
      if (!u) { au.profile = null; au.tokens = undefined; try { const v = localStorage.getItem(LS_CLS), n = v === null ? 0 : +v; cf.n = CLS_PICKABLE.includes(n) ? n : 0; cf.picked = v !== null; } catch (x) { cf.n = 0; cf.picked = false; } applyTheme(cf.n); clsSync(); if ($("#examModal").classList.contains("hidden")) $("#examBody").innerHTML = ""; }
      authBtnUpdate();
      await exLoad();
      if (lr.tab !== "exams" && !lr.run) exTab(lr.tab);
      if (u) { try { const d = await exApi({ action: "me" }); if (d.ok) { au.profile = d.profile; tkSet(d.tokens); authBtnUpdate(); clsFromProfile(); if (d.profile && d.profile.enrolled && $("#noticeGrid")) exApi({ action: "notices" }).then(n => { if (n && n.ok && Array.isArray(n.items)) renderNotices(n.items); }).catch(() => {}); } } catch (x) {} }
    });
  } catch (e) { au.fb = null; return "failed"; }
  return true;
}

const PH_DOM = "@phone.somoysopan.invalid";
function phNorm(v) {
  let t = toEn(String(v || "")).replace(/[\s-]/g, "");
  if (/^\+?88/.test(t) && !/^01/.test(t)) t = t.replace(/^\+?88/, "");
  return /^01[3-9]\d{8}$/.test(t) ? t : "";
}
function lsGetSafe(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
function exAuth(mode, msg, then) {
  if (then !== undefined) au.then = then;
  const up = mode === "up";
  if (!au.fb) { exOpen(`${exTop("সাইন ইন")}<p class="text-center text-slate-600 py-16">সাইন ইন এই মুহূর্তে চালু করা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।</p>`); return; }
  exOpen(`${exTop(up ? "সাইন আপ (নতুন অ্যাকাউন্ট)" : "সাইন ইন")}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 grid gap-4">
      <div role="group" aria-label="আপনি কে" class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
        <button type="button" id="auRoleS" aria-pressed="true" class="py-2.5 rounded-lg text-sm font-semibold bg-white text-brand-800 shadow-sm">🎓 শিক্ষার্থী</button>
        <button type="button" id="auRoleT" aria-pressed="false" class="py-2.5 rounded-lg text-sm font-semibold text-slate-600">👨‍🏫 শিক্ষক</button>
      </div>
      <div id="auTea" class="hidden grid gap-3">
        <p class="text-sm text-slate-700">আপনি কোচিংয়ের নিবন্ধিত শিক্ষক হলে নিজের Google অ্যাকাউন্ট দিয়ে শিক্ষক-প্যানেলে সাইন ইন করুন। সেখানে নিজের বিষয়ের পরীক্ষা বানানো, ফল বিশ্লেষণ, রিসোর্স আপলোড, ডাউটের উত্তর ও ক্লাস রুটিন দেখা যায়।</p>
        <a href="admin/" class="w-full text-center py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-lg">👨‍🏫 শিক্ষক-প্যানেলে যান</a>
        <p class="text-xs text-slate-500">শিক্ষক হিসেবে নিবন্ধিত না থাকলে কোচিংয়ের মালিকের সাথে যোগাযোগ করুন।</p>
      </div>
      <div id="auStu" class="grid gap-4">
      <p class="text-sm text-slate-600">${au.then ? "পরীক্ষা দিতে সাইন ইন ও মোবাইল যাচাই করতে হয়। " : ""}সাইন ইন করলে আপনার ফল জমা থাকে, নাম-মোবাইল নিজে থেকে বসে যায়, এবং জমা দেওয়ার পরপরই সঠিক উত্তর ও ব্যাখ্যা দেখা যায়।</p>
      ${/FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|MicroMessenger/i.test(navigator.userAgent) ? '<p class="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">⚠ আপনি ফেসবুক/মেসেঞ্জারের ভেতরের ব্রাউজারে আছেন। এখানে "Google দিয়ে চালিয়ে যান" কাজ নাও করতে পারে। ওপরের ⋮ বা ••• মেনু থেকে <b>"Chrome-এ খুলুন"</b> চাপুন, অথবা নিচে ইমেইল দিয়ে সাইন ইন করুন।</p>' : ""}
      <p class="text-xs text-slate-500">সাইন ইন বা সাইন আপ করে আপনি আমাদের <button type="button" data-legal="privacy" class="underline text-brand-700">গোপনীয়তা নীতি</button> ও <button type="button" data-legal="terms" class="underline text-brand-700">শর্তাবলি</button> মেনে নিচ্ছেন। ১৮ বছরের কম বয়সীরা অভিভাবকের জানা অনুযায়ী সাইন ইন করবে।</p>
      <button type="button" id="auGoogle" class="w-full py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 font-semibold flex items-center justify-center gap-2">
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
        Google দিয়ে চালিয়ে যান</button>
      <div class="flex items-center gap-3 text-xs text-slate-400"><span class="h-px bg-slate-200 flex-1"></span>অথবা মোবাইল নম্বর দিয়ে<span class="h-px bg-slate-200 flex-1"></span></div>
      <form id="auForm" class="grid gap-3" novalidate>
        ${up ? `<div><label class="block text-sm font-medium mb-1" for="auName">নাম *</label><input id="auName" type="text" maxlength="60" autocomplete="name" class="${exInput}"></div>` : ""}
        ${up ? `<div><label class="block text-sm font-medium mb-1" for="auPhone">মোবাইল নম্বর *</label><input id="auPhone" type="tel" inputmode="numeric" maxlength="14" placeholder="01XXXXXXXXX" autocomplete="tel" class="${exInput}"></div>
        <div><label class="block text-sm font-medium mb-1" for="auEmail">ইমেইল <span class="text-slate-400 font-normal">(ঐচ্ছিক)</span></label><input id="auEmail" type="email" autocomplete="email" class="${exInput}"><p class="text-xs text-amber-800 mt-1">💡 ইমেইল দিলে পাসওয়ার্ড ভুলে গেলে নিজেই রিসেট করতে পারবেন। না দিলে আমাদের জানাতে হবে। ইমেইল দিলে পরে সেই ইমেইল দিয়েই সাইন ইন করবেন।</p></div>` : `<div><label class="block text-sm font-medium mb-1" for="auEmail">মোবাইল নম্বর বা ইমেইল *</label><input id="auEmail" type="text" autocomplete="username" class="${exInput}"></div>`}
        <div><label class="block text-sm font-medium mb-1" for="auPass">পাসওয়ার্ড *</label><input id="auPass" type="password" autocomplete="${up ? "new-password" : "current-password"}" placeholder="${up ? "কমপক্ষে ৬ অক্ষর" : ""}" class="${exInput}"></div>
        <p id="auErr" class="${msg ? "" : "hidden "}text-sm rounded-lg px-3 py-2 ${/^✅/.test(msg || "") ? "text-emerald-800 bg-emerald-50 border border-emerald-200" : "text-red-700 bg-red-50 border border-red-200"}">${esc(msg || "")}</p>
        <button id="auGo" type="submit" class="w-full py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-lg">${up ? "সাইন আপ করুন" : "সাইন ইন করুন"}</button>
      </form>
      <div class="flex items-center justify-between text-sm">
        <button type="button" id="auSwitch" class="text-brand-700 font-medium underline">${up ? "অ্যাকাউন্ট আছে? সাইন ইন" : "নতুন? সাইন আপ করুন"}</button>
        ${up ? "" : '<button type="button" id="auForgot" class="text-slate-500 underline">পাসওয়ার্ড ভুলে গেছেন?</button>'}
      </div>
      <p class="text-xs text-slate-500">Facebook/Messenger-এর ভেতরের ব্রাউজারে Google সাইন ইন নাও চলতে পারে — তখন Chrome-এ সাইটটি খুলুন অথবা ইমেইল দিয়ে সাইন ইন করুন। আমরা আপনার পাসওয়ার্ড দেখতে বা জমা রাখতে পারি না।</p>
      </div>
    </div>`);
  const roleSet = t => {
    $("#auStu").classList.toggle("hidden", t); $("#auTea").classList.toggle("hidden", !t);
    const on = "bg-white text-brand-800 shadow-sm", off = "text-slate-600";
    $("#auRoleS").className = "py-2.5 rounded-lg text-sm font-semibold " + (t ? off : on); $("#auRoleT").className = "py-2.5 rounded-lg text-sm font-semibold " + (t ? on : off);
    $("#auRoleS").setAttribute("aria-pressed", String(!t)); $("#auRoleT").setAttribute("aria-pressed", String(t));
  };
  $("#auRoleS").addEventListener("click", () => roleSet(false)); $("#auRoleT").addEventListener("click", () => roleSet(true));
  const err = (t, good) => { const p = $("#auErr"); if (!p) return; p.textContent = t; p.className = "text-sm rounded-lg px-3 py-2 " + (good ? "text-emerald-800 bg-emerald-50 border border-emerald-200" : "text-red-700 bg-red-50 border border-red-200"); };
  const busy = on => { const b = $("#auGo"); if (b) { b.disabled = on; b.textContent = on ? "অপেক্ষা করুন…" : (up ? "সাইন আপ করুন" : "সাইন ইন করুন"); } };
  $("#auSwitch").addEventListener("click", () => exAuth(up ? "in" : "up"));
  $("#auGoogle").addEventListener("click", async () => {
    try { await au.fb.signInWithPopup(new firebase.auth.GoogleAuthProvider()); await exAfterAuth(); }
    catch (e) { err(authMsg(e)); }
  });
  const fg = $("#auForgot");
  if (fg) fg.addEventListener("click", async () => {
    const em = $("#auEmail").value.trim(); if (!em) return err("আগে ওপরে আপনার মোবাইল নম্বর বা ইমেইল লিখুন।");
    if (!/@/.test(em)) {
      const p = $("#auErr"); p.className = "text-sm rounded-lg px-3 py-2 text-amber-900 bg-amber-50 border border-amber-200";
      p.innerHTML = `মোবাইল নম্বর দিয়ে খোলা অ্যাকাউন্টের পাসওয়ার্ড আমরাই রিসেট করে দিই। <a class="underline font-semibold" target="_blank" rel="noopener" href="https://wa.me/88${CONFIG.phones[0]}?text=${encodeURIComponent("আসসালামু আলাইকুম। আমার সাইট-অ্যাকাউন্টের পাসওয়ার্ড ভুলে গেছি, রিসেট করে দিন। মোবাইল: " + (phNorm(em) || em))}">WhatsApp-এ জানান</a>।`;
      return;
    }
    try { await au.fb.sendPasswordResetEmail(em); err("✅ পাসওয়ার্ড বদলানোর লিংক ইমেইলে পাঠানো হয়েছে (Spam ফোল্ডারও দেখুন)।", true); } catch (e) { err(authMsg(e)); }
  });
  $("#auForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    let em = $("#auEmail").value.trim(); const pw = $("#auPass").value, nm = up ? $("#auName").value.trim() : "";
    let ph = "";
    if (up && nm.length < 2) return err("আপনার নাম লিখুন।");
    if (up) {
      ph = phNorm($("#auPhone").value); if (!ph) return err("সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)।");
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return err("ইমেইল ঠিক নেই। না দিতে চাইলে ঘরটি ফাঁকা রাখুন।");
      if (!em) em = ph + PH_DOM; else try { localStorage.setItem("ss_signup_phone", ph); } catch (x) {}
    } else {
      if (!em) return err("মোবাইল নম্বর বা ইমেইল লিখুন।");
      if (!/@/.test(em)) { ph = phNorm(em); if (!ph) return err("সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)।"); em = ph + PH_DOM; }
    }
    if (!pw) return err("পাসওয়ার্ড দিন।");
    busy(true);
    try {
      if (up) { const c = await au.fb.createUserWithEmailAndPassword(em, pw); try { await c.user.updateProfile({ displayName: nm }); } catch (x) {} }
      else await au.fb.signInWithEmailAndPassword(em, pw);
      await exAfterAuth();
    } catch (e) { busy(false); err(authMsg(e) + (!up && /\.invalid$/.test(em) ? " (ইমেইল দিয়ে সাইন আপ করে থাকলে সেই ইমেইল দিয়ে সাইন ইন করুন।)" : "")); }
  });
}

// সাইন ইনের পর: প্রোফাইল অসম্পূর্ণ হলে পূরণ করায়, নইলে আটকে থাকা কাজে বা "আমার পাতা"-য় যায়
try { const rf = new URLSearchParams(location.search).get("ref"); if (rf && /^[A-Za-z0-9]{4,20}$/.test(rf)) localStorage.setItem("ss_ref", rf.toUpperCase()); } catch (e) {}
async function refSend() {
  let c = ""; try { c = localStorage.getItem("ss_ref") || ""; } catch (e) {}
  if (!c || !au.user) return;
  try { await exApi({ action: "ref_set", code: c }); localStorage.removeItem("ss_ref"); } catch (e) {}
}
async function exAfterAuth() {
  exOpen('<p class="text-center text-slate-500 py-24">লোড হচ্ছে…</p>');
  let d = null;
  try { d = await exApi({ action: "me" }); } catch (x) {}
  if (d && d.ok) { au.profile = d.profile; tkSet(d.tokens); refSend(); }
  authBtnUpdate(); clsFromProfile();
  const then = au.then; au.then = null;
  if (!au.profile || !au.profile.phone || !au.profile.cls || !au.profile.name) return exProfileForm(then, true);
  if (then) then(); else exMyPage(d);
}

function exProfileForm(then, first, msg) {
  const pf = au.profile || {};
  exOpen(`${exTop(first ? "আপনার তথ্য দিন" : "প্রোফাইল বদলান")}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <p class="text-sm text-slate-600 mb-4">${first ? "একবার তথ্য দিলেই হবে — পরের বার পরীক্ষার ফরমে এগুলো নিজে থেকে বসে যাবে।" : ""}</p>
      <form id="pfForm" class="grid gap-4" novalidate>
        <div><label class="block text-sm font-medium mb-1" for="pfName">নাম *</label><input id="pfName" type="text" maxlength="60" value="${esc(pf.name || (au.user && au.user.displayName) || "")}" class="${exInput}"></div>
        <div><label class="block text-sm font-medium mb-1" for="pfPhone">মোবাইল নম্বর *</label><input id="pfPhone" type="tel" inputmode="numeric" maxlength="14" placeholder="01XXXXXXXXX" value="${esc(pf.phone || lsGetSafe("ss_signup_phone"))}" class="${exInput}"></div>
        <div><label class="block text-sm font-medium mb-1" for="pfG">অভিভাবকের মোবাইল নম্বর <span class="text-slate-400 font-normal">(ঐচ্ছিক)</span></label><input id="pfG" type="tel" inputmode="numeric" maxlength="14" placeholder="01XXXXXXXXX" value="${esc(pf.gphone || "")}" class="${exInput}"></div>
        ${pf.cls && pf.clsLocked ? `<div><p class="block text-sm font-medium mb-1">শ্রেণি</p><input id="pfCls" type="hidden" value="${esc(pf.cls)}">
          <div class="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"><span class="font-semibold text-brand-800">🔒 ${esc(pf.cls)}</span>${pf.clsReq ? "" : `<button type="button" id="crOpen" class="text-xs rounded-full border border-brand-200 bg-white text-brand-800 px-3 py-1.5">শ্রেণি বদলাতে চাই</button>`}</div>
          ${pf.clsReq ? `<p class="mt-2 text-sm rounded-lg bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2">⏳ "${esc(pf.clsReq.to)}" শ্রেণিতে যাওয়ার অনুরোধ পাঠানো হয়েছে — অ্যাডমিনের অনুমোদনের অপেক্ষায়।</p>` : `<p class="text-xs text-slate-500 mt-1">একবার বাছা শ্রেণি নিজে বদলানো যায় না। বদলাতে চাইলে অ্যাডমিনের অনুমতি লাগবে।</p>`}
          <div id="crBox" class="hidden mt-2 grid gap-2 rounded-xl border border-brand-200 bg-brand-50/50 p-3">
            <label class="text-sm font-medium" for="crTo">নতুন শ্রেণি</label>
            <select id="crTo" class="${exInput}">${EXAM_CLASSES.filter(c => c !== pf.cls).map(c => `<option>${esc(c)}</option>`).join("")}</select>
            <label class="text-sm font-medium" for="crWhy">কারণ <span class="text-slate-400 font-normal">(ঐচ্ছিক)</span></label>
            <input id="crWhy" type="text" maxlength="160" class="${exInput}" placeholder="যেমন: ভুল শ্রেণি বেছে ফেলেছিলাম">
            <p id="crErr" class="hidden text-sm text-red-700"></p>
            <button type="button" id="crSend" class="w-full py-2.5 rounded-xl bg-brand-700 text-white font-semibold">অনুরোধ পাঠান</button></div></div>`
        : `<div><label class="block text-sm font-medium mb-1" for="pfCls">শ্রেণি * <span class="text-slate-400 font-normal">(একবার বাছলে নিজে বদলানো যাবে না)</span></label><select id="pfCls" class="${exInput}"><option value="">-- শ্রেণি নির্বাচন করুন --</option>${EXAM_CLASSES.map(c => `<option ${pf.cls === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>`}
        <div><p class="block text-sm font-medium mb-1">আপনার ছবি <span class="text-slate-400 font-normal">(ঐচ্ছিক — না দিলেও কোনো সমস্যা নেই)</span></p>
          <div class="flex items-center gap-3"><div id="pfPhPrev">${avatarHtml(pf.photo, pf.name || (au.user && au.user.displayName), 64)}</div>
            <div class="grid gap-1"><label class="px-3 py-2 rounded-lg border border-slate-300 text-sm cursor-pointer text-center">📷 ছবি বাছুন<input id="pfPhFile" type="file" accept="image/*" class="hidden"></label>
            <button type="button" id="pfPhDel" class="${pf.photo ? "" : "hidden "}text-xs text-red-700 underline">ছবি সরান</button></div></div>
          <p class="text-xs text-slate-500 mt-1">ছবি শুধু আপনি ও কোচিংয়ের মালিক দেখতে পারবেন, সাইটে কোথাও প্রকাশ হয় না।</p></div>
        <p id="pfErr" class="${msg ? "" : "hidden "}text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">${esc(msg || "")}</p>
        <button id="pfGo" type="submit" class="w-full py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-lg">সংরক্ষণ করুন</button>
        <p class="text-xs text-slate-500">আপনার ও অভিভাবকের নম্বর র‍্যাংকিংসহ কোথাও কাউকে দেখানো হয় না। অভিভাবকের নম্বর শুধু "অভিভাবককে WhatsApp-এ পাঠান" বোতামের জন্য।</p>
      </form></div>`);
  if ($("#crOpen")) $("#crOpen").addEventListener("click", () => { $("#crBox").classList.toggle("hidden"); });
  if ($("#crSend")) $("#crSend").addEventListener("click", async () => {
    const b = $("#crSend"), e = $("#crErr"); b.disabled = true; b.textContent = "পাঠানো হচ্ছে…"; e.classList.add("hidden");
    try {
      const d = await exApi({ action: "cls_req", cls: $("#crTo").value, reason: $("#crWhy").value.trim() });
      if (!d.ok) { b.disabled = false; b.textContent = "অনুরোধ পাঠান"; e.textContent = d.error || "পাঠানো যায়নি।"; e.classList.remove("hidden"); return; }
      au.profile = Object.assign({}, au.profile, { clsReq: d.clsReq }); exProfileForm(then, first);
    } catch (x) { b.disabled = false; b.textContent = "অনুরোধ পাঠান"; e.textContent = NET_MSG; e.classList.remove("hidden"); }
  });
  let pfPhoto;   // undefined = বদলায়নি, "" = সরাতে হবে, নইলে নতুন ছবি
  $("#pfPhFile").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    try { pfPhoto = await photoShrink(f); $("#pfPhPrev").innerHTML = avatarHtml(pfPhoto, "", 64); $("#pfPhDel").classList.remove("hidden"); }
    catch (x) { const p = $("#pfErr"); p.textContent = "ছবিটি পড়া যায়নি। অন্য একটি ছবি বাছুন, অথবা ছবি ছাড়াই সংরক্ষণ করুন।"; p.classList.remove("hidden"); }
  });
  $("#pfPhDel").addEventListener("click", () => { pfPhoto = ""; $("#pfPhPrev").innerHTML = avatarHtml("", pf.name || "", 64); $("#pfPhDel").classList.add("hidden"); });
  $("#pfForm").addEventListener("submit", async ev => {
    ev.preventDefault();
    const name = $("#pfName").value.trim(), phone = $("#pfPhone").value.trim(), cls = $("#pfCls").value, gphone = $("#pfG").value.trim();
    const err = t => { const p = $("#pfErr"); p.textContent = t; p.classList.remove("hidden"); };
    if (name.length < 2) return err("আপনার নাম লিখুন।");
    if (!/^(\+?88)?01[3-9][\d০-৯]{8}$/.test(phone.replace(/[\s-]/g, "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)))) return err("সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।");
    if (!cls) return err("শ্রেণি বেছে নিন।");
    if (gphone && !/^(\+?88)?01[3-9][\d০-৯]{8}$/.test(gphone.replace(/[\s-]/g, "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)))) return err("অভিভাবকের মোবাইল নম্বর ঠিক নেই (যেমন 01XXXXXXXXX), না দিলে ঘরটি ফাঁকা রাখুন।");
    const b = $("#pfGo"); b.disabled = true; b.textContent = "অপেক্ষা করুন…";
    try {
      const d = await exApi({ action: "profile", name, phone, cls, gphone });
      if (!d.ok) { b.disabled = false; b.textContent = "সংরক্ষণ করুন"; return err(d.error || "সংরক্ষণ করা যায়নি।"); }
      const nz = v => v.replace(/[০-৯]/g, c => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g, "").replace(/^88/, "");
      const oldPf = au.profile || {}, samePhone = String(oldPf.phone || "") === nz(phone);
      au.profile = Object.assign({}, oldPf, { name, phone: nz(phone), cls: oldPf.clsLocked ? oldPf.cls : cls, clsLocked: true, gphone: nz(gphone) }, samePhone ? {} : { verified: !!oldPf.enrolled, vcode: "", vsent: false });
      if (pfPhoto !== undefined) {
        try { const r = pfPhoto ? await exPost({ action: "photo_set", photo: pfPhoto }) : await exPost({ action: "photo_del" }); if (r.ok) au.profile.photo = pfPhoto; } catch (x) {}   // ছবি না গেলেও তথ্য সংরক্ষিত থাকে
      }
      authBtnUpdate(); clsFromProfile();
      if (then) then(); else exMyPage();
    } catch (x) { b.disabled = false; b.textContent = "সংরক্ষণ করুন"; err(NET_MSG); }
  });
}

/* ----- মোবাইল যাচাই (বিনামূল্যে: নিজের নম্বর থেকে কোড WhatsApp-এ পাঠান, আমরা মিলিয়ে যাচাই করি) ----- */
function exNeedVerify(then) {
  if (au.profile && au.profile.verified === false) { exVerify(then); return true; }
  return false;
}
async function exVerify(then, msg) {
  if (!au.user) return exAuth("in", "", () => exVerify(then));
  exOpen(`${exTop("মোবাইল নম্বর যাচাই")}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  let d = null;
  try { d = await exApi({ action: "me" }); } catch (x) {}
  if (!d || !d.ok) { exOpen(`${exTop("মোবাইল নম্বর যাচাই")}<p class="text-center text-slate-600 py-16">${esc((d && d.error) || NET_MSG)}</p>`); return; }
  au.profile = d.profile; tkSet(d.tokens); authBtnUpdate();
  const pf = d.profile;
  if (pf.verified) { if (then) return then(); return exMyPage(d); }
  if (!pf.phone) return exProfileForm(() => exVerify(then), false, "যাচাইয়ের আগে আপনার মোবাইল নম্বর দিন।");
  const text = "যাচাই কোড: " + pf.vcode + "\nমোবাইল: " + pf.phone + "\nনাম: " + (pf.name || "") + "\n(সময় সোপান ওয়েবসাইট)";
  exOpen(`${exTop("মোবাইল নম্বর যাচাই")}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      ${msg ? `<p class="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3">${esc(msg)}</p>` : ""}
      <p class="text-sm text-slate-600">ভুয়া নম্বর ঠেকাতে পরীক্ষা, টোকেন ও রিসোর্সের আগে নম্বর যাচাই করতে হয়। এটি <b>বিনামূল্যে</b>।</p>
      <p class="text-sm mt-3">আপনার নম্বর: <b>${esc(pf.phone)}</b> <button type="button" id="vChg" class="ml-1 text-xs underline text-brand-700">বদলান</button></p>
      <div class="text-center my-4"><p class="text-xs text-slate-500">আপনার যাচাই-কোড</p><p class="text-3xl font-bold tracking-widest text-brand-800 select-all">${esc(pf.vcode)}</p></div>
      <ol class="text-sm text-slate-700 space-y-1.5 list-decimal pl-5">
        <li>নিচের সবুজ বোতাম চাপুন — WhatsApp-এ কোডসহ মেসেজ তৈরি থাকবে।</li>
        <li><b>${esc(pf.phone)}</b> নম্বরের WhatsApp থেকেই মেসেজটি পাঠান (অন্য নম্বর থেকে পাঠালে যাচাই হবে না)।</li>
        <li>পাঠানোর পর "পাঠিয়েছি" চাপুন।</li>
        <li>আমরা মিলিয়ে যাচাই করলে সব সুবিধা চালু হবে। ${pf.vsent ? "" : "সাধারণত অল্প সময়েই হয়ে যায়।"}</li>
      </ol>
      <a id="vWa" target="_blank" rel="noopener" href="${esc(waUrl(text))}" class="block text-center mt-4 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold">💬 WhatsApp-এ কোড পাঠান</a>
      ${pf.vsent ? '<p class="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mt-3">✅ আপনার অনুরোধ আমরা পেয়েছি। যাচাই হলেই চালু হবে।</p>' : ""}
      <button type="button" id="vSent" class="w-full mt-3 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">${pf.vsent ? "🔄 অবস্থা দেখুন" : "✔ পাঠিয়েছি"}</button>
      <p id="vErr" class="hidden text-sm text-red-700 mt-2"></p>
    </div>`);
  $("#vChg").addEventListener("click", () => exProfileForm(() => exVerify(then), false));
  $("#vSent").addEventListener("click", async () => {
    const b = $("#vSent"); b.disabled = true;
    try {
      if (!pf.vsent) { const r = await exApi({ action: "verify_sent" }); if (!r.ok) { b.disabled = false; const e = $("#vErr"); e.textContent = r.error || "হয়নি।"; e.classList.remove("hidden"); return; } }
      exVerify(then);
    } catch (x) { b.disabled = false; const e = $("#vErr"); e.textContent = NET_MSG; e.classList.remove("hidden"); }
  });
}

/* ----- আমার পাতা ----- */

/* ----- আজকের প্রশ্ন ----- */
async function dailyLoad() {
  const box = $("#dailyBox"); if (!box) return;
  let d; try { d = await exApi({ action: "daily" }); } catch (x) { return; }
  if (!d || !d.ok || d.none || !d.q) { box.classList.add("hidden"); return; }
  box.classList.remove("hidden");
  const q = d.q, st = { done: !!d.answered, mine: d.mine || null, streak: d.streak || 0, habit: d.habit || null };
  const draw = () => {
    const m = st.mine;
    box.innerHTML = `<div class="bg-white rounded-2xl border-2 border-amber-300 shadow-sm p-5">
      <div class="flex items-center justify-between gap-2 mb-2"><span class="font-bold text-brand-800">🔥 আজকের প্রশ্ন</span>${st.streak ? `<span class="text-xs font-semibold rounded-full bg-amber-100 text-amber-800 px-3 py-1">🔥 টানা ${bnD(st.streak)} দিন${st.habit && st.habit.freezes ? " • ❄️" + bnD(st.habit.freezes) : ""}</span>` : ""}</div>
      ${q.topic ? `<p class="text-xs text-slate-500 mb-1">${esc(q.topic)}</p>` : ""}
      <p class="font-medium leading-relaxed" style="white-space:pre-line">${esc(q.q)}</p>
      ${q.img ? `<img src="${esc(q.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" class="rounded-lg max-h-56 mx-auto my-3" onerror="this.style.display='none'">` : ""}
      <div class="grid gap-2 mt-3">${q.opts.map((o, j) => {
        let cls = "border-slate-300 bg-white";
        if (m) { if (o.k === m.correct) cls = "border-emerald-500 bg-emerald-50"; else if (o.k === m.chosen) cls = "border-red-400 bg-red-50"; }
        return `<button type="button" data-dk="${o.k}" ${m ? "disabled" : ""} class="text-left flex gap-3 items-start rounded-xl border px-3 py-3 ${cls}"><span class="shrink-0 w-7 h-7 rounded-full border border-slate-300 grid place-items-center text-sm font-semibold">${EXAM_LETTERS[j]}</span><span class="pt-0.5">${esc(o.t)}</span></button>`;
      }).join("")}</div>
      ${m ? `<p class="mt-3 text-sm font-semibold ${m.ok ? "text-emerald-700" : "text-red-700"}">${m.ok ? "✅ সঠিক! চমৎকার।" : "❌ এবার হয়নি, কাল আবার চেষ্টা করুন।"}</p>${m.explain ? `<p class="text-sm text-slate-700 mt-1 bg-slate-50 rounded-lg px-3 py-2" style="white-space:pre-line">${esc(m.explain)}</p>` : ""}${st.habit && st.habit.hit ? `<p class="mt-2 text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">🏆 ${bnD(st.habit.hit)} দিনের মাইলফলক! চমৎকার ধারাবাহিকতা।</p>` : ""}${st.habit && st.habit.saved ? '<p class="mt-2 text-xs text-sky-700">❄️ গতকাল বাদ গিয়েছিল — ফ্রিজ ব্যবহার হয়ে আপনার ধারা বেঁচে গেছে।</p>' : ""}<p class="text-xs text-slate-500 mt-2">কাল নতুন প্রশ্ন আসবে।${st.habit && st.habit.next ? ` পরের লক্ষ্য ${bnD(st.habit.next)} দিন (আর ${bnD(st.habit.toNext)})।` : ""} অনুশীলন বা পরীক্ষা দিলেও ধারা চলে — প্রতি ৭ দিনে ১টি ❄️ ফ্রিজ জমে (সর্বোচ্চ ২টি)।</p>` : `<p id="dqMsg" class="text-xs text-slate-500 mt-3">${au.user ? "একটি উত্তর বেছে নিন।" : "উত্তর দিতে সাইন ইন করতে হবে।"}</p>`}</div>`;
    box.querySelectorAll("[data-dk]").forEach(b => b.addEventListener("click", () => pick(+b.dataset.dk)));
  };
  const pick = async k => {
    if (!au.user) { exAuth("in", "", () => { exClose(true); }); return; }
    const msg = $("#dqMsg"); if (msg) msg.textContent = "জমা হচ্ছে…";
    let r; try { r = await exApi({ action: "daily_answer", key: q.key, ch: k }); } catch (x) { if (msg) msg.textContent = NET_MSG; return; }
    if (!r.ok) {
      if (r.code === "verify") { exVerify(() => { exClose(true); }); return; }
      if (msg) msg.textContent = r.error || "জমা হয়নি।"; return;
    }
    st.mine = { chosen: k, ok: r.right, correct: r.correct, explain: r.explain }; st.streak = r.streak || st.streak; st.habit = r.habit || st.habit; st.done = true; draw();
  };
  draw();
}

/* ----- ডাউট বক্স (ভর্তিকৃতদের জন্য) ----- */
async function doubtOpen(msg) {
  exOpen(`${exTop("❓ ডাউট বক্স", "← আমার পাতা")}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  $("#exX").onclick = e => { e.stopPropagation(); exMyPage(); };
  let d; try { d = await exApi({ action: "doubt_mine" }); } catch (x) { d = null; }
  if (!d || !d.ok) { exOpen(`${exTop("❓ ডাউট বক্স", "← আমার পাতা")}<p class="text-center text-slate-600 py-16">${esc((d && d.error) || NET_MSG)}</p>`); $("#exX").onclick = e => { e.stopPropagation(); exMyPage(); }; return; }
  exOpen(`${exTop("❓ ডাউট বক্স", "← আমার পাতা")}
    <form id="dbF" class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 grid gap-3" novalidate>
      <p class="text-sm text-slate-600">পড়ার কোনো বিষয়ে বুঝতে না পারলে এখানে লিখুন। শিক্ষক উত্তর দিলে এই পাতায় দেখতে পাবেন (শুধু আপনি দেখবেন)।</p>
      <input id="dbS" class="${exInput}" maxlength="60" placeholder="বিষয় (যেমন: গণিত, পদার্থ)">
      <textarea id="dbQ" rows="4" maxlength="1000" class="${exInput}" placeholder="আপনার প্রশ্ন লিখুন"></textarea>
      <p id="dbE" class="text-sm text-red-700 hidden"></p>
      <button type="submit" class="${lrBtn}">প্রশ্ন পাঠান</button></form>
    ${msg ? `<p class="text-sm text-emerald-700 text-center mt-3">${esc(msg)}</p>` : ""}
    <h3 class="font-semibold text-brand-800 mt-6 mb-3">আমার প্রশ্নগুলো</h3>
    ${d.list.length ? d.list.map(x => `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3"><div class="flex justify-between gap-2"><p class="text-sm" style="white-space:pre-line">${esc(x.q)}</p>${x.subject ? `<span class="shrink-0 text-xs rounded-full bg-brand-50 text-brand-700 px-2 py-0.5 h-fit">${esc(x.subject)}</span>` : ""}</div>${x.answer ? `<p class="text-sm mt-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2" style="white-space:pre-line">✅ শিক্ষকের উত্তর: ${esc(x.answer)}</p>` : '<p class="text-xs text-amber-700 mt-2">⏳ উত্তরের অপেক্ষায়</p>'}</div>`).join("") : '<p class="text-sm text-slate-500">এখনো কোনো প্রশ্ন করেননি।</p>'}
    <div class="h-10"></div>`);
  $("#exX").onclick = e => { e.stopPropagation(); exMyPage(); };
  $("#dbF").addEventListener("submit", async ev => {
    ev.preventDefault();
    const q = $("#dbQ").value.trim(), er = $("#dbE");
    if (q.length < 5) { er.textContent = "প্রশ্নটি একটু বিস্তারিত লিখুন।"; er.classList.remove("hidden"); return; }
    let r; try { r = await exApi({ action: "doubt_ask", subject: $("#dbS").value.trim(), q }); } catch (x) { r = { error: NET_MSG }; }
    if (!r.ok) { er.textContent = r.error || "পাঠানো যায়নি।"; er.classList.remove("hidden"); return; }
    doubtOpen("প্রশ্ন পাঠানো হয়েছে ✅");
  });
}

/* ----- সম্মাননা কার্ড (ছবি) ----- */
async function honorCard(x) {
  try { await document.fonts.load('700 60px "Tiro Bangla"'); await document.fonts.load('500 40px "Tiro Bangla"'); } catch (e) {}
  const W = 1080, c = document.createElement("canvas"); c.width = c.height = W;
  const g = c.getContext("2d");
  const bg = g.createLinearGradient(0, 0, W, W); bg.addColorStop(0, "#1b2aa6"); bg.addColorStop(1, "#0c1458");
  g.fillStyle = bg; g.fillRect(0, 0, W, W);
  g.strokeStyle = "#f0b000"; g.lineWidth = 8; g.strokeRect(36, 36, W - 72, W - 72);
  g.lineWidth = 2; g.strokeRect(56, 56, W - 112, W - 112);
  g.textAlign = "center"; g.fillStyle = "#f0b000"; g.font = '700 54px "Tiro Bangla", sans-serif';
  g.fillText("সময় সোপান", W / 2, 150);
  g.fillStyle = "#cbd5ff"; g.font = '500 32px "Tiro Bangla", sans-serif'; g.fillText("সম্মাননা", W / 2, 200);
  // ছবি বা আদ্যক্ষর
  const cx = W / 2, cy = 400, R = 130, ph = honor.photos && honor.photos[x.pk];
  const finish = () => {
    g.fillStyle = "#ffffff"; g.font = '700 72px "Tiro Bangla", sans-serif';
    let nm = x.name || ""; while (g.measureText(nm).width > W - 200 && nm.length > 3) nm = nm.slice(0, -1);
    g.fillText(nm, W / 2, 640);
    g.fillStyle = "#f0b000"; g.font = '500 40px "Tiro Bangla", sans-serif'; g.fillText(x.cls || "", W / 2, 700);
    g.fillStyle = "#ffffff"; g.font = '700 110px "Tiro Bangla", sans-serif'; g.fillText(bnD(x.pct) + "%", W / 2, 840);
    g.fillStyle = "#cbd5ff"; g.font = '500 36px "Tiro Bangla", sans-serif';
    const why = String(x.why || ""); const words = why.split(" "); let line = "", y = 910; const lines = [];
    words.forEach(w => { const t = line ? line + " " + w : w; if (g.measureText(t).width > W - 240 && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    lines.slice(0, 2).forEach(l => { g.fillText(l, W / 2, y); y += 48; });
    g.fillStyle = "#f0b000"; g.font = '500 28px "Tiro Bangla", sans-serif'; g.fillText("★ ★ ★  অভিনন্দন!  ★ ★ ★", W / 2, 1010);
    c.toBlob(async blob => {
      if (!blob) return;
      const file = new File([blob], "somoy-sopan-sommanona.png", { type: "image/png" });
      try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "সময় সোপান — সম্মাননা" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "somoy-sopan-sommanona.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }, "image/png");
  };
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.closePath(); g.fillStyle = "#f0b000"; g.fill(); g.restore();
  const initial = () => { g.fillStyle = "#0c1458"; g.font = '700 130px "Tiro Bangla", sans-serif'; let ini = "★"; try { ini = Array.from(new Intl.Segmenter("bn", { granularity: "grapheme" }).segment((x.name || "").trim()))[0].segment; } catch (e) { ini = ((x.name || "").trim()[0]) || "★"; }
    g.fillText(ini, cx, cy + 45); finish(); };
  if (ph && /^data:image\/jpeg;base64,/.test(ph)) {
    const im = new Image(); im.onload = () => { g.save(); g.beginPath(); g.arc(cx, cy, R - 6, 0, Math.PI * 2); g.clip(); const s = Math.max((R * 2) / im.width, (R * 2) / im.height); g.drawImage(im, cx - im.width * s / 2, cy - im.height * s / 2, im.width * s, im.height * s); g.restore(); finish(); };
    im.onerror = initial; im.src = ph;
  } else initial();
}

/* ----- ব্যবহারের সময় (সাইন ইন করা অবস্থায়) ----- */
const useFmt = sec => { sec = Math.round(sec || 0); if (sec < 60) return sec ? "১ মি-এর কম" : "০ মি"; const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return (h ? bnD(h) + " ঘ " : "") + (m ? bnD(m) + " মি" : ""); };
async function useLoad() {
  const box = $("#myUse"); if (!box) return;
  let d; try { d = await exApi({ action: "usage_mine" }); } catch (x) { return; }
  const again = $("#myUse"); if (!again || !d || !d.ok) return;
  const mx = Math.max(1, ...d.days.map(x => x.s));
  again.innerHTML = `<div class="mt-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5"><p class="text-sm text-slate-500">⏱ আমার ব্যবহারের সময়</p>
    <div class="grid grid-cols-2 gap-3 mt-2 text-center"><div class="rounded-xl bg-brand-50 p-3"><p class="font-bold text-brand-800">${useFmt(d.today)}</p><p class="text-xs text-slate-600">আজ</p></div><div class="rounded-xl bg-amber-50 p-3"><p class="font-bold text-amber-800">${useFmt(d.week)}</p><p class="text-xs text-slate-600">গত ৭ দিনে</p></div></div>
    <div class="flex items-end gap-1 h-16 mt-3">${d.days.map(x => `<div class="flex-1 rounded-t bg-brand-600/80" style="height:${Math.max(3, Math.round(x.s / mx * 100))}%" title="${esc(x.d)}"></div>`).join("")}</div>
    <p class="text-[11px] text-slate-400 mt-1">গত ১৪ দিন • শুধু আপনি ও শিক্ষক দেখেন</p></div>`;
}
let usePing = 0;
async function useTick() {
  if (!au.user || document.hidden || Date.now() - usePing < 100000) return;
  usePing = Date.now();
  try { await exApi({ action: "ping" }); } catch (e) {}
}
setInterval(useTick, 120000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(useTick, 3000); });
setTimeout(useTick, 8000);

/* ----- বন্ধুকে ডাকুন (রেফারেল) ও মতামত ----- */
async function refLoad(pf) {
  const box = $("#myRef"); if (!box) return;
  if (!pf.verified) { box.innerHTML = `<div class="mt-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5"><p class="font-semibold text-brand-800">🎁 বন্ধুকে ডাকুন, টোকেন জিতুন</p><p class="text-sm text-slate-600 mt-1">নিজের মোবাইল নম্বর যাচাই করলে আপনার আমন্ত্রণ-লিংক চালু হবে।</p></div>`; return; }
  let d; try { d = await exApi({ action: "ref_info" }); } catch (x) { return; }
  const again = $("#myRef"); if (!again || !d || !d.ok) return;
  const link = new URL("index.html", location.href).href.replace(/[?#].*$/, "") + "?ref=" + d.code;
  const txt = "সময় সোপানে ফ্রি অনলাইন মডেল টেস্ট ও অনুশীলন দিতে পারো! আমার লিংক দিয়ে যোগ দাও: " + link;
  again.innerHTML = `<div class="mt-4 bg-white rounded-2xl border border-amber-200 shadow-sm p-5"><p class="font-semibold text-brand-800">🎁 বন্ধুকে ডাকুন, টোকেন জিতুন</p>
    <p class="text-sm text-slate-600 mt-1">আপনার লিংক দিয়ে কেউ যোগ দিয়ে মোবাইল নম্বর যাচাই করলে <b>আপনি +${bnD(d.bonus)} টোকেন</b>, বন্ধুও <b>+${bnD(d.friend)} টোকেন</b> পাবে (সর্বোচ্চ ${bnD(d.cap)}জন বন্ধুর জন্য)।</p>
    <p class="text-xs text-slate-500 mt-2">আপনার কোড: <b class="text-brand-800">${esc(d.code)}</b> • এ পর্যন্ত যোগ দিয়েছে: <b>${bnD(d.count)}</b> জন</p>
    <div class="grid grid-cols-2 gap-2 mt-3"><a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}" class="text-center py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm">WhatsApp-এ পাঠান</a><button type="button" id="refCp" class="py-2.5 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold text-sm">🔗 লিংক কপি</button></div></div>
    <button type="button" id="myFb" class="w-full mt-3 py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">💬 সময় সোপান সম্পর্কে মতামত দিন</button>`;
  $("#refCp").onclick = async e => { try { await navigator.clipboard.writeText(link); e.target.textContent = "✅ কপি হয়েছে"; } catch (x) { prompt("লিংকটি কপি করুন:", link); } };
  $("#myFb").onclick = () => fbForm();
}
function fbForm(msg) {
  let star = 5;
  const back = () => { const x = $("#exX"); if (x) x.onclick = e => { e.stopPropagation(); exMyPage(); }; };
  const draw = () => {
    exOpen(`${exTop("💬 আপনার মতামত", "← আমার পাতা")}
      <form id="fbF" class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 grid gap-3" novalidate>
        <p class="text-sm text-slate-600">সময় সোপান কেমন লাগছে? আপনার সৎ মতামত অন্যদের সাহায্য করবে। শিক্ষক অনুমোদন করলে সাইটে <b>শুধু আপনার প্রথম নাম ও শ্রেণিসহ</b> দেখানো হতে পারে।</p>
        <div class="flex gap-1 text-3xl justify-center" role="radiogroup" aria-label="তারা">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-st="${n}" aria-label="${bnD(n)} তারা" class="${n <= star ? "text-amber-500" : "text-slate-300"}">★</button>`).join("")}</div>
        <textarea id="fbT" rows="4" maxlength="400" class="${exInput}" placeholder="আপনার অভিজ্ঞতা লিখুন (১৫–৪০০ অক্ষর)"></textarea>
        <p id="fbE" class="text-sm text-red-700 hidden"></p>
        <button type="submit" class="${lrBtn}">মতামত পাঠান</button></form>${msg ? `<p class="text-sm text-emerald-700 text-center mt-3">${esc(msg)}</p>` : ""}`);
    back();
    document.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { const t = $("#fbT").value; star = +b.dataset.st; draw(); $("#fbT").value = t; });
    $("#fbF").addEventListener("submit", async ev => {
      ev.preventDefault(); const er = $("#fbE"), t = $("#fbT").value.trim();
      if (t.length < 15) { er.textContent = "মতামতটি একটু বিস্তারিত লিখুন।"; er.classList.remove("hidden"); return; }
      let r; try { r = await exApi({ action: "fb_send", text: t, star }); } catch (x) { r = { error: NET_MSG }; }
      if (!r.ok) { er.textContent = r.error || "পাঠানো যায়নি।"; er.classList.remove("hidden"); return; }
      exOpen(`${exTop("💬 আপনার মতামত", "← আমার পাতা")}<div class="text-center py-16"><div class="text-5xl mb-3">🙏</div><p class="font-semibold text-brand-800">ধন্যবাদ!</p><p class="text-sm text-slate-600 mt-1">শিক্ষক দেখে অনুমোদন করলে সাইটে দেখানো হবে।</p></div>`); back();
    });
  };
  draw();
}

/* ----- সনদ (সোপান ধাপ অর্জন) ----- */
async function certCard(r, name, roll) {
  try { await document.fonts.load('700 60px "Tiro Bangla"'); await document.fonts.load('500 40px "Tiro Bangla"'); } catch (e) {}
  const W = 1600, H = 1130, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  const F = (w, px) => `${w} ${px}px "Tiro Bangla", sans-serif`, col = STEP_COL[r.step - 1];
  g.fillStyle = "#fffdf5"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#1b2aa6"; g.lineWidth = 14; g.strokeRect(40, 40, W - 80, H - 80);
  g.strokeStyle = "#f0b000"; g.lineWidth = 4; g.strokeRect(68, 68, W - 136, H - 136);
  g.textAlign = "center"; g.fillStyle = "#1b2aa6"; g.font = F(700, 64); g.fillText("সময় সোপান", W / 2, 190);
  g.fillStyle = "#64748b"; g.font = F(500, 30); g.fillText("স্বপ্ন থেকে সাফল্যে, পাশে আছে সময় সোপান", W / 2, 240);
  g.fillStyle = "#b45309"; g.font = F(700, 84); g.fillText("অর্জনের সনদ", W / 2, 370);
  g.fillStyle = "#334155"; g.font = F(500, 38); g.fillText("এই মর্মে প্রত্যয়ন করা যাচ্ছে যে", W / 2, 460);
  g.fillStyle = "#0f172a"; g.font = F(700, 90); let nm = name || ""; while (g.measureText(nm).width > W - 300 && nm.length > 3) nm = nm.slice(0, -1); g.fillText(nm, W / 2, 575);
  g.fillStyle = "#64748b"; g.font = F(500, 32); if (roll) g.fillText("রোল/আইডি: " + roll, W / 2, 630);
  g.fillStyle = "#334155"; g.font = F(500, 40); g.fillText(bnD(r.label) + " মাসের মূল্যায়নে", W / 2, 715);
  g.beginPath(); g.arc(W / 2, 830, 70, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.fillStyle = "#fff"; g.font = F(700, 28); g.fillText("ধাপ", W / 2, 818); g.font = F(700, 64); g.fillText(bnD(r.step), W / 2, 880);
  g.fillStyle = col; g.font = F(700, 64); g.fillText("“" + r.name + "” ধাপ অর্জন করেছে", W / 2, 960);
  g.fillStyle = "#64748b"; g.font = F(500, 28); g.fillText("পরিশ্রম, নিয়মিততা ও উন্নতির স্বীকৃতিস্বরূপ — অভিনন্দন!", W / 2, 1010);
  g.textAlign = "right"; g.fillStyle = "#334155"; g.font = F(500, 28); g.fillText("সময় সোপান কর্তৃপক্ষ", W - 140, 1040);
  c.toBlob(async blob => {
    if (!blob) return;
    const file = new File([blob], "somoy-sopan-sonod.png", { type: "image/png" });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "সময় সোপান — সনদ" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }, "image/png");
}

async function exMyPage(pre) {
  if (!au.user) return exAuth("in");
  exOpen(`${exTop("আমার পাতা")}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  let d = pre;
  try { if (!d || !d.ok) d = await exApi({ action: "me" }); } catch (x) { d = null; }
  if (!d || !d.ok) { exOpen(`${exTop("আমার পাতা")}<p class="text-center text-slate-600 py-16">${esc((d && d.error) || NET_MSG)}</p>`); return; }
  au.profile = d.profile; tkSet(d.tokens); authBtnUpdate(); clsFromProfile();
  const pf = d.profile;
  const stCls = s => s === "অনুমোদিত" ? "bg-emerald-100 text-emerald-800" : s === "বাতিল" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800";
  exOpen(`${exTop("আমার পাতা")}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">${avatarHtml(pf.photo, pf.name, 56)}<div class="min-w-0"><p class="font-bold text-lg text-brand-800 truncate">${esc(pf.name || "—")}</p>
          <p class="text-sm text-slate-500 truncate">${esc(pf.email)}</p>
          <p class="text-sm text-slate-600 mt-1">📱 ${esc(pf.phone || "—")} ${pf.verified ? '<span class="text-emerald-700 text-xs font-semibold">✅ যাচাইকৃত</span>' : '<span class="text-amber-700 text-xs font-semibold">⚠ যাচাই হয়নি</span>'} &nbsp;•&nbsp; 🎓 ${esc(pf.cls || "—")}</p></div></div>
        <button type="button" id="myEdit" class="shrink-0 px-3 py-1.5 rounded-lg border border-slate-300 text-sm">✏ বদলান</button>
      </div>
      ${pf.enrolled ? `<p class="mt-3 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">✅ আপনি ${pf.prog === "NUAC" ? "NUAC (National University Admission Coaching)-এর" : "সময় সোপানের"} ভর্তিকৃত শিক্ষার্থী — সব পেইড পরীক্ষা ও রিসোর্স আপনার জন্য ফ্রি।${pf.roll ? " <b>রোল/আইডি: " + esc(pf.roll) + "</b>" : ""}${pf.batch ? " • ব্যাচ: " + esc(pf.batch) : ""}</p>`
        : `<p class="mt-3 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">আপনি কোচিংয়ে ভর্তি থাকলে আমাদের জানান (<a class="text-brand-700 underline" href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>) — আপনার অ্যাকাউন্টে সব পেইড পরীক্ষা ফ্রি করে দেওয়া হবে।</p>`}
    </div>
    <div class="mt-4 bg-white rounded-2xl border border-amber-200 shadow-sm p-5">
      <div class="flex items-center justify-between gap-3">
        <div><p class="text-sm text-slate-500">🪙 আমার টোকেন</p><p class="text-3xl font-bold text-brand-800">${bnD(d.tokens || 0)}</p><p class="text-xs text-slate-500">১ টোকেন = ৳${bnD((d.tk && d.tk.price) || 5)}</p></div>
        <button type="button" id="myBuy" class="px-4 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-semibold">টোকেন কিনুন</button>
      </div>
      ${pf.enrolled ? '<p class="text-xs text-emerald-800 mt-3">ভর্তিকৃত হিসেবে আপনার পেইড পরীক্ষা ও রিসোর্স ফ্রি।</p>' : ""}
      ${(d.tkLog || []).length ? `<details class="mt-3"><summary class="text-sm text-brand-700 cursor-pointer">টোকেনের হিসাব দেখুন</summary><div class="mt-2">${d.tkLog.map(t => `<div class="flex items-start justify-between gap-3 py-2 border-t border-slate-100 text-sm"><div class="min-w-0"><p class="font-medium">${esc(t.type)}</p><p class="text-xs text-slate-500 break-words">${esc(t.desc)}${t.at ? " • " + esc(fmtDT(t.at)) : ""}</p></div><b class="shrink-0 ${t.qty < 0 ? "text-red-700" : "text-emerald-700"}">${t.qty > 0 ? "+" : ""}${bnD(t.qty)}</b></div>`).join("")}</div></details>` : ""}
    </div>
    ${pf.verified ? "" : `<div class="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4"><p class="font-semibold text-amber-900">📱 মোবাইল নম্বর যাচাই বাকি</p><p class="text-sm text-amber-900 mt-1">যাচাই না হলে পরীক্ষা দেওয়া, টোকেন কেনা, রিসোর্স খোলা ও উপহার টোকেন পাওয়া যাবে না। নম্বর যাচাই করুন — এটি সম্পূর্ণ বিনামূল্যে।</p><button type="button" id="myVer" class="w-full mt-3 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-semibold">📱 এখনই যাচাই করুন</button></div>`}
    <div id="myRt"></div>
    <div id="myUse"></div>
    <div id="myRef"></div>
    ${pf.enrolled ? '<div id="myPriv"><p class="text-center text-slate-500 text-sm py-8">আপনার ফি, উপস্থিতি ও ফল লোড হচ্ছে…</p></div>' : ""}
    ${pf.enrolled ? `<button type="button" id="myDbt" class="w-full mt-4 py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">❓ ডাউট বক্স — শিক্ষককে প্রশ্ন করুন</button>` : ""}
    <div class="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
      <button type="button" data-lt="practice" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">🎯<br>অনুশীলন</button>
      <button type="button" data-lt="bank" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">🔁<br>ভুল থেকে শেখা</button>
      <button type="button" data-lt="stats" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">📊<br>আমার বিশ্লেষণ</button>
    </div>
    <h3 class="font-semibold text-brand-800 mt-6 mb-3">📋 আমার অনলাইন পরীক্ষার ফল</h3>
    ${d.history.length ? d.history.map((h, i) => `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3">
        <div class="flex items-start justify-between gap-3"><p class="font-semibold leading-snug">${esc(h.title)}</p><p class="shrink-0 font-bold text-brand-800">${bnD(h.score)}<span class="text-slate-400 text-sm">/${bnD(h.total)}</span></p></div>
        <p class="text-xs text-slate-500 mt-1">🏆 অবস্থান ${bnD(h.rank)}/${bnD(h.of)} &nbsp;•&nbsp; ⏱ ${fmtMS(h.secs)}${h.at ? " &nbsp;•&nbsp; " + esc(fmtDT(h.at)) : ""}</p>
        <div class="grid grid-cols-2 gap-2 mt-3"><button type="button" data-hb="${i}" class="py-2 rounded-lg border-2 border-brand-700 text-brand-700 text-sm font-semibold">র‍্যাংকিং</button><button type="button" data-hr="${i}" class="py-2 rounded-lg border-2 border-gold-500 text-amber-700 text-sm font-semibold">সঠিক উত্তর</button></div>${waBtn(pf.gphone, `${pf.name || "আমি"}-এর ফল — ${h.title}: ${bnD(h.score)}/${bnD(h.total)} নম্বর, অবস্থান ${bnD(h.rank)}/${bnD(h.of)}। (সময় সোপান)`)}</div>`).join("")
      : '<p class="text-sm text-slate-500 bg-white border border-slate-100 rounded-xl p-4">এখনো কোনো পরীক্ষা দেননি। সাইন ইন করা অবস্থায় পরীক্ষা দিলে ফল এখানে জমা থাকবে।</p>'}
    ${d.payments.length ? `<h3 class="font-semibold text-brand-800 mt-6 mb-3">💳 টোকেন কেনার আবেদন</h3>${d.payments.map(p => `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3 flex items-center justify-between gap-3">
        <div class="min-w-0"><p class="font-medium truncate">${esc(p.title)}</p><p class="text-xs text-slate-500">৳${bnD(p.amount)} • ${esc(p.method)}</p></div>
        <span class="shrink-0 text-xs rounded-full px-3 py-1 font-medium ${stCls(p.status)}">${esc(p.status)}</span></div>`).join("")}` : ""}
    ${au.user && (au.user.providerData || []).some(x => x.providerId === "password") ? `<details class="mt-6 bg-white rounded-2xl border border-slate-200 p-4"><summary class="cursor-pointer text-sm font-semibold text-slate-700">🔑 পাসওয়ার্ড বদলান</summary>
      <div class="grid gap-3 mt-3"><input id="pwOld" type="password" autocomplete="current-password" placeholder="বর্তমান পাসওয়ার্ড" class="${exInput}"><input id="pwNew" type="password" autocomplete="new-password" placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" class="${exInput}"><p id="pwMsg" class="text-sm hidden"></p><button type="button" id="pwGo" class="py-3 rounded-xl bg-brand-700 text-white font-semibold">পাসওয়ার্ড বদলান</button></div></details>` : ""}
    <button type="button" id="myOut" class="w-full mt-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold">সাইন আউট</button>
    <div class="h-10"></div>`);
  $("#myEdit").addEventListener("click", () => exProfileForm(null, false));
  const pwGo = $("#pwGo");
  if (pwGo) pwGo.addEventListener("click", async () => {
    const m = $("#pwMsg"), say = (t, ok) => { m.textContent = t; m.className = "text-sm " + (ok ? "text-emerald-700" : "text-red-700"); };
    const o = $("#pwOld").value, n = $("#pwNew").value;
    if (!o) return say("বর্তমান পাসওয়ার্ড দিন।");
    if (n.length < 6) return say("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
    pwGo.disabled = true;
    try {
      await au.user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(au.user.email, o));
      await au.user.updatePassword(n);
      $("#pwOld").value = ""; $("#pwNew").value = ""; say("✅ পাসওয়ার্ড বদলানো হয়েছে।", true);
    } catch (e) { say(e && /wrong-password|invalid-credential|invalid-login/.test(e.code || "") ? "বর্তমান পাসওয়ার্ড ঠিক নয়।" : authMsg(e)); }
    pwGo.disabled = false;
  });
  document.querySelectorAll("[data-lt]").forEach(b => b.addEventListener("click", () => exGoTab(b.dataset.lt)));
  $("#myBuy").addEventListener("click", () => exPay(null));
  const md = $("#myDbt"); if (md) md.addEventListener("click", () => doubtOpen());
  const mv = $("#myVer"); if (mv) mv.addEventListener("click", () => exVerify(null));
  $("#myOut").addEventListener("click", async () => { try { await au.fb.signOut(); } catch (x) {} exClose(true); });
  document.querySelectorAll("[data-hb]").forEach(b => b.addEventListener("click", () => { const h = d.history[+b.dataset.hb]; exBoard({ id: h.exam, title: h.title }); }));
  document.querySelectorAll("[data-hr]").forEach(b => b.addEventListener("click", () => { const h = d.history[+b.dataset.hr]; exReview({ id: h.exam, title: h.title }); }));
  rtMine(pf);
  useLoad();
  refLoad(pf);
  if (pf.enrolled) privLoad(pf);
}

/* ----- ক্লাস রুটিন (সবার জন্য খোলা) ----- */
const rt = { items: [], pick: "", touched: false };
const bkeyOf = s => String(s || "").replace(/[০-৯]/g, c => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\s/g, "").toLowerCase();
// ---- অনলাইন কোর্স ----
function crLoad() {
  return exApi({ action: "courses" }).then(d => {
    if (!d.ok) throw new Error("bad");
    window.CR_ALL = d.items || []; crRender();
  }).catch(() => {});
}
function crRender() {
  if (!window.CR_ALL) return;
  { const items = CR_ALL.filter(clsMatch); window.CR_ITEMS = items;
    $("#courses").classList.toggle("hidden", !CR_ALL.length);
    document.querySelectorAll(".crNav").forEach(a => a.classList.toggle("hidden", !CR_ALL.length));
    const col = { "চালু": "bg-emerald-100 text-emerald-800", "শীঘ্রই": "bg-amber-100 text-amber-800", "ভর্তি বন্ধ": "bg-slate-200 text-slate-600" };
    $("#crGrid").innerHTML = items.map(c => {
      const msg = `আসসালামু আলাইকুম, আমি "${c.title}" অনলাইন কোর্স সম্পর্কে জানতে চাই।`;
      const act = c.status === "ভর্তি বন্ধ" ? '<span class="block text-center py-2.5 rounded-xl bg-slate-100 text-slate-500 text-sm font-semibold">এখন ভর্তি বন্ধ</span>'
        : `<a class="block text-center py-2.5 rounded-xl bg-brand-700 text-white font-semibold hover:bg-brand-800" target="_blank" rel="noopener" href="${esc(waUrl(msg))}">${c.status === "চালু" ? "ভর্তি / বিস্তারিত — WhatsApp" : "আগ্রহ জানান — WhatsApp"}</a>`;
      return `<article class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col">
        <div class="flex items-start justify-between gap-2"><h3 class="font-bold text-lg text-brand-800 leading-snug">${esc(c.title)}</h3><span class="shrink-0 text-xs px-2.5 py-1 rounded-full font-semibold ${col[c.status] || col["শীঘ্রই"]}">${esc(c.status)}</span></div>
        <p class="text-sm text-slate-500 mt-1">🎓 ${esc(c.cls)}${c.mode ? " • " + esc(c.mode) : ""}</p>
        ${c.desc ? `<p class="text-sm text-slate-700 mt-3 leading-relaxed">${esc(c.desc)}</p>` : ""}
        <p class="text-sm mt-3">${c.start ? `📅 শুরু: <b>${esc(bnD(c.start))}</b><br>` : ""}${c.fee ? `💰 মাসিক ফি: <b>৳${bnD(c.fee)}</b>` : "💰 ফি: যোগাযোগ করুন"}</p>
        <div class="mt-auto pt-4">${act}</div></article>`;
    }).join("") || (cf.n ? `<p class="md:col-span-2 lg:col-span-3 text-center text-slate-600">${esc(clsOf(cf.n))} জন্য এখন কোনো অনলাইন কোর্স নেই। <button type="button" data-cp="0" class="underline text-brand-700 font-medium">সব শ্রেণির কোর্স দেখুন</button></p>` : "");
  }
}
$("#crAsk").addEventListener("click", e => { e.preventDefault(); window.open(waUrl("আসসালামু আলাইকুম, আমি একটি অনলাইন কোর্স সম্পর্কে জানতে চাই।"), "_blank", "noopener"); });
function rtLoad() {
  return exApi({ action: "routine" }).then(d => { if (!d.ok) throw new Error("bad"); rt.items = d.items || []; rt.notes = d.notes || []; rt.today = d.today || ""; rtRender(); }).catch(() => {});
}
const placeHtml = t => /^https:\/\//i.test(t) ? `<a class="text-brand-700 underline break-all" href="${esc(t)}" target="_blank" rel="noopener">ক্লাসের লিংক</a>` : esc(t);
function rtRender() {
  const sec = $("#routine"), show = rt.items.length > 0;
  sec.classList.toggle("hidden", !show);
  document.querySelectorAll(".rtNav").forEach(a => a.classList.toggle("hidden", !show));
  if (!show) return;
  const rtAll = rt.items, rtF = rtAll.filter(clsMatch);
  const batches = Array.from(new Set(rtF.map(i => i.batch).filter(Boolean)));
  if (!rt.touched && !rt.pick && au.profile && au.profile.batch) {
    const mine = batches.find(b => bkeyOf(b) === bkeyOf(au.profile.batch)); if (mine) rt.pick = mine;
  }
  if (rt.pick && !batches.includes(rt.pick)) rt.pick = "";
  const sel = $("#rtBatch");
  sel.innerHTML = '<option value="">সব ব্যাচ / শ্রেণি</option>' + batches.map(b => `<option ${b === rt.pick ? "selected" : ""}>${esc(b)}</option>`).join("");
  sel.onchange = () => { rt.pick = sel.value; rt.touched = true; rtRender(); };
  const list = rtF.filter(i => !rt.pick || i.batch === rt.pick || !i.batch);
  const box = $("#rtGrid"); box.className = "max-w-3xl mx-auto";
  if (!list.length) { box.innerHTML = cf.n ? `<p class="text-center text-slate-600">${esc(clsOf(cf.n))} জন্য রুটিন এখনো যোগ হয়নি। <button type="button" data-cp="0" class="underline text-brand-700 font-medium">সব শ্রেণির রুটিন দেখুন</button></p>` : ""; return; }
  rtBox(box, list, { id: "main", batch: rt.pick });
}

// ---- দিনের ট্যাবসহ রুটিন (শনি → শুক্র); দিনের নামে চাপলে সেই দিনের ক্লাস ----
const RT_ORDER = [6, 0, 1, 2, 3, 4, 5];
const RT_SHORT = { 6: "শনি", 0: "রবি", 1: "সোম", 2: "মঙ্গল", 3: "বুধ", 4: "বৃহঃ", 5: "শুক্র" };
const RT_FULL = { 6: "শনিবার", 0: "রবিবার", 1: "সোমবার", 2: "মঙ্গলবার", 3: "বুধবার", 4: "বৃহস্পতিবার", 5: "শুক্রবার" };
const RT_NK = { "বাতিল": "bg-rose-100 text-rose-800 border-rose-400", "সময় বদল": "bg-amber-100 text-amber-800 border-amber-400", "অতিরিক্ত ক্লাস": "bg-sky-100 text-sky-800 border-sky-400", "অন্যান্য": "bg-slate-100 text-slate-700 border-slate-400" };
rt.state = {};
const rtTodayDow = () => ({ Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 })[new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Asia/Dhaka" }).format(new Date())];
const rtDow = iso => new Date(iso + "T00:00:00Z").getUTCDay();
const rtTodayIso = () => rt.today || new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
function rtNoteOk(n, batch, bcls) {
  if (!n.batch) return true;
  if (batch) return bkeyOf(batch) === n.bkey || (n.classes || []).some(c => bcls.includes(c));
  return clsMatch(n);
}
function rtNoteHtml(n) {
  return `<div class="rounded-xl border-l-4 px-3 py-2 text-sm ${RT_NK[n.kind] || RT_NK["অন্যান্য"]}"><p class="font-semibold">${esc(n.kind)} • ${esc(RT_FULL[rtDow(n.date)])}, ${bnD(fmtDay(n.date))}${n.batch ? " • " + esc(n.batch) : ""}</p><p class="mt-0.5 text-slate-800">${esc(n.msg)}</p></div>`;
}
function rtCard(i, showBatch) {
  const free = i.kind === "free";
  return `<article class="rounded-2xl p-4 ${free ? "bg-emerald-50 border-2 border-dashed border-emerald-400" : "bg-white border border-slate-200 border-l-4 border-l-brand-700 shadow-sm"}">
    <div class="flex items-start justify-between gap-2"><p class="font-bold text-lg ${free ? "text-emerald-800" : "text-brand-800"}">${esc(i.subject || "—")}</p>${free ? '<span class="shrink-0 text-xs px-2 py-1 rounded-full bg-emerald-600 text-white font-semibold">🎁 ফ্রি ক্লাস</span>' : ""}</div>
    <p class="text-sm font-semibold text-slate-700 mt-1">🕒 ${esc(i.time || "সময় জানানো হবে")}</p>
    ${i.teacher ? `<p class="text-sm text-slate-600 mt-0.5">👤 ${esc(i.teacher)}</p>` : ""}
    ${i.place ? `<p class="text-sm text-slate-600 mt-0.5">📍 ${placeHtml(i.place)}</p>` : ""}
    ${showBatch && i.batch ? `<p class="text-xs text-slate-400 mt-1">${esc(i.batch)}</p>` : ""}</article>`;
}
function rtBox(el, items, o) {
  const st = rt.state[o.id] = rt.state[o.id] || { day: rtTodayDow() };
  const today = rtTodayDow(), tIso = rtTodayIso();
  const bcls = Array.from(new Set(items.flatMap(i => i.classes || [])));
  const notes = (rt.notes || []).filter(n => rtNoteOk(n, o.batch, bcls));
  const byDay = d => items.filter(i => (i.days || []).includes(d)).sort((a, b) => rtTimeKey(a.time) - rtTimeKey(b.time));
  const loose = items.filter(i => !(i.days || []).length);
  const anyFree = items.some(i => i.kind === "free");
  const tabs = RT_ORDER.map(d => {
    const c = byDay(d), on = st.day === d, hasNote = notes.some(n => rtDow(n.date) === d);
    return `<button type="button" data-rtd="${d}" aria-pressed="${on}" class="relative rounded-xl px-1 py-2 text-xs sm:text-sm font-semibold border ${on ? "bg-brand-700 text-white border-brand-700 shadow" : "bg-white text-slate-700 border-slate-200"} ${d === today && !on ? "ring-2 ring-gold-400" : ""}">
      ${RT_SHORT[d]}${d === today ? '<span class="block text-[9px] font-medium leading-none mt-0.5">আজ</span>' : '<span class="block text-[9px] leading-none mt-0.5">&nbsp;</span>'}
      <span class="flex justify-center gap-0.5 mt-1 h-1.5">${c.some(x => x.kind !== "free") ? `<i class="w-1.5 h-1.5 rounded-full ${on ? "bg-white" : "bg-brand-700"}"></i>` : ""}${c.some(x => x.kind === "free") ? '<i class="w-1.5 h-1.5 rounded-full bg-emerald-500"></i>' : ""}</span>
      ${hasNote ? '<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] leading-4">!</span>' : ""}</button>`;
  }).join("");
  const soon = notes.filter(n => n.date === tIso || n.date === new Date(Date.parse(tIso + "T00:00:00Z") + 864e5).toISOString().slice(0, 10));
  const dayNotes = notes.filter(n => rtDow(n.date) === st.day);
  const cards = byDay(st.day);
  el.innerHTML = `${o.title ? `<p class="font-bold text-brand-800 mb-2 text-lg">📅 ${esc(o.title)}</p>` : ""}
    ${soon.length ? `<div class="mb-4 space-y-2"><p class="font-semibold text-sm text-rose-700">📢 ক্লাসের পরিবর্তন (আজ / আগামীকাল)</p>${soon.map(rtNoteHtml).join("")}</div>` : ""}
    <div class="grid grid-cols-7 gap-1 sm:gap-2" role="group" aria-label="বার বেছে নিন">${tabs}</div>
    ${anyFree ? '<p class="text-xs text-slate-500 mt-2 flex flex-wrap gap-x-4"><span><i class="inline-block w-2.5 h-2.5 rounded-sm bg-brand-700 align-middle"></i> মূল ক্লাস</span><span><i class="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-500 align-middle"></i> ফ্রি ক্লাস</span></p>' : ""}
    <h3 class="font-bold text-brand-800 text-xl mt-5 mb-3">${RT_FULL[st.day]}${st.day === today ? ' <span class="text-xs align-middle px-2 py-0.5 rounded-full bg-gold-400 text-brand-900 font-semibold">আজ</span>' : ""}</h3>
    ${dayNotes.length ? `<div class="mb-3 space-y-2">${dayNotes.map(rtNoteHtml).join("")}</div>` : ""}
    <div class="space-y-3">${cards.map(i => rtCard(i, !o.batch)).join("") || '<p class="text-center text-slate-500 bg-white border border-dashed border-slate-300 rounded-2xl py-8">এই দিনে কোনো ক্লাস নেই।</p>'}</div>
    ${loose.length ? `<div class="mt-5"><p class="font-semibold text-slate-700 text-sm mb-2">দিন জানানো হবে</p><div class="space-y-3">${loose.map(i => rtCard(i, !o.batch)).join("")}</div></div>` : ""}
    <p class="text-xs text-slate-500 mt-4">${o.note || "ক্লাস শুরুর ১০ মিনিট আগে উপস্থিত হবেন।"} বারের নামে চেপে সেই দিনের রুটিন দেখুন।</p>`;
  el.onclick = e => { const b = e.target.closest("[data-rtd]"); if (b && el.contains(b)) { st.day = +b.dataset.rtd; rtBox(el, items, o); } };
}
const RT_DAYS = [["শনি", "শনিবার"], ["রবি", "রবিবার"], ["সোম", "সোমবার"], ["মঙ্গল", "মঙ্গলবার"], ["বুধ", "বুধবার"], ["বৃহ", "বৃহস্পতিবার"], ["শুক্র", "শুক্রবার"]];
const rtEn = t => String(t || "").replace(/[০-৯]/g, c => "০১২৩৪৫৬৭৮৯".indexOf(c));
function rtTimeKey(t) {
  const m = rtEn(t).match(/(\d{1,2})(?:\s*[:.]\s*(\d{2}))?\s*(am|pm|এএম|পিএম)?/i);
  if (!m) return 99999;
  let h = +m[1]; const mi = +(m[2] || 0), ap = (m[3] || "").toLowerCase();
  if (/pm|পিএম/.test(ap)) { if (h < 12) h += 12; } else if (/am|এএম/.test(ap)) { if (h === 12) h = 0; } else if (h < 7) h += 12;
  return h * 60 + mi;
}
// "আমার পাতা"-য় নিজের ক্লাস/ব্যাচের রুটিন
async function rtMine(pf) {
  const box = $("#myRt"); if (!box) return;
  if (!rt.items.length) { try { const d = await exApi({ action: "routine" }); if (d.ok) { rt.items = d.items || []; rt.notes = d.notes || []; rt.today = d.today || ""; } } catch (x) {} }
  if (!$("#myRt")) return;
  const n = (typeof clsNum === "function" ? clsNum(pf.cls) : 0);
  let mine = [], label = "";
  if (pf.enrolled && pf.batch) { mine = rt.items.filter(i => !i.batch || bkeyOf(i.batch) === bkeyOf(pf.batch)); label = pf.batch; }
  if (!mine.length && n) { mine = rt.items.filter(i => !i.batch || (i.classes && i.classes.length ? i.classes.includes(n) : true)); label = pf.cls; }
  if (!mine.length) {
    box.innerHTML = `<h3 class="font-semibold text-brand-800 mt-6 mb-3">📅 আমার ক্লাস রুটিন</h3><p class="text-sm text-slate-500 bg-white border border-slate-100 rounded-xl p-4">${n || pf.batch ? "আপনার ক্লাসের রুটিন এখনো দেওয়া হয়নি।" : "প্রোফাইলে (✏ বদলান) নিজের শ্রেণি দিলে এখানে আপনার ক্লাসের রুটিন দেখা যাবে।"}</p>`;
    return;
  }
  box.innerHTML = `<h3 class="font-semibold text-brand-800 mt-6 mb-3">📅 আমার ক্লাস রুটিন</h3><div id="myRtBox"></div>`; rtBox($("#myRtBox"), mine, { id: "mine", batch: pf.enrolled && pf.batch ? pf.batch : "", note: "" });
}

/* ----- ভর্তিকৃত শিক্ষার্থীর ব্যক্তিগত তথ্য: ফি, উপস্থিতি, অফলাইন ফল ----- */
// অভিভাবকের নম্বরে WhatsApp বার্তা (বার্তাটি শিক্ষার্থী নিজেই পাঠায়)
function waBtn(gphone, text) {
  if (!gphone) return "";
  return `<a class="mt-3 flex items-center justify-center gap-2 py-2 rounded-lg bg-[#25D366] text-white text-sm font-semibold" href="https://wa.me/88${esc(gphone)}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">অভিভাবককে WhatsApp-এ পাঠান</a>`;
}
const fmtDay = iso => bnD(iso.slice(8, 10)) + "/" + bnD(iso.slice(5, 7));
const STEP_COL = ["#6c7a96", "#2b9fd8", "#0f9d76", "#e8590c", "#d99a12"];
const STEP_NEED = [10, 20, 30, 40];
function stepsHtml(steps) {
  const rules = `<details class="mt-3 text-xs text-slate-500"><summary class="cursor-pointer text-brand-700">ধাপ কীভাবে ঠিক হয়?</summary><p class="mt-2 leading-relaxed">প্রতি মাসের শেষে আপনার ওই মাসের নম্বর (%) শুরুর নম্বরের সঙ্গে মিলিয়ে দেখা হয়। উন্নতি ১০% হলে ধাপ ২ (গতি), ২০%-এ ধাপ ৩ (দৃঢ়তা), ৩০%-এ ধাপ ৪ (দক্ষ), ৪০% বা বেশি হলে ধাপ ৫ (শিখর)। ওই মাসে উপস্থিতি ৮০%-এর বেশি হলে উন্নতির সঙ্গে বাড়তি ৫% যোগ হয়। শুরুটা সবার ধাপ ১।</p></details>`;
  const head = '<h3 class="font-semibold text-brand-800 mt-6 mb-3">🪜 আমার সোপান ধাপ</h3>';
  if (!steps.length) return head + `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3"><p class="text-sm text-slate-600">এখনো আপনার ধাপ ঠিক করা হয়নি। প্রতি মাসের শেষে এখানে আপনার ধাপ দেখা যাবে — নিজের আগের ফলের সঙ্গে তুলনা করে প্রতি মাসে এক ধাপ ওপরে উঠুন!</p>${rules}</div>`;
  const c = steps[0], col = STEP_COL[c.step - 1];
  const nxt = c.step < 5 ? Math.max(0, Math.round((STEP_NEED[c.step - 1] - c.imp) * 10) / 10) : 0;
  return head + `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3">
    <div class="flex items-center gap-4"><div class="shrink-0 w-20 h-20 rounded-full grid place-items-center text-white font-bold text-center leading-none shadow-lg" style="background:${col};box-shadow:0 0 0 4px #fff,0 0 0 7px ${col}"><div><div class="text-[11px] opacity-90">ধাপ</div><div class="text-3xl">${bnD(c.step)}</div></div></div>
      <div class="min-w-0"><p class="text-xl font-bold" style="color:${col}">${esc(c.name)}</p><p class="text-xs text-slate-500">${esc(bnD(c.label))}-এর হিসাবে</p>
      <p class="text-sm mt-1">${c.step < 5 ? `পরের ধাপে উঠতে আরও <b>${bnD(nxt)}%</b> উন্নতি দরকার` : "🎉 আপনি সর্বোচ্চ ধাপে — অভিনন্দন!"}</p></div></div>
    <div class="flex gap-1 mt-4">${[1, 2, 3, 4, 5].map(i => `<div class="flex-1 h-2 rounded-full" style="background:${i <= c.step ? STEP_COL[i - 1] : "#e2e8f0"}"></div>`).join("")}</div>
    ${steps.map(r => `<div class="flex items-center justify-between gap-3 py-2 border-t border-slate-100 text-sm mt-1"><p class="font-medium">${esc(bnD(r.label))}</p><p class="text-slate-600 text-right">${r.score != null ? "নম্বর " + bnD(r.score) + "%" : ""}${r.att != null ? " • উপস্থিতি " + bnD(r.att) + "%" : ""} <b style="color:${STEP_COL[r.step - 1]}">• ধাপ ${bnD(r.step)} (${esc(r.name)})</b></p><button type="button" data-cert="${steps.indexOf(r)}" class="shrink-0 text-xs px-2 py-1 rounded-lg border border-amber-400 text-amber-800" title="সনদ ডাউনলোড">🎓 সনদ</button></div>`).join("")}
    ${rules}</div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-cert]"); if (!b || !ex.privSteps) return; const r = ex.privSteps.steps[+b.dataset.cert]; if (r) certCard(r, ex.privSteps.name, ex.privSteps.roll); });
async function privLoad(pf) {
  const box = $("#myPriv"); if (!box) return;
  let d;
  try { d = await exApi({ action: "private" }); } catch (x) { d = null; }
  const again = $("#myPriv"); if (!again) return;            // ইতিমধ্যে পাতা বদলে গেলে কিছু করা হবে না
  if (!d || !d.ok) { again.innerHTML = `<p class="text-center text-sm text-slate-600 bg-white border border-slate-100 rounded-xl p-4">${esc((d && d.error) || NET_MSG)}</p>`; return; }
  if (!d.eligible) {
    const why = { noroll: "আপনার রোল/আইডি এখনো দেওয়া হয়নি। ফি, উপস্থিতি ও অফলাইন ফল দেখতে কোচিংয়ে যোগাযোগ করুন।", dup: "আপনার রোল/আইডি নিয়ে একটি সমস্যা আছে, তাই এখন তথ্য দেখানো যাচ্ছে না। কোচিংয়ে যোগাযোগ করুন।" }[d.reason] || "আপনার ব্যক্তিগত তথ্য এখনো চালু হয়নি। কোচিংয়ে যোগাযোগ করুন।";
    again.innerHTML = `<p class="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-4">${esc(why)} (<a class="underline" href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>)</p>`; return;
  }
  const g = d.gphone || pf.gphone || "", nm = d.name || pf.name || "আমি";
  const f = d.fees, a = d.att;
  const bal = f.balance > 0 ? `<span class="text-red-700">বকেয়া ৳${bnD(f.balance)}</span>` : f.balance < 0 ? `<span class="text-emerald-700">অগ্রিম ৳${bnD(-f.balance)}</span>` : '<span class="text-emerald-700">বকেয়া নেই ✅</span>';
  const feeText = `${nm}-এর ফি: মোট ধার্য ৳${bnD(f.due)}, জমা ৳${bnD(f.paid)}, ` + (f.balance > 0 ? `বকেয়া ৳${bnD(f.balance)}` : f.balance < 0 ? `অগ্রিম ৳${bnD(-f.balance)}` : "বকেয়া নেই") + "। (সময় সোপান)";
  const attText = a.total ? `${nm}-এর উপস্থিতি: ${bnD(a.total)}টি ক্লাসে ${bnD(a.present)}টি উপস্থিত, ${bnD(a.absent)}টি অনুপস্থিত (${bnD(a.pct)}%)। (সময় সোপান)` : "";
  ex.privSteps = { steps: d.steps || [], name: d.name, roll: d.roll };
  again.innerHTML = stepsHtml(d.steps || []) + `
    <h3 class="font-semibold text-brand-800 mt-6 mb-3">🧾 আমার ফি ও বকেয়া</h3>
    <div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3">
      <div class="flex items-center justify-between gap-3"><p class="font-bold text-lg">${bal}</p><p class="text-xs text-slate-500 text-right">ধার্য ৳${bnD(f.due)} • জমা ৳${bnD(f.paid)}</p></div>
      ${f.plan && f.plan.mode === "lump" ? `<div class="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3"><p class="font-semibold text-brand-800">💼 এককালীন${f.plan.upto ? " — " + esc(f.plan.upto) : ""}</p><div class="grid grid-cols-3 gap-2 text-center mt-2"><div><p class="text-xs text-slate-500">মোট</p><b>৳${bnD(f.plan.total)}</b></div><div><p class="text-xs text-slate-500">জমা</p><b class="text-emerald-700">৳${bnD(f.plan.paid)}</b></div><div><p class="text-xs text-slate-500">বাকি</p><b class="${f.plan.left > 0 ? "text-red-700" : "text-emerald-700"}">${f.plan.left > 0 ? "৳" + bnD(f.plan.left) : "নেই ✅"}</b></div></div><div class="h-2 rounded-full bg-slate-200 overflow-hidden mt-2"><div class="h-full bg-emerald-500" style="width:${f.plan.total > 0 ? Math.min(100, Math.round(f.plan.paid * 100 / f.plan.total)) : 0}%"></div></div></div>` : f.plan && f.plan.monthly > 0 ? `<p class="mt-3 text-sm rounded-xl bg-slate-50 px-3 py-2">📅 তোমার মাসিক ফি <b>৳${bnD(f.plan.monthly)}</b></p>` : ""}
      ${f.rows.length ? f.rows.map(r => `<div class="flex items-start justify-between gap-3 py-2 border-t border-slate-100 text-sm"><div class="min-w-0"><p class="font-medium">${esc(r.month || "—")}</p>${r.note ? `<p class="text-xs text-slate-500">${esc(r.note)}</p>` : ""}</div><div class="shrink-0 text-right"><p>জমা ৳${bnD(r.paid)}<span class="text-slate-400"> / ৳${bnD(r.due)}</span></p>${r.date ? `<p class="text-xs text-slate-400">${bnD(r.date.slice(8, 10) + "/" + r.date.slice(5, 7) + "/" + r.date.slice(0, 4))}</p>` : ""}</div></div>`).join("") : '<p class="text-sm text-slate-500 mt-2">এখনো কোনো ফি-র হিসাব যোগ হয়নি।</p>'}
      ${f.rows.length ? waBtn(g, feeText) : ""}
    </div>
    <h3 class="font-semibold text-brand-800 mt-6 mb-3">📅 আমার উপস্থিতি</h3>
    <div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3">
      ${a.total ? `<div class="flex items-center justify-between gap-3"><p class="font-bold text-lg ${a.pct >= 75 ? "text-emerald-700" : "text-amber-700"}">${bnD(a.pct)}% উপস্থিতি</p><p class="text-xs text-slate-500 text-right">${bnD(a.total)}টি ক্লাস • উপস্থিত ${bnD(a.present)}${a.late ? " (দেরি " + bnD(a.late) + ")" : ""} • অনুপস্থিত ${bnD(a.absent)}</p></div>
      ${a.months.map(m => `<div class="py-2 border-t border-slate-100 text-sm"><div class="flex items-center justify-between gap-3"><p class="font-medium">${esc(bnD(m.label))}</p><p class="text-slate-600">${bnD(m.present)}/${bnD(m.total)}</p></div>${m.absentDays.length ? `<p class="text-xs text-red-700 mt-0.5">অনুপস্থিত: ${m.absentDays.map(fmtDay).join(", ")}</p>` : ""}${m.lateDays && m.lateDays.length ? `<p class="text-xs text-amber-700 mt-0.5">দেরি (উপস্থিত গণ্য): ${m.lateDays.map(fmtDay).join(", ")}</p>` : ""}${m.noneDays && m.noneDays.length ? `<p class="text-xs text-slate-500 mt-0.5">ক্লাস ছিল না (গণনার বাইরে): ${m.noneDays.map(fmtDay).join(", ")}</p>` : ""}</div>`).join("")}
      ${waBtn(g, attText)}` : '<p class="text-sm text-slate-500">এখনো উপস্থিতির হিসাব যোগ হয়নি।</p>'}
    </div>
    <h3 class="font-semibold text-brand-800 mt-6 mb-3">📝 অফলাইন পরীক্ষার ফল</h3>
    ${d.results.length ? d.results.map(r => `<div class="bg-white rounded-xl border border-slate-100 shadow-sm p-4 mb-3">
        <div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-semibold leading-snug">${esc(r.exam)}</p><p class="text-xs text-slate-500">${esc(r.subject)}${r.date ? " • " + bnD(r.date.slice(8, 10) + "/" + r.date.slice(5, 7) + "/" + r.date.slice(0, 4)) : ""}</p></div>
          <p class="shrink-0 font-bold text-brand-800">${r.got == null ? "—" : bnD(r.got)}<span class="text-slate-400 text-sm">/${bnD(r.total)}</span></p></div>
        ${r.rank ? `<p class="text-xs text-slate-500 mt-1">🏆 মেধাক্রম ${esc(bnD(r.rank))}</p>` : ""}${r.note ? `<p class="text-sm text-slate-600 mt-1">${esc(r.note)}</p>` : ""}
        ${waBtn(g, `${nm}-এর ফল — ${r.exam}${r.subject ? " (" + r.subject + ")" : ""}: ${r.got == null ? "—" : bnD(r.got)}/${bnD(r.total)} নম্বর${r.rank ? ", মেধাক্রম " + bnD(r.rank) : ""}। (সময় সোপান)`)}
      </div>`).join("") : '<p class="text-sm text-slate-500 bg-white border border-slate-100 rounded-xl p-4">এখনো কোনো অফলাইন পরীক্ষার ফল প্রকাশ করা হয়নি।</p>'}
    ${g ? "" : '<p class="text-xs text-slate-500 mb-3">অভিভাবকের মোবাইল নম্বর প্রোফাইলে (✏ বদলান) দিলে এখানে "অভিভাবককে WhatsApp-এ পাঠান" বোতাম আসবে।</p>'}`;
}

/* ----- টোকেন কেনা (বিকাশ/নগদে পেমেন্ট → আপনি অনুমোদন দিলে টোকেন যোগ হয়) ----- */
// e = যে পরীক্ষা/রিসোর্সের জন্য টোকেন লাগছে (না থাকলে সাধারণ "টোকেন কিনুন")
function exPay(e, msg) {
  exRequireLogin(async () => {
    try { const m = await exApi({ action: "me" }); if (m.ok) { au.profile = m.profile; tkSet(m.tokens); } } catch (x) {}
    if (exNeedVerify(() => exPay(e, msg))) return;
    const s = ex.settings || {}, price = s.price || 5, minBuy = s.minBuy || 10, bal = au.tokens || 0, need = e ? (e.fee || 0) : 0;
    if (e && bal >= need) return e.kind === "res" ? resUnlock(e) : exEntry(e);   // যথেষ্ট টোকেন আছে
    const lack = Math.max(minBuy, need - bal);
    const methods = []; if (s.bkash) methods.push(["bkash", "বিকাশ", s.bkash]); if (s.nagad) methods.push(["nagad", "নগদ", s.nagad]);
    const pf = au.profile || {};
    const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("আসসালামু আলাইকুম, টোকেন কেনা সম্পর্কে জানতে চাই।")}`;
    exOpen(`${exTop("টোকেন কিনুন")}
      <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        ${e ? `<p class="font-semibold text-brand-800">${esc(e.title)}</p><p class="text-sm text-slate-600 mt-1">এটির জন্য <b>${bnD(need)} টোকেন</b> লাগবে। আপনার আছে <b>${bnD(bal)}টি</b> — আরও <b>${bnD(need - bal)}টি</b> দরকার।</p>`
          : `<p class="text-sm text-slate-600">আপনার টোকেন: <b>${bnD(bal)}টি</b></p>`}
        <p class="text-sm text-slate-700 mt-2">১ টোকেন = <b>৳${bnD(price)}</b></p>
        <p class="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mt-3">কোচিংয়ে ভর্তিকৃত শিক্ষার্থীদের জন্য পেইড পরীক্ষা ও রিসোর্স ফ্রি — টোকেন লাগবে না।</p>
        ${methods.length ? `<form id="pyForm" class="grid gap-4 mt-5" novalidate>
          <div><label class="block text-sm font-medium mb-1" for="pyQty">কয়টি টোকেন কিনবেন * <span class="text-slate-500 font-normal">(কমপক্ষে ${bnD(minBuy)}টি)</span></label><input id="pyQty" type="number" inputmode="numeric" min="${minBuy}" max="2000" value="${lack}" class="${exInput}"></div>
          <p class="text-lg font-bold text-brand-800" id="pyAmt"></p>
          <div class="text-sm text-slate-700 space-y-1"><p class="font-medium">এই নম্বরে ঠিক ওই টাকা Send Money করুন:</p>${methods.map(m => `<p>${m[1]} (Personal): <b class="select-all text-base">${esc(m[2])}</b></p>`).join("")}${s.note ? `<p class="text-xs text-slate-500 mt-2">${esc(s.note)}</p>` : ""}</div>
          <div><label class="block text-sm font-medium mb-1" for="pyMethod">কোথা থেকে পাঠিয়েছেন *</label><select id="pyMethod" class="${exInput}">${methods.map(m => `<option value="${m[0]}">${m[1]}</option>`).join("")}</select></div>
          <div><label class="block text-sm font-medium mb-1" for="pySender">যে নম্বর থেকে টাকা পাঠিয়েছেন *</label><input id="pySender" type="tel" inputmode="numeric" maxlength="14" placeholder="01XXXXXXXXX" value="${esc(pf.phone || "")}" class="${exInput}"></div>
          <div><label class="block text-sm font-medium mb-1" for="pyTrx">TrxID (লেনদেন আইডি) *</label><input id="pyTrx" type="text" maxlength="20" autocapitalize="characters" placeholder="যেমন 8N7A6D5EE4" class="${exInput}"></div>
          <p id="pyErr" class="${msg ? "" : "hidden "}text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">${esc(msg || "")}</p>
          <button id="pyGo" type="submit" class="w-full py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-semibold text-lg">পেমেন্টের তথ্য জমা দিন</button>
          <p class="text-xs text-slate-500">আমরা টাকা পেয়ে মিলিয়ে দেখার পর টোকেন যোগ করে দেব। ভুল TrxID দিলে আবেদন বাতিল হতে পারে। কেনা টোকেন ফেরত হয় না।</p>
        </form>` : `<p class="mt-4 text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-3">পেমেন্টের নম্বরের জন্য আমাদের <a class="underline font-medium" href="${wa}" target="_blank" rel="noopener">WhatsApp-এ যোগাযোগ করুন</a>।</p>`}
      </div>`);
    const f = $("#pyForm"); if (!f) return;
    const amt = () => { const q = Math.max(0, Math.round(+String($("#pyQty").value).replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)) || 0)); $("#pyAmt").textContent = "মোট পাঠাতে হবে: ৳" + bnD(q * price); return q; };
    $("#pyQty").addEventListener("input", amt); amt();
    f.addEventListener("submit", async ev => {
      ev.preventDefault();
      const qty = amt(), method = $("#pyMethod").value, sender = $("#pySender").value.trim(), trx = $("#pyTrx").value.trim();
      const err = t => { const p = $("#pyErr"); p.textContent = t; p.classList.remove("hidden"); };
      if (qty < minBuy) return err("কমপক্ষে " + bnD(minBuy) + "টি টোকেন কিনতে হবে।");
      if (!/^(\+?88)?01[3-9][\d০-৯]{8}$/.test(sender.replace(/[\s-]/g, "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)))) return err("যে নম্বর থেকে টাকা পাঠিয়েছেন সেটি সঠিকভাবে দিন।");
      if (!/^[A-Za-z0-9]{6,20}$/.test(trx)) return err("TrxID ঠিকমতো লিখুন (ইংরেজি অক্ষর ও সংখ্যা)।");
      const b = $("#pyGo"); b.disabled = true; b.textContent = "অপেক্ষা করুন…";
      try {
        const d = await exApi({ action: "pay", tokens: String(qty), method, sender, trx });
        if (!d.ok) { b.disabled = false; b.textContent = "পেমেন্টের তথ্য জমা দিন"; return err(d.error || "জমা নেওয়া যায়নি।"); }
        exOpen(`${exTop("আবেদন জমা হয়েছে")}<div class="text-center py-12"><div class="text-5xl mb-3">✅</div>
          <p class="font-semibold text-brand-800">ধন্যবাদ! ${bnD(d.qty)}টি টোকেনের আবেদন জমা হয়েছে।</p>
          <p class="text-sm text-slate-600 mt-2">টাকা মিলিয়ে দেখার পর টোকেন আপনার পাতায় যোগ হয়ে যাবে। দ্রুত চাইলে WhatsApp-এ জানান।</p>
          <a href="${wa}" target="_blank" rel="noopener" class="inline-block mt-5 px-6 py-3 rounded-xl bg-[#25D366] text-white font-semibold">WhatsApp-এ জানান</a>
          <button type="button" id="pyMy" class="block mx-auto mt-4 text-brand-700 underline text-sm">আমার পাতায় যান</button></div>`);
        $("#pyMy").addEventListener("click", () => exMyPage());
      } catch (x) { b.disabled = false; b.textContent = "পেমেন্টের তথ্য জমা দিন"; err(NET_MSG); }
    });
  });
}

/* ----- একাডেমিক রিসোর্স লাইব্রেরি (PDF) ----- */
// রিসোর্স Google Sheet-এর "রিসোর্স" ট্যাব থেকে আসে। ফাইলের লিংক তালিকায় থাকে না — অনুমতি যাচাই করে তবেই সার্ভার লিংক দেয়।
const res = { items: [], sub: "", q: "" };
function resLoad() {
  return exApi({ action: "resources" }).then(d => {
    if (!d.ok) throw new Error("bad");
    tkSet(d.tokens);
    res.hidden = d.hidden || 0; res.items = d.items; if (d.pay) ex.settings = d.pay;
    resRender();
  }).catch(() => {});
}
/* ===== ইন্টারঅ্যাক্টিভ লেসন পাতা: শ্রেণি → বিষয় → অধ্যায় → লেসন ===== */
const ls = { c: 0, s: "" };
// সাইটের নিজস্ব (বিল্ট-ইন) লেসন ও ল্যাব: সবার জন্য উন্মুক্ত, সাইন ইন লাগে না
window.ssSortRedraw = window.ssSortRedraw || {}; window.ssSortRedraw.lesson = () => lsRender();
const BUILTIN = window.SS_BUILTIN = [
  { id: "b_phy_9_10_4", title: "কাজ, ক্ষমতা ও শক্তি — ইন্টারঅ্যাক্টিভ লেসন", subject: "পদার্থবিজ্ঞান", chapter: "৪. কাজ, ক্ষমতা ও শক্তি", classes: [9, 10], lesson: true, access: "granted", mode: "free", builtin: "lessons/phy-9-10-ch4.html?v=1" },
  { id: "b_phy_lab_9_10_4", title: "কাজ, ক্ষমতা ও শক্তি — ভার্চুয়াল ল্যাব", subject: "পদার্থবিজ্ঞান", chapter: "অধ্যায় ৪ • ৪টি ল্যাব", classes: [9, 10], lab: true, access: "granted", mode: "free", builtin: "labs/phy-9-10-ch4.html?v=1" }
];
async function openBuiltin(i) {
  exOpen(`${exTop(i.title)}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  try { const r = await fetch(i.builtin); if (!r.ok) throw 0; const html = await r.text(); lessonShow({ html }, i.id); }
  catch (e) { exOpen(`${exTop(i.title)}<p class="text-center text-slate-600 py-16">${NET_MSG}</p>`); }
}
window.ssOpenBuiltin = openBuiltin;
// একই বিষয়ের ভিন্ন বানান (পদার্থ / পদার্থবিজ্ঞান / Physics...) একটি নামে আনে
const LS_SUB_ALIAS = [
  ["পদার্থবিজ্ঞান", ["পদার্থ", "পদার্থবিজ্ঞান", "পদার্থবিদ্যা", "physics"]],
  ["রসায়ন", ["রসায়ন", "রসায়নবিজ্ঞান", "chemistry"]],
  ["জীববিজ্ঞান", ["জীব", "জীববিজ্ঞান", "জীববিদ্যা", "biology"]],
  ["গণিত", ["গণিত", "math", "maths", "mathematics"]],
  ["উচ্চতর গণিত", ["উচ্চতরগণিত", "উচ্চগণিত", "highermath", "highermathematics"]],
  ["ইংরেজি", ["ইংরেজি", "ইংরাজি", "english"]],
  ["বাংলা", ["বাংলা", "bangla", "bengali"]],
  ["আইসিটি", ["ict", "আইসিটি", "তথ্যওযোগাযোগপ্রযুক্তি", "তথ্যযোগাযোগপ্রযুক্তি"]],
  ["হিসাববিজ্ঞান", ["হিসাববিজ্ঞান", "হিসাব", "accounting"]],
  ["অর্থনীতি", ["অর্থনীতি", "economics"]]
];
function lsSubCanon(v) {
  const t = String(v || "").normalize("NFC").replace(/[\u200c\u200d]/g, "").replace(/\s+/g, " ").trim();
  if (!t) return "অন্যান্য";
  const k = t.replace(/\s+/g, "").toLowerCase();
  for (const [name, al] of LS_SUB_ALIAS) if (al.some(a => a.toLowerCase() === k)) return name;
  return t;
}
const lsNum = t => { const m = String(t || "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d)).match(/\d+/); return m ? +m[0] : 9999; };
function lsGo(st, noPush) { ls.c = st.c; ls.s = st.s; if (!noPush) { try { history.pushState({ ls: 1, c: st.c, s: st.s }, ""); } catch (e) {} } lsRender(); const sec = $("#lessons"); if (sec) window.scrollTo({ top: sec.offsetTop - 70 }); }
window.addEventListener("popstate", ev => { if (!$("#lsGrid")) return; const st = ev.state && ev.state.ls ? ev.state : { c: 0, s: "" }; ls.c = st.c; ls.s = st.s; lsRender(); });
function lsRender() {
  const grid = $("#lsGrid"); if (!grid) return;
  const all = res.items.filter(i => i.lesson && !i.lab).concat(BUILTIN.filter(i => i.lesson));
  const done = (typeof lsDoneGet === "function") ? lsDoneGet() : {};
  const lk = clsLockedTo(), own = lk || cf.n || 0;
  const inCls = (i, n) => !i.classes || !i.classes.length || i.classes.includes(n);
  const clsAvail = CLS_PICKABLE.filter(n => (!own || n === own) && all.some(i => inCls(i, n)));
  let c = ls.c; if (own && clsAvail.length === 1) c = clsAvail[0]; if (c && !clsAvail.includes(c)) c = 0;
  const single = own && clsAvail.length === 1;
  const crumb = $("#lsCrumb"), bar = $("#lsBar");
  const th = n => { const t = typeof CLS_THEME !== "undefined" && CLS_THEME[n]; return t ? [t["700"], t["900"] || t["800"]] : ["#1b2aa6", "#12197a"]; };
  const ICON = { "বিজ্ঞান": "🔬", "গণিত": "📐", "ইংরেজি": "🔤", "বাংলা": "📖", "ICT": "💻", "আইসিটি": "💻", "অর্থনীতি": "📈", "হিসাববিজ্ঞান": "🧮", "ব্যবসায়": "💼", "পদার্থ": "⚛️", "রসায়ন": "🧪", "জীববিজ্ঞান": "🧬" };
  const icon = nm => { for (const k in ICON) if (String(nm).includes(k)) return ICON[k]; return "📚"; };
  if (!all.length) { crumb.innerHTML = ""; bar.innerHTML = ""; grid.className = "grid gap-5"; grid.innerHTML = '<p class="text-center text-slate-500 py-10">এখনো কোনো ইন্টারঅ্যাক্টিভ লেসন যোগ হয়নি। শীঘ্রই আসছে!</p>'; return; }
  if (!clsAvail.length) { crumb.innerHTML = ""; bar.innerHTML = ""; grid.className = "grid gap-5"; grid.innerHTML = '<p class="text-center text-slate-500 py-10">আপনার শ্রেণির জন্য এখনো কোনো লেসন নেই। শীঘ্রই আসছে!</p>'; return; }
  const back = (k, label) => `<button type="button" data-lsback="${k}" class="px-3 py-1.5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-brand-700">← ${label}</button>`;
  // স্তর ১: শ্রেণির কার্ড
  if (!c) {
    crumb.innerHTML = ""; bar.innerHTML = "";
    grid.className = "grid grid-cols-2 md:grid-cols-3 gap-4";
    grid.innerHTML = clsAvail.map(n => { const k = all.filter(i => inCls(i, n)).length, [a, b] = th(n);
      return `<button type="button" data-lsc="${n}" class="text-left rounded-2xl p-5 text-white shadow-md active:scale-95 transition" style="background:linear-gradient(135deg,${a},${b})"><span class="text-3xl">🎓</span><span class="block font-bold text-lg mt-2 leading-snug">${esc(clsLabel(n))}</span><span class="block text-sm opacity-90 mt-1">${bnD(k)}টি লেসন</span></button>`; }).join("");
    return;
  }
  const mine = all.filter(i => inCls(i, c));
  const cname = clsLabel(c);
  const dn = mine.filter(i => done[i.id]).length;
  bar.innerHTML = `<div class="max-w-md mx-auto"><div class="flex justify-between text-xs text-slate-600 mb-1"><span>${esc(cname)} — দেখা হয়েছে</span><span>${bnD(dn)}/${bnD(mine.length)}</span></div><div class="h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${mine.length ? Math.round(dn * 100 / mine.length) : 0}%"></div></div></div>`;
  const subOf = i => lsSubCanon(i.subject);
  // স্তর ২: বিষয়
  if (!ls.s) {
    crumb.innerHTML = (single ? "" : back("c", "শ্রেণি")) + `<span class="text-sm text-slate-500 ml-2">${esc(cname)}</span>`;
    const mySub = ssSort.mySubject();
    const subs = [...new Set(mine.map(subOf))].sort((x, y) => (y === mySub) - (x === mySub) || (x === "অন্যান্য" ? 1 : y === "অন্যান্য" ? -1 : x.localeCompare(y, "bn")));
    const [a, b] = th(c);
    grid.className = "grid grid-cols-2 md:grid-cols-3 gap-4";
    grid.innerHTML = subs.map(sb => { const its = mine.filter(i => subOf(i) === sb), d2 = its.filter(i => done[i.id]).length;
      return `<button type="button" data-lss="${esc(sb)}" class="text-left rounded-2xl p-5 bg-white border border-slate-200 shadow-sm active:scale-95 transition" style="border-top:5px solid ${a}"><span class="text-3xl">${icon(sb)}</span><span class="block font-bold text-lg mt-2 text-brand-800 leading-snug">${esc(sb)}</span><span class="block text-sm text-slate-500 mt-1">${bnD(its.length)}টি লেসন${d2 ? " • ✔ " + bnD(d2) : ""}</span></button>`; }).join("");
    return;
  }
  // স্তর ৩: অধ্যায় / লেসন
  crumb.innerHTML = back("s", "বিষয়") + `<span class="text-sm text-slate-500 ml-2">${esc(cname)} › ${esc(ls.s)}</span>`;
  let its = mine.filter(i => subOf(i) === ls.s).sort((x, y) => (lsNum(x.chapter) - lsNum(y.chapter)) || String(x.chapter || "").localeCompare(String(y.chapter || ""), "bn") || String(x.title).localeCompare(String(y.title), "bn"));
  const lsIdx = {}; all.forEach((x, n) => { lsIdx[x.id] = n; });
  its = ssSort.sort(its, ssSort.mode("lesson", "ch"), { id: x => x.id, subject: x => subOf(x), chapter: x => x.chapter, time: x => ssSort.ts(x.date) || (lsIdx[x.id] || 0), todo: x => !done[x.id], title: x => x.title });
  const lsBar = ssSort.bar("lesson", { modes: ["ch", "new", "old", "fav", "sub", "todo"], def: "ch", subjects: [...new Set(mine.map(subOf))] });
  grid.className = "grid gap-3 max-w-2xl mx-auto";
  const lessonBtn = (i, g) => {
    const ac = i.access === "locked" ? "pay" : i.access === "pending" ? "wait" : i.access === "none" || i.access === "enrolled" ? "wa" : "open";
    const tag = i.mode === "paid" ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300">🪙 ${bnD(i.fee)} টোকেন</span>` : i.mode === "enrolled" ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">🎓 ভর্তিকৃতদের</span>' : "";
    const head = g ? i.title : ((i.chapter || "").trim() || i.title);
    return `<button type="button" data-ra="${ac}" data-id="${esc(i.id)}" class="text-left flex items-center gap-3 rounded-2xl p-4 bg-white border border-slate-200 shadow-sm active:scale-[.98] transition"><span class="text-3xl">🎬</span><span class="min-w-0 flex-1"><span class="block font-semibold text-brand-800 leading-snug">${esc(head)}</span>${(i.chapter || "").trim() && i.title !== head ? `<span class="block text-sm text-slate-500 leading-snug">${esc(i.title)}</span>` : ""}<span class="flex gap-2 mt-1 flex-wrap">${tag}${i.access === "login" ? '<span class="text-[11px] text-slate-500">🔒 সাইন ইন করে খুলুন</span>' : ""}</span></span>${ssSort.star(i.id)}${done[i.id] ? '<span class="text-emerald-600 font-bold text-xl">✔</span>' : '<span class="text-slate-400 text-xl">›</span>'}</button>`;
  };
  // একই অধ্যায়ের সব লেসন একটি কার্ডে: ভেতরে প্রতি লেসনের আলাদা বোতাম
  const gkey = i => { const c = String(i.chapter || "").trim(); if (!c) return "t:" + i.id; const n = lsNum(c); return n < 9999 ? "n:" + n : "s:" + lsSubCanon(c).toLowerCase(); };
  const groups = [], gmap = {};
  its.forEach(i => { const k = gkey(i); if (!gmap[k]) { gmap[k] = []; groups.push(gmap[k]); } gmap[k].push(i); });
  grid.innerHTML = lsBar + groups.map(gr => {
    if (gr.length === 1) return lessonBtn(gr[0], false);
    const hd = gr.map(x => String(x.chapter || "").trim()).sort((a, b) => b.length - a.length)[0];
    return `<div class="rounded-2xl p-3 bg-white border border-slate-200 shadow-sm"><div class="flex items-center gap-2 px-1 pb-2"><span class="text-2xl">📘</span><span class="font-bold text-brand-800 leading-snug flex-1">${esc(hd)}</span><span class="text-xs text-slate-500">${bnD(gr.length)}টি লেসন</span></div><div class="grid gap-2">${gr.map(x => lessonBtn(x, true)).join("")}</div></div>`;
  }).join("");
}
function resRender() { resRender0(); lsRender(); if (typeof window.ssLabRefresh === "function") window.ssLabRefresh(); const g = $("#resGrid"); if (g && res.hidden) g.insertAdjacentHTML("afterbegin", hidNote(res.hidden)); }
function resRender0() {
  const sec = $("#resources");
  const show = res.items.some(i => !i.lesson);
  sec.classList.toggle("hidden", !show);
  if (show && res.items.some(i => i.lesson) && !$("#resLsLink")) $("#resCls").parentElement.insertAdjacentHTML("beforebegin", '<p class="text-center -mt-4 mb-5"><a id="resLsLink" href="lessons.html" class="inline-block px-4 py-2 rounded-full bg-violet-100 text-violet-700 font-semibold text-sm">🎬 ইন্টারঅ্যাক্টিভ লেসন দেখুন →</a></p>');
  document.querySelectorAll(".resNav").forEach(a => a.classList.toggle("hidden", !show));
  if (!show) return;
  const uniq = k => Array.from(new Set(res.items.filter(i => !i.lesson).map(i => i[k]).filter(Boolean)));
  const fill = (id, label, k, cur) => { const s = $(id); s.innerHTML = `<option value="">${label}</option>` + uniq(k).map(v => `<option ${v === cur ? "selected" : ""}>${esc(v)}</option>`).join(""); };
  fill("#resSub", "সব বিষয়", "subject", res.sub);
  if (!$("#resQ")) {
    const q = document.createElement("input"); q.id = "resQ"; q.type = "search"; q.placeholder = "🔍 নাম, অধ্যায় বা বিষয় লিখে খুঁজুন"; q.setAttribute("aria-label", "রিসোর্স খুঁজুন"); q.autocomplete = "off";
    q.className = "w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white mt-2";
    q.addEventListener("input", () => { res.q = q.value; resRender(); });
    $("#resCls").parentElement.insertAdjacentElement("afterend", q); q.className += " max-w-xl mx-auto block mb-6 -mt-2";
  }
  const rq = (res.q || "").trim().toLowerCase();
  const pool = res.items.filter(i => !i.lesson && clsMatch(i) && (!rq || [i.title, i.chapter, i.subject, i.desc, i.type].join(" ").toLowerCase().includes(rq)));
  const rd = rq ? { list: pool } : rsDrill(pool);
  { const bx = $("#resCls").parentElement; if (bx) bx.style.display = (rd.html || (rd.nav && !rsd.flat) || (!rq && !rsd.flat)) ? "none" : ""; }
  if (rd.html) { $("#resGrid").innerHTML = rd.html; return; }
  let list = rd.list.filter(i => rq || !rsd.flat || !res.sub || i.subject === res.sub);
  const rsIdx = {}; res.items.forEach((x, n) => { rsIdx[x.id] = n; });
  list = ssSort.sort(list, ssSort.mode("res", "st"), { id: x => x.id, subject: x => x.subject, chapter: x => x.chapter, time: x => ssSort.ts(x.date) || (rsIdx[x.id] || 0), todo: x => !lsDoneGet()[x.id], title: x => x.title });
  const rsBar = ssSort.bar("res", { modes: ["st", "ch", "new", "old", "fav", "sub"], def: "st", subjects: [...new Set(rd.list.map(x => x.subject).filter(Boolean))] });
  const wa = CONFIG.whatsapp;
  $("#resGrid").innerHTML = list.length ? list.map(i => {
    const id = esc(i.id);
    const badge = i.mode === "paid" ? `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-amber-50 text-amber-800 border border-amber-300">🪙 ${bnD(i.fee)} টোকেন • ভর্তিকৃতদের ফ্রি</span>`
      : i.mode === "enrolled" ? `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">🎓 শুধু ভর্তিকৃতদের জন্য</span>`
      : `<span class="text-xs rounded-full px-3 py-1 font-semibold bg-sky-50 text-sky-700 border border-sky-200">সাইন ইন করলে ফ্রি</span>`;
    let act = "";
    if (i.access === "login") act = `<button type="button" data-ra="open" data-id="${id}" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">🔒 সাইন ইন করে খুলুন</button>`;
    else if (i.access === "granted") act = `<button type="button" data-ra="open" data-id="${id}" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">📖 খুলুন</button>`;
    else if (i.access === "locked") act = `<button type="button" data-ra="pay" data-id="${id}" class="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-semibold">🪙 ${bnD(i.fee)} টোকেন দিয়ে আনলক করুন</button>`;
    else if (i.access === "pending") act = `<div class="w-full py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-center font-medium">⏳ পেমেন্ট যাচাই চলছে</div>`;
    else act = `<a href="https://wa.me/${esc(wa)}?text=${encodeURIComponent("আসসালামু আলাইকুম, আমি ভর্তিকৃত শিক্ষার্থী। \"" + i.title + "\" রিসোর্সটি খুলতে চাই।")}" target="_blank" rel="noopener" class="block w-full py-3 rounded-xl border-2 border-emerald-600 text-emerald-700 text-center font-semibold">🎓 ভর্তি থাকলে WhatsApp-এ জানান</a>`;
    const tags = [i.cls, i.subject, i.type, i.chapter ? "অধ্যায়: " + i.chapter : ""].filter(Boolean).map(esc).join(" • ");
    return `<article class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col">
      <div class="flex items-start gap-3"><div class="text-3xl leading-none">${i.lesson ? "🎬" : "📄"}</div><div class="min-w-0">
        <div class="flex items-start justify-between gap-1"><h3 class="font-semibold text-brand-800 leading-snug">${esc(i.title)}</h3>${ssSort.star(i.id)}</div>${i.lesson ? '<span class="inline-block text-[11px] mt-1 px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 font-semibold">ইন্টারঅ্যাক্টিভ লেসন</span>' + (lsDoneGet()[i.id] ? ' <span class="inline-block text-[11px] mt-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">✔ দেখা হয়েছে</span>' : "") : ""}
        <p class="text-xs text-slate-500 mt-1">${tags}${i.date ? " • " + esc(i.date) : ""}</p></div></div>
      ${i.desc ? `<p class="text-sm text-slate-600 mt-3">${esc(i.desc)}</p>` : ""}
      <div class="mt-3">${badge}</div>
      <div class="mt-auto pt-4">${act}</div></article>`;
  }).join("") : '<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">এই বাছাইয়ে কোনো রিসোর্স নেই। "সব শ্রেণি" বেছে দেখতে পারেন।</p>';
  if (list.length) $("#resGrid").insertAdjacentHTML("afterbegin", rsBar);
  if (rd.nav) $("#resGrid").insertAdjacentHTML("afterbegin", rd.nav);
}
window.ssSortRedraw = window.ssSortRedraw || {}; window.ssSortRedraw.res = () => resRender();
/* ===== রিসোর্স কার্ড-পদ্ধতি: শ্রেণি → বিষয় → ধরন → রিসোর্স ===== */
const rsd = { c: 0, s: "", t: "", flat: false };
function rsdGo(st, noPush) { rsd.c = st.c; rsd.s = st.s; rsd.t = st.t; rsd.flat = !!st.flat; if (!noPush) { try { history.pushState({ rsd: 1, c: rsd.c, s: rsd.s, t: rsd.t, flat: rsd.flat }, ""); } catch (e) {} } resRender(); const g = $("#resGrid"); if (g) window.scrollTo({ top: Math.max(0, g.getBoundingClientRect().top + scrollY - 160) }); }
window.addEventListener("popstate", ev => { if (!$("#resGrid") || !$("#resources") || $("#lsGrid")) return; const st = ev.state && ev.state.rsd ? ev.state : { c: 0, s: "", t: "", flat: false }; rsd.c = st.c; rsd.s = st.s; rsd.t = st.t; rsd.flat = !!st.flat; resRender(); });
function rsDrill(all) {
  const W = "md:col-span-2 lg:col-span-3";
  const bk = (k, label) => `<button type="button" data-rsback="${k}" class="px-3 py-1.5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-brand-700">← ${label}</button>`;
  if (rsd.flat) return { list: all, nav: `<div class="${W} flex items-center gap-2">${bk("root", "কার্ড দেখুন")}<span class="text-sm text-slate-500">সব রিসোর্স (${bnD(all.length)}টি)</span></div>` };
  const lk = clsLockedTo(), own = lk || cf.n || 0;
  const inCls = (i, n) => !i.classes || !i.classes.length || i.classes.includes(n);
  const clsAvail = CLS_PICKABLE.filter(n => (!own || n === own) && all.some(i => inCls(i, n)));
  if (!clsAvail.length) return { list: all };
  let c = rsd.c; if (own && clsAvail.length === 1) c = clsAvail[0]; if (c && !clsAvail.includes(c)) c = 0;
  const single = own && clsAvail.length === 1;
  const th = n => { const t = typeof CLS_THEME !== "undefined" && CLS_THEME[n]; return t ? [t["700"], t["900"] || t["800"]] : ["#1b2aa6", "#12197a"]; };
  const flatBtn = `<div class="${W} text-center mt-1"><button type="button" data-rsflat="1" class="text-sm text-brand-700 underline underline-offset-4">📋 সব রিসোর্স এক তালিকায় দেখুন</button></div>`;
  if (!c) return { html: clsAvail.map(n => { const k = all.filter(i => inCls(i, n)).length, [a, b] = th(n);
    return `<button type="button" data-rsc="${n}" class="text-left rounded-2xl p-5 text-white shadow-md active:scale-95 transition" style="background:linear-gradient(135deg,${a},${b})"><span class="text-3xl">📚</span><span class="block font-bold text-lg mt-2 leading-snug">${esc(clsLabel(n))}</span><span class="block text-sm opacity-90 mt-1">${bnD(k)}টি রিসোর্স</span></button>`; }).join("") + flatBtn };
  const mine = all.filter(i => inCls(i, c)), sOf = i => (i.subject || "").trim() || "অন্যান্য", tOf = i => (i.type || "").trim() || "অন্যান্য";
  const [a] = th(c), cname = clsLabel(c);
  const srt = (x, y) => x === "অন্যান্য" ? 1 : y === "অন্যান্য" ? -1 : x.localeCompare(y, "bn");
  if (rsd.s && !mine.some(i => sOf(i) === rsd.s)) { rsd.s = ""; rsd.t = ""; }
  if (!rsd.s) {
    const subs = [...new Set(mine.map(sOf))].sort(srt);
    return { html: `<div class="${W} flex items-center flex-wrap gap-2">${single ? "" : bk("c", "শ্রেণি")}<span class="text-sm text-slate-500">${esc(cname)}</span></div>` + subs.map(sb => { const k = mine.filter(i => sOf(i) === sb).length;
      return `<button type="button" data-rss="${esc(sb)}" class="text-left rounded-2xl p-5 bg-white border border-slate-200 shadow-sm active:scale-95 transition" style="border-top:5px solid ${a}"><span class="text-3xl">📘</span><span class="block font-bold text-lg mt-2 text-brand-800 leading-snug">${esc(sb)}</span><span class="block text-sm text-slate-500 mt-1">${bnD(k)}টি রিসোর্স</span></button>`; }).join("") + flatBtn };
  }
  const inSub = mine.filter(i => sOf(i) === rsd.s), types = [...new Set(inSub.map(tOf))].sort(srt);
  if (rsd.t && !types.includes(rsd.t)) rsd.t = "";
  if (!rsd.t && types.length > 1) {
    return { html: `<div class="${W} flex items-center flex-wrap gap-2">${bk("s", "বিষয়")}<span class="text-sm text-slate-500">${esc(cname)} › ${esc(rsd.s)}</span></div>` + types.map(t => { const k = inSub.filter(i => tOf(i) === t).length;
      return `<button type="button" data-rst="${esc(t)}" class="text-left rounded-2xl p-5 bg-white border border-slate-200 shadow-sm active:scale-95 transition" style="border-top:5px solid ${a}"><span class="text-3xl">📄</span><span class="block font-bold text-lg mt-2 text-brand-800 leading-snug">${esc(t)}</span><span class="block text-sm text-slate-500 mt-1">${bnD(k)}টি রিসোর্স</span></button>`; }).join("") + flatBtn };
  }
  const tt = rsd.t || types[0];
  const backTo = types.length > 1 ? bk("t", "ধরন") : bk("s", "বিষয়");
  return { list: inSub.filter(i => tOf(i) === tt), nav: `<div class="${W} flex items-center flex-wrap gap-2">${backTo}<span class="text-sm text-slate-500">${esc(cname)} › ${esc(rsd.s)}${types.length > 1 ? " › " + esc(tt) : ""}</span></div>` };
}
$("#resCls").addEventListener("change", e => clsPick(+e.target.value));
$("#resSub").addEventListener("change", e => { res.sub = e.target.value; resRender(); });
function resGridClick(ev) {
  const nv = ev.target.closest("[data-rsc],[data-rss],[data-rst],[data-rsback],[data-rsflat]");
  if (nv && !$("#lsGrid")) {
    const d = nv.dataset;
    if (d.rsflat) rsdGo({ c: rsd.c, s: rsd.s, t: rsd.t, flat: true });
    else if (d.rsback !== undefined) rsdGo(d.rsback === "t" ? { c: rsd.c, s: rsd.s, t: "" } : d.rsback === "s" ? { c: rsd.c, s: "", t: "" } : { c: 0, s: "", t: "" });
    else if (d.rsc !== undefined) rsdGo({ c: +d.rsc, s: "", t: "" });
    else if (d.rss !== undefined) rsdGo({ c: rsd.c, s: d.rss, t: "" });
    else rsdGo({ c: rsd.c, s: rsd.s, t: d.rst });
    return;
  }
  const b = ev.target.closest("[data-ra]"); if (!b) return;
  const i = res.items.find(x => x.id === b.dataset.id) || BUILTIN.find(x => x.id === b.dataset.id); if (!i) return;
  if (i.builtin) { openBuiltin(i); return; }
  if (b.dataset.ra === "pay") exRequireLogin(() => { if (!exNeedVerify(() => exPay(Object.assign({ kind: "res" }, i)))) exPay(Object.assign({ kind: "res" }, i)); });    // যথেষ্ট টোকেন থাকলে সরাসরি আনলকের ধাপে যায়
  else if (b.dataset.ra === "wait") alert("পেমেন্ট যাচাই চলছে। অনুমোদন হলে খুলতে পারবেন।");
  else if (b.dataset.ra === "wa") window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("আসসালামু আলাইকুম, আমি ভর্তিকৃত শিক্ষার্থী। \"" + i.title + "\" লেসনটি খুলতে চাই।"), "_blank", "noopener");
  else exRequireLogin(() => { if (!exNeedVerify(() => resOpen(i))) resOpen(i); });
}
$("#resGrid").addEventListener("click", resGridClick);
if ($("#lessons")) $("#lessons").addEventListener("click", ev => {
  const nav = ev.target.closest("[data-lsc],[data-lss],[data-lsback]");
  if (nav) { lsGo(nav.dataset.lsback !== undefined ? (nav.dataset.lsback === "c" ? { c: 0, s: "" } : { c: ls.c, s: "" }) : { c: nav.dataset.lsc !== undefined ? +nav.dataset.lsc : ls.c, s: nav.dataset.lss !== undefined ? nav.dataset.lss : "" }); return; }
  resGridClick(ev);
});
// সার্ভার অনুমতি যাচাই করে লিংক দেয়; সরাসরি ট্যাপে খোলার জন্য লিংক বোতাম দেখানো হয় (পপআপ আটকায় না)
// টোকেন খরচের আগে নিশ্চিতকরণ
function resUnlock(i) {
  exOpen(`${exTop(i.title)}<div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
    <div class="text-4xl mb-3">🔓</div>
    <p class="font-semibold text-brand-800">এই রিসোর্স আনলক করলে <b>${bnD(i.fee)} টোকেন</b> কাটা যাবে।</p>
    <p class="text-sm text-slate-600 mt-2">আপনার টোকেন: ${bnD(au.tokens || 0)}। একবার আনলক করলে এটি আপনার জন্য খোলা থাকবে। টোকেন ফেরত হয় না।</p>
    <button type="button" id="rsGo" class="w-full mt-5 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-white font-semibold">✔ ${bnD(i.fee)} টোকেন দিয়ে আনলক করুন</button></div>`);
  $("#rsGo").addEventListener("click", () => resOpen(i, true));
}
// ইন্টারঅ্যাক্টিভ HTML লেসন: পূর্ণ পর্দার স্যান্ডবক্স (allow-same-origin নেই, তাই সাইটের ডেটায় হাত দিতে পারে না)
const lsDoneGet = () => { try { return JSON.parse(localStorage.getItem("ss_lesson_done") || "{}") || {}; } catch (e) { return {}; } };
function lsDoneSet(id) { try { const m = lsDoneGet(); m[id] = 1; localStorage.setItem("ss_lesson_done", JSON.stringify(m)); } catch (e) {} }
function lessonShow(d, id) {
  if (id) lsDoneSet(id);
  const old = document.getElementById("lessonOv"); if (old) old.remove();
  const o = document.createElement("div"); o.id = "lessonOv";
  o.style.cssText = "position:fixed;inset:0;z-index:99999;background:#fff;display:flex;flex-direction:column";
  o.innerHTML = '<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:#0f766e;color:#fff"><button type="button" id="lsX" style="font-weight:700;padding:6px 14px;border-radius:10px;background:rgba(255,255,255,.2)">✕ বন্ধ</button><span style="font-size:12px;opacity:.9;flex:1;text-align:right">📱 ফোন আড়াআড়ি ধরলে আরও ভালো দেখাবে</span></div><iframe sandbox="allow-scripts" title="লেসন" style="flex:1;border:0;width:100%;background:#fff"></iframe>';
  o.querySelector("iframe").srcdoc = d.html;
  document.body.appendChild(o); document.body.style.overflow = "hidden";
  o.querySelector("#lsX").addEventListener("click", () => { o.remove(); document.body.style.overflow = ""; resRender(); });
}
async function resOpen(i, confirmSpend) {
  exOpen(`${exTop(i.title)}<p class="text-center text-slate-500 py-16">লোড হচ্ছে…</p>`);
  let d;
  try { d = await exApi(confirmSpend ? { action: "unlockres", res: i.id, confirm: "1" } : { action: "getres", res: i.id }); if (d && typeof d.tokens === "number") { tkSet(d.tokens); resLoad(); } } catch (x) { exOpen(`${exTop(i.title)}<p class="text-center text-slate-600 py-16">${NET_MSG}</p>`); return; }
  if (!d.ok) {
    exOpen(`${exTop(i.title)}<div class="text-center py-14"><p class="text-slate-700">${esc(d.error || "এখন খোলা যাচ্ছে না।")}</p><div id="rsAct" class="mt-5"></div></div>`);
    const a = $("#rsAct");
    if (d.code === "locked" || d.code === "tokens") { a.innerHTML = `<button type="button" id="rsB" class="px-6 py-3 rounded-xl bg-gold-500 text-white font-semibold">🪙 ${bnD(i.fee || 0)} টোকেন দিয়ে আনলক করুন</button>`; $("#rsB").addEventListener("click", () => exPay(Object.assign({ kind: "res" }, i))); }
    else if (d.code === "verify") { a.innerHTML = '<button type="button" id="rsB" class="px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold">📱 মোবাইল যাচাই করুন</button>'; $("#rsB").addEventListener("click", () => exVerify(() => resOpen(i, confirmSpend))); }
    else if (d.code === "login" || d.code === "auth") { a.innerHTML = '<button type="button" id="rsB" class="px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold">সাইন ইন করুন</button>'; $("#rsB").addEventListener("click", () => exAuth("in", "", () => resOpen(i))); }
    return;
  }
  if (d.html) { lessonShow(d, i.id); return; }
  exOpen(`${exTop(d.title)}
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
      <div class="text-5xl mb-3">📄</div>
      <p class="font-semibold text-brand-800 leading-snug">${esc(d.title)}</p>
      <div class="grid gap-3 mt-5">
        <a href="${esc(d.view)}" target="_blank" rel="noopener noreferrer" class="py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">📖 দেখুন</a>
        ${d.dl ? `<a href="${esc(d.dl)}" target="_blank" rel="noopener noreferrer" class="py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold">⬇ ডাউনলোড</a>` : ""}
      </div>
      <p class="text-xs text-slate-500 mt-4">এই রিসোর্স শুধু অনুমতিপ্রাপ্ত শিক্ষার্থীদের জন্য — লিংকটি অন্যকে পাঠাবেন না।</p>
    </div>`);
}

// শুরু: Firebase কনফিগ থাকলে সাইন ইনসহ, নইলে আগের মতো শুধু তালিকা
try { lsRender(); } catch (e) {}
if (CONFIG.examApi) {
  if (CONFIG.firebase && CONFIG.firebase.apiKey) {
    authInit().then(r => { if (r !== true) exLoad(); });
    setTimeout(() => { if (!au.ready && !ex.exams.length) exLoad(); }, 5000);
  } else exLoad();
}

/* ---------- Extra sections ---------- */
const WHY = [
  { icon: "👥", title: "ছোট ব্যাচ", text: "প্রতি ব্যাচে সীমিত শিক্ষার্থী, যাতে সবাইকে আলাদা মনোযোগ দেওয়া যায়।" },
  { icon: "📝", title: "নিয়মিত পরীক্ষা", text: "সাপ্তাহিক ও মাসিক পরীক্ষায় অগ্রগতি যাচাই।" },
  { icon: "🎥", title: "রেকর্ডেড ক্লাস", text: "কোনো ক্লাস ছুটে গেলেও রেকর্ডেড ভিডিওতে আবার দেখে নেওয়ার সুযোগ।" },
  { icon: "💬", title: "অভিভাবক আপডেট", text: "পরীক্ষার ফল ও উপস্থিতির খবর WhatsApp-এ জানানো হয়।" },
  { icon: "🧠", title: "সন্দেহ নিরসন", text: "ক্লাসের পর প্রশ্ন করার ও বুঝে নেওয়ার ব্যবস্থা।" },
  { icon: "🏆", title: "মডেল টেস্ট", text: "বোর্ড পরীক্ষার আগে পূর্ণ সিলেবাসে মডেল টেস্ট।" }
];
$("#whyGrid").innerHTML = WHY.map(w => `
  <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
    <div class="text-3xl mb-2">${w.icon}</div>
    <h3 class="font-semibold text-brand-800">${esc(w.title)}</h3>
    <p class="text-sm text-slate-600 mt-1">${esc(w.text)}</p>
  </div>`).join("");

// প্রকৃত মতামত পেলে এখানে যোগ করুন, যেমন: { name: "নাম", role: "দশম শ্রেণির শিক্ষার্থী", text: "মতামত..." }
const TESTIMONIALS = [];
async function fbLoad() {
  try {
    if (!CONFIG.examApi || !$("#testiGrid")) return;
    const r = await exApi({ action: "fb_public" });
    if (!r || !r.ok || !r.list.length) return;
    $("#testimonials").classList.remove("hidden");
    $("#testiGrid").innerHTML = r.list.map(t => `
    <figure class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div class="text-amber-500 text-sm mb-1" aria-label="${bnD(t.star)} তারা">${"★".repeat(t.star)}${"☆".repeat(5 - t.star)}</div>
      <blockquote class="text-slate-700">“${esc(t.text)}”</blockquote>
      <figcaption class="mt-3 text-sm"><span class="font-semibold">${esc(t.name)}</span> <span class="text-slate-500">— ${esc(t.cls)}${/শ্রেণি|কলেজ|NU|ভর্তি/.test(t.cls) ? "" : " শ্রেণির"} শিক্ষার্থী</span></figcaption>
    </figure>`).join("");
  } catch (e) {}
}
setTimeout(fbLoad, 1500);
if (TESTIMONIALS.length) {
  $("#testimonials").classList.remove("hidden");
  $("#testiGrid").innerHTML = TESTIMONIALS.map(t => `
    <figure class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <blockquote class="text-slate-700">“${esc(t.text)}”</blockquote>
      <figcaption class="mt-3 text-sm"><span class="font-semibold">${esc(t.name)}</span> <span class="text-slate-500">— ${esc(t.role)}</span></figcaption>
    </figure>`).join("");
}

const FAQS = [
  { q: "অনলাইন পরীক্ষা ও রিসোর্স কোন শ্রেণির জন্য?", a: "প্রথম থেকে দ্বাদশ শ্রেণি এবং NU ভর্তি প্রস্তুতি — সবার জন্য। কোচিংয়ে ভর্তি না হলেও সাইন ইন করে অংশ নেওয়া যায়। কিছু পরীক্ষা ও রিসোর্স ফ্রি, বাকিগুলো পেইড (ভর্তিকৃতদের জন্য সব ফ্রি)।" },
  { q: "ভর্তি হতে কী কী লাগবে?", a: "শিক্ষার্থীর নাম, মোবাইল নম্বর, বর্তমান শ্রেণি ও পছন্দের বিষয়/ব্যাচ জানালেই আবেদন করা যায়। পরে অফিসে এসে ভর্তি ফি দিয়ে ভর্তি সম্পন্ন হবে।" },
  { q: "ভর্তির আগে ডেমো ক্লাস করা যাবে কি?", a: "এ বিষয়ে জানতে WhatsApp-এ মেসেজ করুন বা অফিসে যোগাযোগ করুন।" },
  { q: "মাসিক ফি কীভাবে পরিশোধ করতে হবে?", a: "প্রতি মাসের নির্ধারিত তারিখের মধ্যে অফিসে বা মোবাইল ব্যাংকিংয়ের মাধ্যমে ফি পরিশোধ করা যাবে।" },
  { q: "ক্লাস মিস হলে কী করব?", a: "চিন্তার কিছু নেই! ছুটে যাওয়া ক্লাসের রেকর্ডেড ভিডিও অনলাইন ক্লাস সেকশনে পেয়ে যাবেন। যেকোনো সময় দেখে নিতে পারবেন, আর কিছু না বুঝলে শিক্ষকের কাছে প্রশ্নও করতে পারবেন।" },
  { q: "ব্যাচের সময় বদলানো যাবে কি?", a: "আসন থাকা সাপেক্ষে ব্যাচ পরিবর্তন করা যায়। অফিসে যোগাযোগ করুন।" }
];
try {
  const ld = document.createElement("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  document.head.appendChild(ld);
} catch (e) {}
$("#faqList").innerHTML = FAQS.map(f => `
  <details class="group bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
    <summary class="flex items-center justify-between gap-3 font-semibold text-brand-800">
      ${esc(f.q)}
      <span class="faq-ico shrink-0 w-7 h-7 rounded-full bg-brand-100 text-brand-700 grid place-items-center text-lg transition-transform">+</span>
    </summary>
    <p class="text-slate-600 text-sm mt-3 leading-relaxed">${esc(f.a)}</p>
  </details>`).join("");

/* ---------- গোপনীয়তা নীতি, শর্তাবলি ও ব্যবহারবিধি ---------- */
$("#aboutCourses").textContent = PROGRAMS.filter(p => p.status !== "soon").map(p => p.title).join(", ");
const LEGAL = (() => {
  const ul = a => '<ul class="list-disc pl-5 space-y-1 mt-1">' + a.map(x => "<li>" + x + "</li>").join("") + "</ul>";
  const h = t => `<h3 class="font-semibold text-brand-800 mt-5 mb-1">${t}</h3>`;
  const wa = `<a class="underline text-brand-700" href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`;
  return {
    privacy: { title: "গোপনীয়তা নীতি", html: `<p class="text-xs text-slate-500">সর্বশেষ হালনাগাদ: ০৮ নভেম্বর ২০২৬</p>
      <p class="mt-2">সময় সোপান আপনার তথ্যের গোপনীয়তাকে গুরুত্ব দেয়। এই সাইটে কোন তথ্য নেওয়া হয়, কেন নেওয়া হয় এবং কে দেখতে পারে — নিচে সহজ ভাষায় লেখা হলো।</p>
      ${h("১. আমরা কী তথ্য নিই")}${ul([
        "<b>সাইন ইন:</b> নাম ও ইমেইল (Google বা ইমেইল-পাসওয়ার্ড দিয়ে)। পাসওয়ার্ড আমরা দেখতে পাই না।",
        "<b>প্রোফাইল:</b> মোবাইল নম্বর, শ্রেণি এবং (ইচ্ছা হলে) অভিভাবকের মোবাইল নম্বর।",
        "<b>অনলাইন পরীক্ষা:</b> নাম, মোবাইল, শ্রেণি, আপনার উত্তর, নম্বর ও সময়। পরীক্ষা চলার সময় অন্য অ্যাপ/ট্যাবে গেলে কতবার গেছেন তাও গোনা হয়।",
        "<b>ব্যবহারের সময়:</b> সাইন ইন করা অবস্থায় সাইট খোলা থাকলে প্রতি কয়েক মিনিটে সময় গোনা হয় (কোন পাতায় কী দেখেছেন তা নয়)। এটি আপনি নিজের \"আমার পাতা\"-য় এবং শিক্ষক/অ্যাডমিন দেখতে পারেন, অন্য শিক্ষার্থী নয়।",
        "<b>পেইড পরীক্ষা/রিসোর্স:</b> টাকা পাঠানোর নম্বর, TrxID ও পরিমাণ।",
        "<b>কোচিংয়ে ভর্তিকৃতদের:</b> রোল/আইডি, ব্যাচ, ফি-হিসাব, উপস্থিতি ও অফলাইন পরীক্ষার ফল।",
        "<b>ভর্তির আবেদন ফরম:</b> ফরমে আপনি যা লিখে জমা দেন।",
        "<b>সাইট ব্যবহারের পরিসংখ্যান:</b> Google Analytics (কুকির মাধ্যমে, ব্যক্তিকে চেনা যায় না এমনভাবে)।"])}
      ${h("২. কেন নিই")}<p>পরীক্ষা পরিচালনা, ফল ও র‍্যাংকিং দেখানো, পেমেন্ট মেলানো, ভর্তিকৃত শিক্ষার্থীর ফি-উপস্থিতি-ফল জানানো এবং আপনার সঙ্গে যোগাযোগের জন্য।</p>
      ${h("৩. কে দেখতে পায়")}${ul([
        "আপনার ফি, উপস্থিতি, অফলাইন ফল ও ব্যক্তিগত তথ্য শুধু <b>আপনি</b> (সাইন ইন করে) এবং কোচিং কর্তৃপক্ষ দেখতে পায়। অন্য কোনো শিক্ষার্থী বা বাইরের কেউ নয়।",
        "অনলাইন পরীক্ষার র‍্যাংকিংয়ে অন্যরা শুধু <b>নামের প্রথম অংশ, শ্রেণি ও নম্বর</b> দেখে। মোবাইল নম্বর বা ইমেইল কখনো দেখানো হয় না।",
        "আমরা আপনার তথ্য বিক্রি করি না এবং বিজ্ঞাপনদাতাদের দিই না।"])}
      ${h("৪. তথ্য কোথায় থাকে")}<p>তথ্য কোচিংয়ের নিজস্ব Google অ্যাকাউন্টের Google Sheet ও Apps Script এবং সাইন ইনের জন্য Firebase Authentication (Google-এর সেবা)-এ থাকে। এগুলোর নিরাপত্তা Google-এর নিরাপত্তা ব্যবস্থার অধীন।</p>
      ${h("৫. অভিভাবকের মোবাইল নম্বর")}<p>এটি শুধু "অভিভাবককে WhatsApp-এ পাঠান" বোতামের জন্য। বার্তা শিক্ষার্থী নিজে পাঠায়; আমরা নিজে থেকে কোনো স্বয়ংক্রিয় বার্তা পাঠাই না।</p>
      ${h("৬. ১৮ বছরের কম বয়সীরা")}<p>শিক্ষার্থীর বয়স ১৮ বছরের কম হলে অভিভাবকের জানা ও সম্মতিতে সাইন ইন করতে অনুরোধ করা হচ্ছে।</p>
      ${h("৭. আপনার অধিকার")}<p>আপনি আপনার তথ্য দেখতে, ঠিক করাতে বা মুছে ফেলার অনুরোধ করতে পারেন। ফোন ${esc($("#footPhones").textContent)} বা ${wa}-এ জানান। তথ্য মুছলে পরীক্ষার র‍্যাংকিং বা পেমেন্টের হিসাবে প্রভাব পড়তে পারে।</p>
      ${h("৮. পরিবর্তন")}<p>এই নীতি বদলালে এখানে হালনাগাদ করা হবে।</p>` },
    terms: { title: "শর্তাবলি", html: `<p class="text-xs text-slate-500">সর্বশেষ হালনাগাদ: ০৮ নভেম্বর ২০২৬</p>
      <p class="mt-2">এই সাইটের অনলাইন পরীক্ষা, রিসোর্স ও শিক্ষার্থী পাতা ব্যবহার করলে নিচের শর্তগুলো প্রযোজ্য।</p>
      ${h("অ্যাকাউন্ট")}${ul(["সঠিক নাম, মোবাইল ও শ্রেণি দিন। নিজের পাসওয়ার্ড অন্য কাউকে দেবেন না।", "অন্যের নামে বা একাধিক অ্যাকাউন্ট খোলা যাবে না।"])}
      ${h("অনলাইন পরীক্ষা")}${ul(["প্রতিটি পরীক্ষায় একটি মোবাইল নম্বর ও একটি অ্যাকাউন্ট থেকে একবারই অংশ নেওয়া যায়।", "নিজে উত্তর দিন। অন্যের সাহায্য নেওয়া বা ভুল তথ্য দিলে ফল বাতিল ও র‍্যাংকিং থেকে বাদ দেওয়া হতে পারে।", "সময়সীমা শেষ হলে উত্তর জমা হয়ে যায়। নেটওয়ার্ক সমস্যার দায় শিক্ষার্থীর, তাই ভালো সংযোগে পরীক্ষা দিন।"])}
      ${h("টোকেন, পেইড পরীক্ষা ও রিসোর্স")}${ul(["পেইড পরীক্ষা ও রিসোর্স টোকেনে চলে। প্রতিটি টোকেনের দাম সাইটে দেখানো আছে (এখন ৳৫)। বিকাশ/নগদে Send Money করে TrxID জমা দিলে আমরা টাকা মিলিয়ে দেখে টোকেন যোগ করি। ভুল বা অমিল TrxID হলে আবেদন বাতিল হতে পারে।", "পেইড পরীক্ষা শুরু করার মুহূর্তে একবারই টোকেন কাটা হয়, তা ফেরত দেওয়া হয় না (নেট চলে গেলে বা বের হয়ে গেলেও)। একই পরীক্ষা সেই অ্যাকাউন্টে আর কাটে না। রিসোর্স একবার আনলক করলে সেটি আপনার জন্য খোলা থাকে।", "কেনা টোকেন অন্যকে হস্তান্তর বা টাকায় ফেরত নেওয়া যায় না। ভুলে কেনা বা প্রযুক্তিগত সমস্যায় কাটা গেলে কোচিংয়ের সঙ্গে যোগাযোগ করুন।", "কোচিংয়ে ভর্তিকৃত শিক্ষার্থীদের জন্য পেইড পরীক্ষা ও রিসোর্স ফ্রি, টোকেন লাগে না।"])}
      ${h("রিসোর্স (PDF)")}<p>রিসোর্স শুধু আপনার নিজের পড়ার জন্য। অন্যদের কাছে বিক্রি, বিতরণ বা অনলাইনে ছড়িয়ে দেওয়া যাবে না।</p>
      ${h("ভর্তিকৃত শিক্ষার্থীর তথ্য")}<p>ফি, উপস্থিতি ও অফলাইন ফল শুধু ওই শিক্ষার্থী নিজে দেখতে পারে। কোনো ভুল দেখলে কোচিংকে জানান।</p>
      ${h("সেবা পরিবর্তন")}<p>প্রয়োজনে পরীক্ষা, রিসোর্স বা এই শর্ত বদলানো হতে পারে। বিস্তারিত জানতে ${wa}-এ যোগাযোগ করুন।</p>` },
    help: { title: "কীভাবে ব্যবহার করবেন", html: `<p>প্রথম থেকে দ্বাদশ শ্রেণি ও NU ভর্তি প্রস্তুতির যে কেউ অংশ নিতে পারবে।</p>
      ${h("১. সাইন ইন / সাইন আপ")}<p>ওপরে ডানের <b>সাইন ইন</b> বোতামে চাপুন → Google দিয়ে অথবা ইমেইল-পাসওয়ার্ড দিয়ে। প্রথমবার নাম, মোবাইল, শ্রেণি (ও ইচ্ছা হলে অভিভাবকের নম্বর) দিতে হবে — একবারই।</p>
      ${h("১ক. মোবাইল নম্বর যাচাই (বিনামূল্যে)")}<p>ভুয়া নম্বর ঠেকাতে পরীক্ষা, টোকেন ও রিসোর্সের আগে একবার নম্বর যাচাই করতে হয়। <b>আমার পাতা</b> বা পরীক্ষার "শুরু করুন" চাপলে যাচাই-কোড দেখাবে → <b>WhatsApp-এ কোড পাঠান</b> বোতাম চাপুন → আপনার নিজের নম্বরের WhatsApp থেকে মেসেজটি পাঠান → <b>পাঠিয়েছি</b> চাপুন। আমরা মিলিয়ে যাচাই করলেই সব সুবিধা চালু হবে। নম্বর বদলালে আবার যাচাই করতে হয়।</p>
      ${h("২. পরীক্ষা দেওয়া")}<p>"পরীক্ষা" অংশে নিজের শ্রেণি বেছে নিন → পরীক্ষার কার্ডে <b>শুরু করুন</b> চাপুন। আপনার নিজের টাইমার চলবে। উত্তর বেছে <b>জমা দিন</b>। একটি পরীক্ষা একবারই দেওয়া যায়।</p>
      ${h("৩. ফল ও সঠিক উত্তর")}<p>জমা দেওয়ার সঙ্গে সঙ্গে নম্বর ও অবস্থান দেখা যায়। সঠিক উত্তর ও ব্যাখ্যা পরীক্ষার সময়সীমা শেষে (সাইন ইন করা থাকলে আরও আগে) দেখা যায়।</p>
      ${h("৪. টোকেন ও পেইড পরীক্ষা/রিসোর্স")}<p>সাইন ইন করে <b>আমার পাতা</b>-য় আপনার টোকেন দেখুন। টোকেন লাগলে <b>টোকেন কিনুন</b> চাপুন → কতটি লাগবে লিখুন → দেখানো নম্বরে বিকাশ/নগদে Send Money করুন → আপনার নম্বর ও TrxID জমা দিন। আমরা মিলিয়ে দেখলেই টোকেন যোগ হবে। এরপর পেইড পরীক্ষা শুরু করলে বা রিসোর্স আনলক করলে সেই টোকেন কাটা যাবে। কোচিংয়ে ভর্তিকৃতদের জন্য সব ফ্রি।</p>
      ${h("৫. রিসোর্স (PDF)")}<p>"রিসোর্স" অংশে শ্রেণি ও বিষয় বেছে নিন। সাইন ইন করা অবস্থায় <b>দেখুন</b> বা <b>ডাউনলোড</b> চাপুন।</p>
      ${h("৬. ভর্তিকৃত শিক্ষার্থীদের জন্য")}<p>সাইন ইন করে <b>👤 আপনার নাম</b> চাপলে "আমার পাতা"-য় ফি, উপস্থিতি, অফলাইন পরীক্ষার ফল ও ব্যাচের রুটিন দেখা যায়। না দেখালে কোচিংয়ে রোল/আইডির কথা জানান। অভিভাবকের নম্বর দিলে প্রতিটি ফলের নিচে "অভিভাবককে WhatsApp-এ পাঠান" বোতাম আসে।</p>
      ${h("সমস্যা হলে")}${ul(["ফেসবুক/মেসেঞ্জার থেকে সাইট খুললে Google সাইন ইন নাও চলতে পারে — মেনু থেকে <b>Chrome-এ খুলুন</b>, অথবা ইমেইল দিয়ে সাইন ইন করুন।", "পাসওয়ার্ড ভুলে গেলে সাইন ইন পাতায় <b>পাসওয়ার্ড ভুলে গেছেন?</b> চাপুন।", `অন্য কিছু হলে ${wa}-এ জানান।`])}` },
    install: { title: "ফোনে অ্যাপ হিসেবে রাখুন", html: `<p>এই সাইটটি আলাদা কোনো অ্যাপ ডাউনলোড ছাড়াই ফোনের হোম স্ক্রিনে অ্যাপের মতো রাখা যায়। এতে খুব সহজে পরীক্ষা, রিসোর্স ও নিজের পাতা খোলা যায়।</p>
      <p class="mt-4"><button type="button" id="pwaBtn" class="hidden px-5 py-3 rounded-xl bg-brand-700 text-white font-semibold">📲 এখনই ইনস্টল করুন</button></p>
      ${h("অ্যান্ড্রয়েড (Chrome)")}${ul(["ডানের ওপরে <b>⋮</b> মেনুতে চাপুন", "<b>Install app</b> বা <b>Add to Home screen</b> বেছে নিন", "<b>Install</b> চাপুন — হোম স্ক্রিনে আইকন চলে আসবে"])}
      ${h("আইফোন (Safari)")}${ul(["Safari-তে সাইটটি খুলুন (ফেসবুক/মেসেঞ্জারের ভেতরে নয়)", "নিচের <b>Share (⬆︎)</b> বোতামে চাপুন", "<b>Add to Home Screen</b> → <b>Add</b>"])}
      <p class="text-xs text-slate-500 mt-4">ইনস্টল করলে আপনার ব্যক্তিগত তথ্য ফোনে জমা থাকে না; প্রতিবার সাইন ইন করা অ্যাকাউন্ট থেকেই দেখানো হয়।</p>` }
  };
})();
let legalWas = "";
function legalOpen(key) {
  const d = LEGAL[key] || LEGAL.help, m = $("#legalModal");
  $("#legalTitle").textContent = d.title;
  $("#legalBody").innerHTML = d.html;
  $("#legalTabs").innerHTML = Object.keys(LEGAL).map(k => `<button type="button" data-legal="${k}" class="shrink-0 px-3 py-1.5 rounded-full border ${k === key ? "bg-brand-700 text-white border-brand-700" : "bg-white text-slate-700 border-slate-300"}">${LEGAL[k].title}</button>`).join("");
  if (m.classList.contains("hidden")) { legalWas = document.body.style.overflow; m.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
  m.scrollTop = 0;
  if (key === "install") pwaShow();
}
let pwaEv = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); pwaEv = e; });
function pwaShow() { const b = $("#pwaBtn"); if (b && pwaEv) { b.classList.remove("hidden"); b.onclick = async () => { pwaEv.prompt(); try { await pwaEv.userChoice; } catch (x) {} pwaEv = null; b.classList.add("hidden"); }; } }
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
function legalClose() { $("#legalModal").classList.add("hidden"); document.body.style.overflow = legalWas; }
$("#legalX").addEventListener("click", legalClose);
document.addEventListener("click", e => { const b = e.target.closest("[data-legal]"); if (b) { e.preventDefault(); legalOpen(b.dataset.legal); } });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#legalModal").classList.contains("hidden")) legalClose(); });

/* ---------- Polish: scroll reveal, active nav, back-to-top ---------- */
document.querySelectorAll("main section > div, main section > form, main section > p").forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  const links = [...document.querySelectorAll('header nav a[href^="#"]:not(.bg-gold-500)')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => {
      const on = a.getAttribute("href") === "#" + e.target.id;
      a.classList.toggle("bg-brand-50", on); a.classList.toggle("text-brand-700", on);
    });
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("show"));
}
const toTop = $("#toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("hidden", window.scrollY < 600), { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- পাতা-ভাগ: অন্য পাতার অংশে যাওয়া ---------- */
const PAGE_OF = {"home": "index.html", "clsPick": "index.html", "explore": "index.html", "about": "index.html", "why": "index.html", "programs": "index.html", "admission": "index.html", "notices": "index.html", "testimonials": "index.html", "games": "index.html", "contact": "index.html", "exams": "exams.html", "resources": "resources.html", "honor": "honor.html", "routine": "routine.html", "pq": "practice.html", "classes": "courses.html", "courses": "courses.html", "faq": "faq.html"};
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href").slice(1); if (!id) return;
  const el = document.getElementById(id);
  if (el && !el.closest(".pg-off")) return;
  if (PAGE_OF[id]) { e.preventDefault(); location.href = PAGE_OF[id] + (id === "home" ? "" : "#" + id); }
}, true);
(function () {
  const pe = document.getElementById("pgEmpty"); if (!pe) return;
  const ids = (pe.dataset.for || "").split(",");
  const vis = () => ids.some(i => { const e = document.getElementById(i); return e && !e.classList.contains("hidden"); });
  const chk = () => { if (vis()) pe.classList.add("hidden"); };
  ids.forEach(i => { const e = document.getElementById(i); if (e) new MutationObserver(chk).observe(e, { attributes: true, attributeFilter: ["class"] }); });
  chk(); setTimeout(() => { if (!vis()) pe.textContent = pe.dataset.empty; }, 8000);
})();

/* ============ ছবি থেকে MCQ প্র্যাকটিস (practice.html) ============ */
(function () {
  const root = document.getElementById("pqRoot"); if (!root) return;
  const pq = { st: null, sets: null, img: null, run: null, busy: false, prevN: 5, prevL: "mid" };
  const LV = { easy: "সহজ", mid: "মাঝারি", hard: "কঠিন" };
  const LBL = ["ক", "খ", "গ", "ঘ"];
  const bn = n => bnD(n);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  const card = (inner, cls = "") => `<div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-4 ${cls}">${inner}</div>`;
  const dt = ms => { const d = new Date(ms + 6 * 36e5); return bn(d.getUTCDate()) + "/" + bn(d.getUTCMonth() + 1); };

  // ছবি ছোট করা: লম্বা দিক সর্বোচ্চ ১৪০০px, JPEG
  async function shrink(file) {
    if (!file || !/^image\//.test(file.type)) throw new Error("type");
    let src, w, h;
    try { const bm = await createImageBitmap(file, { imageOrientation: "from-image" }); src = bm; w = bm.width; h = bm.height; }
    catch (e) {
      src = await new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(file); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error("load")); }; im.src = u; });
      w = src.naturalWidth; h = src.naturalHeight;
    }
    let scale = Math.min(1, 1400 / Math.max(w, h)), q = 0.82, d = "";
    for (let i = 0; i < 6; i++) {
      const c = document.createElement("canvas"); c.width = Math.round(w * scale); c.height = Math.round(h * scale);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
      d = c.toDataURL("image/jpeg", q);
      if (d.length < 1500000) break;
      q -= 0.08; scale *= 0.85;
    }
    return { url: d, b64: d.slice(d.indexOf(",") + 1) };
  }

  async function status() {
    try { const d = await exApi({ action: "pq_cfg" }); if (d.ok) pq.st = d; } catch (e) {}
    if (au.user && pq.st && pq.st.login) { try { const l = await exApi({ action: "pq_list" }); pq.sets = l.ok ? l.list : []; } catch (e) { pq.sets = []; } } else pq.sets = [];
  }
  const quotaLine = () => {
    const s = pq.st; if (!s || !s.login) return "";
    return s.enrolled
      ? `আজ বাকি: <b>${bn(s.left)}</b> / ${bn(s.limit)}টি সেট • ভর্তিকৃত শিক্ষার্থী হিসেবে <b>বিনামূল্যে</b>`
      : `আজ বাকি: <b>${bn(s.left)}</b> / ${bn(s.limit)}টি সেট • প্রতি সেটে <b>${bn(s.cost)} টোকেন</b> (আপনার আছে ${bn(s.tokens)}টি)`;
  };

  function home(msg, code) {
    pq.run = null; const s = pq.st;
    if (!s) { root.innerHTML = card('<p class="text-center text-slate-500 py-6">লোড হচ্ছে…</p>'); return; }
    if (!s.on) { root.innerHTML = card('<p class="text-center text-slate-600 py-6">এই সুবিধাটি এখন বন্ধ আছে। পরে আবার দেখুন।</p>'); return; }
    let html = card(`<h2 class="text-xl font-bold text-brand-800">📸 বইয়ের পৃষ্ঠার ছবি তোলো, MCQ প্র্যাকটিস করো</h2>
      <p class="text-sm text-slate-600 mt-2">পড়ার পৃষ্ঠার ছবি দিলে সেই পৃষ্ঠা থেকেই কিছু বহুনির্বাচনী প্রশ্ন বানিয়ে দেওয়া হবে। নিজের মতো করে অনুশীলন করো — প্রতিটি প্রশ্নের পরই সঠিক উত্তর ও ব্যাখ্যা দেখতে পাবে।</p>`);
    if (!s.login) {
      html += card(`<p class="text-center text-slate-700 mb-3">এটি ব্যবহার করতে সাইন ইন করতে হবে।</p><button type="button" id="pqIn" class="w-full py-3 rounded-xl bg-brand-700 text-white font-semibold">সাইন ইন / সাইন আপ</button>`);
    } else {
      html += card(`<p class="text-sm text-slate-600 mb-3">${quotaLine()}</p>
        <div id="pqPrev" class="${pq.img ? "" : "hidden "}mb-3"><img id="pqImg" alt="নির্বাচিত পৃষ্ঠা" class="w-full max-h-72 object-contain rounded-xl border border-slate-200 bg-slate-50" ${pq.img ? `src="${pq.img.url}"` : ""}></div>
        <div class="grid grid-cols-2 gap-2">
          <label class="text-center py-3 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold cursor-pointer">📷 ছবি তুলুন<input id="pqCam" type="file" accept="image/*" capture="environment" class="hidden"></label>
          <label class="text-center py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold cursor-pointer">🖼️ গ্যালারি থেকে<input id="pqGal" type="file" accept="image/*" class="hidden"></label>
        </div>
        <ul class="text-xs text-slate-500 mt-3 list-disc pl-5 space-y-0.5"><li>একটি পৃষ্ঠা সোজা করে, ভালো আলোয়, লেখা স্পষ্ট দেখা যায় এমন ছবি দিন।</li><li>শুধু বইয়ের বা নোটের পৃষ্ঠার ছবি দিন। নিজের বা অন্য কারও ছবি নয়।</li></ul>
        <div class="grid grid-cols-2 gap-3 mt-4">
          <div><label class="block text-sm font-medium mb-1" for="pqN">কয়টি প্রশ্ন</label><select id="pqN" class="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white"><option value="5" ${pq.prevN === 5 ? "selected" : ""}>৫টি</option><option value="10" ${pq.prevN === 10 ? "selected" : ""}>১০টি</option></select></div>
          <div><label class="block text-sm font-medium mb-1" for="pqL">কঠিনতা</label><select id="pqL" class="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white">${["easy", "mid", "hard"].map(k => `<option value="${k}" ${pq.prevL === k ? "selected" : ""}>${LV[k]}</option>`).join("")}</select></div>
        </div>
        <p id="pqErr" class="${msg ? "" : "hidden "}mt-3 text-sm rounded-lg px-3 py-2 text-red-700 bg-red-50 border border-red-200">${esc(msg || "")}</p>
        <div id="pqErrBtn" class="mt-2"></div>
        <button type="button" id="pqGo" class="w-full mt-4 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-lg disabled:opacity-50" ${pq.img ? "" : "disabled"}>✨ প্রশ্ন বানান</button>
        <p class="text-[11px] text-slate-400 mt-3">প্রশ্নগুলো কৃত্রিম বুদ্ধিমত্তা (AI) দিয়ে বানানো, শিক্ষকের যাচাই করা নয় — তাই কোনোটি ভুল মনে হলে 🚩 চেপে জানান এবং বইয়ের সঙ্গে মিলিয়ে নিন। ছবিটি প্রশ্ন বানানোর জন্য Google-এর AI-তে পাঠানো হয়; আমরা ছবি জমা রাখি না। শুধু বানানো প্রশ্নগুলো আপনার নামে জমা থাকে, অন্য কেউ দেখে না।</p>`);
      html += card(`<h3 class="font-bold text-brand-800 mb-3">📚 আমার অনুশীলন</h3>${(pq.sets || []).length ? pq.sets.map(x => `<div class="flex items-center justify-between gap-2 py-2.5 border-t border-slate-100 first:border-0"><div class="min-w-0"><p class="font-medium truncate">${esc(x.title)}</p><p class="text-xs text-slate-500">${dt(x.at)} • ${bn(x.n)}টি প্রশ্ন • ${LV[x.lvl] || ""}</p>${x.wrong && x.wrong.length ? `<p class="text-xs text-red-600 font-semibold">ভুল ${bn(x.wrong.length)}টি — আবার করুন</p>` : (x.wrong ? '<p class="text-xs text-emerald-700 font-semibold">✅ সব সঠিক</p>' : "")}</div><div class="shrink-0 flex gap-2">${x.wrong && x.wrong.length ? `<button type="button" data-pqw="${esc(x.id)}" class="px-3 py-1.5 rounded-lg bg-gold-500 text-white text-sm">🔁 ভুল</button>` : ""}<button type="button" data-pqo="${esc(x.id)}" class="px-3 py-1.5 rounded-lg bg-brand-700 text-white text-sm">শুরু</button><button type="button" data-pqd="${esc(x.id)}" aria-label="মুছুন" class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm">🗑</button></div></div>`).join("") : '<p class="text-sm text-slate-500">এখনো কোনো সেট নেই। প্রথম ছবিটি দিয়ে শুরু করুন।</p>'}`);
    }
    root.innerHTML = html;
    if (msg) errButtons(code);
    const inB = $("#pqIn"); if (inB) inB.onclick = () => exAuth("in", "", () => { exClose(true); refresh(); });
    ["pqCam", "pqGal"].forEach(id => { const el = $("#" + id); if (el) el.onchange = async () => {
      const f = el.files && el.files[0]; if (!f) return;
      try { pq.img = await shrink(f); $("#pqPrev").classList.remove("hidden"); $("#pqImg").src = pq.img.url; $("#pqGo").disabled = false; $("#pqErr").classList.add("hidden"); $("#pqErrBtn").innerHTML = ""; }
      catch (e) { showErr("ছবিটি পড়া যায়নি। অন্য একটি ছবি বেছে নিন।"); }
    }; });
    const go = $("#pqGo"); if (go) go.onclick = generate;
    root.querySelectorAll("[data-pqo]").forEach(b => b.onclick = () => openSet(b.dataset.pqo));
    root.querySelectorAll("[data-pqw]").forEach(b => b.onclick = () => openSet(b.dataset.pqw, true));
    root.querySelectorAll("[data-pqd]").forEach(b => b.onclick = async () => {
      if (!confirm("এই সেটটি মুছবেন?")) return;
      try { const d = await exApi({ action: "pq_del", id: b.dataset.pqd }); if (!d.ok) throw 0; pq.sets = pq.sets.filter(x => x.id !== b.dataset.pqd); home(); } catch (e) { showErr("মোছা যায়নি।"); }
    });
  }
  function errButtons(code) {
    const b = $("#pqErrBtn"); if (!b) return; b.innerHTML = "";
    const add = (t, fn) => { const x = document.createElement("button"); x.type = "button"; x.className = "w-full py-2.5 rounded-xl border border-brand-700 text-brand-700 font-semibold"; x.textContent = t; x.onclick = fn; b.appendChild(x); };
    if (code === "tokens") add("🪙 টোকেন কিনুন", () => exPay(null));
    else if (code === "verify") add("📱 মোবাইল যাচাই করুন", () => exVerify(() => { exClose(true); refresh(); }));
    else if (code === "login") add("সাইন ইন", () => exAuth("in", "", () => { exClose(true); refresh(); }));
  }
  function showErr(m, code) {
    const e = $("#pqErr"); if (!e) return alert(m); e.textContent = m; e.classList.remove("hidden"); errButtons(code);
  }
  async function generate() {
    if (pq.busy || !pq.img) return;
    pq.busy = true;
    const tips = ["ছবি পড়া হচ্ছে…", "গুরুত্বপূর্ণ অংশ খোঁজা হচ্ছে…", "প্রশ্ন ও অপশন বানানো হচ্ছে…", "ব্যাখ্যা লেখা হচ্ছে…"];
    root.innerHTML = card(`<div class="text-center py-10"><div class="mx-auto w-12 h-12 border-4 border-brand-100 border-t-brand-700 rounded-full animate-spin"></div><p id="pqTip" class="mt-5 font-semibold text-brand-800">${tips[0]}</p><p class="text-xs text-slate-500 mt-1">প্রায় ১০–৩০ সেকেন্ড লাগতে পারে। পাতাটি বন্ধ করবেন না।</p></div>`);
    let ti = 0; const tm = setInterval(() => { const t = $("#pqTip"); ti = (ti + 1) % tips.length; if (t) t.textContent = tips[ti]; }, 5000);
    let d;
    try { d = await exPost({ action: "pq_gen", img: pq.img.b64, mime: "image/jpeg", count: pq.prevN, level: pq.prevL }); }
    catch (e) { d = { ok: false, error: "ইন্টারনেট সংযোগে সমস্যা হচ্ছে। সংযোগ দেখে আবার চেষ্টা করুন।", code: "net" }; }
    clearInterval(tm); pq.busy = false;
    if (d && d.code === "auth" && au.fb) { au.fb.signOut().catch(() => {}); }
    if (!d || !d.ok) { await status(); home((d && d.error) || "প্রশ্ন বানানো যায়নি।", d && d.code); return; }
    pq.img = null; await status(); start({ id: d.id, title: d.title, lvl: d.lvl, qs: d.qs });
  }
  async function openSet(id, wrongOnly) {
    try { const d = await exApi({ action: "pq_get", id }); if (!d.ok) throw new Error(d.error); start(d, wrongOnly && d.wrong && d.wrong.length ? d.wrong : undefined); }
    catch (e) { showErr((e && e.message) || "সেটটি খোলা যায়নি।"); }
  }
  function start(set, only) {
    const qs = (only || set.qs.map((_, i) => i)).map(i => { const q = set.qs[i]; const ord = shuf([0, 1, 2, 3]); return { i, q: q.q, o: ord.map(k => q.o[k]), a: ord.indexOf(q.a), e: q.e, r: q.r }; });
    pq.run = { set, qs: shuf(qs), at: 0, ans: [], picked: -1 }; view(); window.scrollTo({ top: Math.max(0, root.offsetTop - 70), behavior: "smooth" });
  }
  function view() {
    const r = pq.run, q = r.qs[r.at], tot = r.qs.length, done = r.picked >= 0;
    const opts = q.o.map((t, k) => {
      let cls = "border-slate-300 bg-white";
      if (done) { if (k === q.a) cls = "border-emerald-500 bg-emerald-50"; else if (k === r.picked) cls = "border-red-500 bg-red-50"; else cls = "border-slate-200 bg-white opacity-70"; }
      return `<button type="button" data-pqk="${k}" ${done ? "disabled" : ""} class="w-full text-left rounded-xl border-2 px-4 py-3 flex gap-3 items-start ${cls}"><span class="font-bold text-brand-700 shrink-0">${LBL[k]}.</span><span>${esc(t)}</span></button>`;
    }).join("");
    root.innerHTML = card(`<div class="flex items-center justify-between text-sm text-slate-500 mb-2"><span class="truncate pr-2">${esc(r.set.title)}</span><span class="shrink-0">${bn(r.at + 1)} / ${bn(tot)}</span></div>
      <div class="h-1.5 bg-slate-100 rounded-full mb-4"><div class="h-1.5 bg-brand-700 rounded-full" style="width:${Math.round((r.at + (done ? 1 : 0)) / tot * 100)}%"></div></div>
      <p class="font-semibold text-lg leading-snug mb-4">${esc(q.q)}</p><div class="grid gap-2.5">${opts}</div>
      ${done ? `<div class="mt-4 rounded-xl p-3 text-sm ${r.picked === q.a ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-200"}"><p class="font-semibold">${r.picked === q.a ? "✅ সঠিক!" : "❌ ভুল — সঠিক উত্তর: " + LBL[q.a] + ". " + esc(q.o[q.a])}</p>${q.e ? `<p class="mt-1 text-slate-700">${esc(q.e)}</p>` : ""}${q.r ? `<p class="mt-1 text-xs text-slate-500">📖 পৃষ্ঠায়: “${esc(q.r)}”</p>` : ""}</div>
        <div class="flex gap-2 mt-4"><button type="button" id="pqNext" class="flex-1 py-3 rounded-xl bg-brand-700 text-white font-semibold">${r.at + 1 < tot ? "পরের প্রশ্ন →" : "ফল দেখুন"}</button><button type="button" id="pqRep" class="px-3 rounded-xl border border-slate-300 text-sm" title="ভুল মনে হলে জানান">🚩</button></div>` : ""}
      <button type="button" id="pqQuit" class="mt-4 text-xs text-slate-400 underline">অনুশীলন বন্ধ করুন</button>`);
    root.querySelectorAll("[data-pqk]").forEach(b => b.onclick = () => { r.picked = +b.dataset.pqk; r.ans[r.at] = r.picked; view(); });
    const nx = $("#pqNext"); if (nx) nx.onclick = () => { if (r.at + 1 < tot) { r.at++; r.picked = -1; view(); window.scrollTo({ top: Math.max(0, root.offsetTop - 70) }); } else result(); };
    const rp = $("#pqRep"); if (rp) rp.onclick = async () => {
      const note = prompt("প্রশ্ন বা উত্তরে কী ভুল মনে হচ্ছে? (ঐচ্ছিক)", ""); if (note === null) return;
      try { const d = await exApi({ action: "pq_report", id: r.set.id, qi: q.i, note }); alert(d.ok ? "জানানোর জন্য ধন্যবাদ। শিক্ষক দেখবেন।" : (d.error || "জানানো যায়নি।")); } catch (e) { alert("ইন্টারনেট সংযোগে সমস্যা।"); }
    };
    $("#pqQuit").onclick = () => { if (confirm("অনুশীলন বন্ধ করবেন?")) home(); };
  }
  function result() {
    const r = pq.run, tot = r.qs.length, right = r.qs.filter((q, i) => r.ans[i] === q.a), wrong = r.qs.filter((q, i) => r.ans[i] !== q.a);
    const pct = Math.round(right.length / tot * 100);
    exApi({ action: "pq_done", id: r.set.id, wi: wrong.map(q => q.i).join(",") }).then(d => {
      const x = (pq.sets || []).filter(z => z.id === r.set.id)[0]; if (x && d && d.ok) x.wrong = wrong.map(q => q.i);
      const b = $("#pqHabit"); if (b && d && d.ok && d.habit) b.innerHTML = (d.habit.hit ? "🏆 " + bn(d.habit.hit) + " দিনের মাইলফলক! " : "") + "🔥 টানা " + bn(d.habit.streak) + " দিন";
    }).catch(() => {});
    root.innerHTML = card(`<div class="text-center"><p class="text-5xl">${pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}</p><p class="text-2xl font-bold text-brand-800 mt-2">${bn(right.length)} / ${bn(tot)}</p><p id="pqHabit" class="text-sm font-semibold text-amber-800 mt-1"></p><p class="text-slate-600 text-sm mt-1">${pct >= 80 ? "দারুণ হয়েছে!" : pct >= 50 ? "ভালো চেষ্টা, আরেকবার করলে আরও ভালো হবে।" : "চিন্তা নেই — পৃষ্ঠাটি আবার পড়ে আবার চেষ্টা করো।"}</p></div>
      <div class="grid gap-2 mt-5">${wrong.length ? '<button type="button" id="pqW" class="py-3 rounded-xl bg-gold-500 text-white font-semibold">🔁 শুধু ভুলগুলো আবার করুন (' + bn(wrong.length) + 'টি)</button>' : ""}<button type="button" id="pqA" class="py-3 rounded-xl bg-brand-700 text-white font-semibold">↻ সব প্রশ্ন আবার করুন</button><button type="button" id="pqH" class="py-3 rounded-xl border border-slate-300 font-semibold">📸 নতুন ছবি / আমার অনুশীলন</button></div>`)
      + (wrong.length ? card(`<h3 class="font-bold text-brand-800 mb-2">যেগুলো ভুল হয়েছে</h3>${wrong.map(q => `<div class="py-2.5 border-t border-slate-100 first:border-0 text-sm"><p class="font-medium">${esc(q.q)}</p><p class="text-emerald-700 mt-0.5">✔ ${esc(q.o[q.a])}</p>${q.e ? `<p class="text-slate-600 mt-0.5">${esc(q.e)}</p>` : ""}</div>`).join("")}`) : "");
    const w = $("#pqW"); if (w) w.onclick = () => start(r.set, wrong.map(q => q.i));
    $("#pqA").onclick = () => start(r.set); $("#pqH").onclick = () => home();
  }
  async function refresh() { await status(); if (!pq.run && !pq.busy) home(); }
  root.addEventListener("change", e => { if (e.target.id === "pqN") pq.prevN = Number(e.target.value) === 10 ? 10 : 5; if (e.target.id === "pqL") pq.prevL = e.target.value; });
  home();
  let tries = 0; const iv = setInterval(() => { if (au.ready || ++tries > 16) { clearInterval(iv); refresh(); } }, 500);
  const ab = document.getElementById("authBtn"); let last = ab ? ab.textContent : "";
  if (ab) new MutationObserver(() => { if (ab.textContent !== last && !pq.run && !pq.busy) { last = ab.textContent; refresh(); } }).observe(ab, { childList: true, characterData: true, subtree: true });
})();
