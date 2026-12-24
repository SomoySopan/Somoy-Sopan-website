
/* =====================================================
   চ্যাট সহায়ক: প্রশ্নের কীওয়ার্ড মিলিয়ে সাইটের নিজস্ব তথ্য (PROGRAMS, MENTORS, FAQS, NOTICES, রুটিন, কোর্স, পরীক্ষা)
   থেকে উত্তর বানায়। কোনো ব্যক্তিগত তথ্য (ফি, উপস্থিতি, ফল) এটি দেখে না। উত্তর না জানলে WhatsApp-এ পাঠায়।
   ===================================================== */
(() => {
try {
const $b = id => document.getElementById(id);
const log = $b("botLog"), chips = $b("botChips"), panel = $b("botPanel"), inp = $b("botIn");
const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BN = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const norm = t => String(t || "").toLowerCase().replace(/[০-৯]/g, c => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/সময়[\s-]*সোপান/g, " ").replace(/[^ঀ-৿a-z0-9\s+]/g, " ").replace(/\s+/g, " ").trim();
const hasBn = t => /[ঀ-৿]/.test(t);
const phone = () => (CONFIG.phones && CONFIG.phones[0]) || "01575817019";
const progs = () => (typeof PROGRAMS !== "undefined" ? PROGRAMS : []);

// ---- কাজের বোতাম ----
const A = {
  go: (id, label) => ({ t: "go", id, label }),
  wa: (label, msg) => ({ t: "wa", label, msg }),
  fn: (fn, label) => ({ t: "fn", fn, label }),
  say: q => ({ t: "say", q, label: q }),
  tel: () => ({ t: "tel", label: "📞 কল করুন " + phone() }),
  link: (label, href) => ({ t: "link", label, href })
};
const WA = (label, msg) => A.wa(label || "💬 WhatsApp-এ জিজ্ঞেস করুন", msg || "আসসালামু আলাইকুম, আমি ওয়েবসাইট থেকে একটি বিষয়ে জানতে চাই।");
const signedIn = () => typeof au !== "undefined" && !!au.user;

// ---- উত্তর (প্রতিটি { t: টেক্সট, a: বোতাম[] }) ----
const R = {
  greet: () => ({ t: "আসসালামু আলাইকুম! 😊 আমি সময় সোপান এর সহায়ক। ভর্তি, ফি, কোর্স, অনলাইন পরীক্ষা, টোকেন, রুটিন — সাইট নিয়ে যা জানতে চান জিজ্ঞেস করুন, না পেলে আমি সরাসরি সেই জায়গায় নিয়ে যাব।", a: [] }),
  thanks: () => ({ t: "আপনাকেও ধন্যবাদ! আর কিছু জানার থাকলে নির্দ্বিধায় জিজ্ঞেস করুন। 😊", a: [] }),
  about: () => ({ t: "সময় সোপান খুলনার একটি কোচিং সেন্টার (১০৬, খান জাহান আলী রোড)। এখানে নবম-দশম, একাদশ-দ্বাদশ ও NU ভর্তি প্রস্তুতির ক্লাস হয়; এসএসসি ও এইচএসসি ফাইনাল শীঘ্রই আসছে। এছাড়া অনলাইন ক্লাস, অনলাইন পরীক্ষা ও রিসোর্স প্রথম থেকে দ্বাদশ শ্রেণি পর্যন্ত সবার জন্য। প্রতি শুক্রবার সবার জন্য ফ্রি ক্লাস — সোপান ফ্রাইডে।", a: [A.go("programs", "📚 কোর্সসমূহ দেখুন"), A.say("ভর্তি কীভাবে হবে?")] }),
  admission: () => {
    const open = progs().filter(p => p.status === "open" && p.admissionFee).map(p => p.admissionFee)[0];
    return { t: "ভর্তির আবেদন খুব সহজ: ভর্তি অংশের ফরমে নাম, মোবাইল নম্বর, শ্রেণি ও পছন্দের ব্যাচ দিলেই হবে, তারপর আমরা যোগাযোগ করব।" + (open ? ` ভর্তি ফি ${open}।` : "") + " চাইলে WhatsApp-এও সরাসরি জানাতে পারেন।", a: [A.go("admission", "📝 ভর্তির ফরমে যান"), WA("💬 WhatsApp-এ ভর্তির কথা বলুন", "আসসালামু আলাইকুম, আমি ভর্তি হতে চাই।"), A.say("ফি কত?")] };
  },
  fee: () => {
    const rows = progs().filter(p => p.fee).map(p => `• ${p.title}: ${p.fee}${p.admissionFee ? " (ভর্তি ফি " + p.admissionFee + ")" : ""}`);
    return { t: (rows.length ? "মাসিক ফি:\n" + rows.join("\n") : "ফি জানতে যোগাযোগ করুন।") + "\n\nNU ভর্তি প্রস্তুতি এবং এসএসসি/এইচএসসি ফাইনালের ফি জানতে WhatsApp-এ যোগাযোগ করুন। অনলাইন পরীক্ষা ও রিসোর্সের কিছু অংশ ফ্রি, পেইডগুলোতে টোকেন লাগে (১ টোকেন = ৳৫)।", a: [A.go("programs", "📚 কোর্স ও ফি দেখুন"), WA("💬 ফি নিয়ে WhatsApp-এ জিজ্ঞেস করুন", "আসসালামু আলাইকুম, ফি সম্পর্কে জানতে চাই।"), A.say("টোকেন কীভাবে কিনব?")] };
  },
  course: key => {
    const p = progs().find(x => x.id === key);
    if (!p) return R.courses();
    const lines = [p.title + (p.tag && !String(p.info || "").startsWith(p.tag) ? " — " + p.tag : ""), p.info || ""].filter(Boolean);
    if (p.schedule) lines.push("ক্লাস: " + p.schedule);
    if (p.fee) lines.push("মাসিক ফি: " + p.fee + (p.admissionFee ? " • ভর্তি ফি: " + p.admissionFee : ""));
    if (!p.fee && p.status === "open") lines.push("ফি, ভর্তি ফি ও ক্লাসের দিন জানতে যোগাযোগ করুন: " + phone());
    if (p.status === "soon") lines.push("এটি শীঘ্রই চালু হবে — আগ্রহ থাকলে আগে জানিয়ে রাখুন।");
    return { t: lines.join("\n"), a: [A.go("admission", "📝 ভর্তির ফরম"), WA("💬 এই কোর্স নিয়ে জিজ্ঞেস করুন", `আসসালামু আলাইকুম, "${p.title}" সম্পর্কে জানতে চাই।`)] };
  },
  courses: () => ({ t: "আমাদের কোর্স:\n" + progs().map(p => `• ${p.title}${p.status === "soon" ? " (শীঘ্রই)" : ""}`).join("\n") + "\n\nযেকোনো কোর্সের নাম লিখলে বিস্তারিত বলব।", a: [A.go("programs", "📚 সব কোর্স দেখুন"), A.say("অনলাইন কোর্স আছে?"), A.say("ফি কত?")] }),
  onlineCourse: () => {
    const items = window.CR_ITEMS || [];
    if (!items.length) return { t: "অনলাইন কোর্সের তালিকা এখন সাইটে নেই। কোন শ্রেণির জন্য অনলাইন কোর্স চান জানালে আমরা চালুর ব্যবস্থা করব।", a: [WA("💬 অনলাইন কোর্স চাই", "আসসালামু আলাইকুম, আমি একটি অনলাইন কোর্স সম্পর্কে জানতে চাই।")] };
    return { t: "অনলাইন কোর্স:\n" + items.map(c => `• ${c.title} (${c.cls}) — ${c.status}${c.fee ? ", মাসিক ৳" + BN(c.fee) : ""}`).join("\n") + "\n\nভর্তি বা আগ্রহ জানাতে কোর্স অংশের বোতাম চাপুন।", a: [A.go("courses", "🎥 অনলাইন কোর্স দেখুন"), WA("💬 অনলাইন কোর্স নিয়ে জিজ্ঞেস করুন", "আসসালামু আলাইকুম, অনলাইন কোর্স সম্পর্কে জানতে চাই।")] };
  },
  recorded: () => ({ t: "ক্লাস মিস হলে চিন্তা নেই — রেকর্ডেড ক্লাসের ভিডিও অনলাইন ক্লাস অংশে শ্রেণি অনুযায়ী সাজানো আছে, যেকোনো সময় দেখতে পারবেন।", a: [A.go("classes", "▶ অনলাইন ক্লাস দেখুন")] }),
  teachers: () => ({ t: "আমাদের শিক্ষকগণ:\n" + (typeof MENTORS !== "undefined" ? MENTORS : []).map(m => `• ${m.name} — ${m.subject} (${m.degree}, ${m.exp})`).join("\n"), a: [A.go("about", "👨‍🏫 শিক্ষকদের দেখুন")] }),
  address: () => ({ t: "📍 ১০৬, খান জাহান আলী রোড, খুলনা (সুন্দরবন কলেজের বিপরীতে)।\n📞 ফোন/WhatsApp: " + phone() + (CONFIG.email ? "\n✉ " + CONFIG.email : ""), a: [A.tel(), WA("💬 WhatsApp-এ মেসেজ", "আসসালামু আলাইকুম।"), A.go("contact", "📍 যোগাযোগ অংশে যান")] }),
  routine: () => {
    const has = (typeof rt !== "undefined") && rt.items && rt.items.length;
    return { t: (has ? "ক্লাস রুটিন সাইটে টেবিল আকারে দেওয়া আছে। " : "ক্লাস রুটিন এখনো সাইটে দেওয়া হয়নি। ") + (signedIn() ? "সাইন ইন করা আছে — \"আমার পাতা\"-য় আপনার নিজের শ্রেণির রুটিন দেখতে পাবেন।" : "সাইন ইন করে প্রোফাইলে শ্রেণি দিলে \"আমার পাতা\"-য় শুধু আপনার শ্রেণির রুটিন দেখা যায়।"), a: [has ? A.go("routine", "🕒 রুটিন দেখুন") : WA("💬 রুটিন জানতে WhatsApp", "আসসালামু আলাইকুম, ক্লাসের রুটিন জানতে চাই।"), A.fn("mypage", "👤 আমার পাতা")] };
  },
  friday: () => ({ t: "🎓 সোপান ফ্রাইডে — প্রতি শুক্রবার সবার জন্য ফ্রি ক্লাস! ভর্তিকৃত হোন বা না হোন, যে কেউ অংশ নিতে পারবেন। সময় ও বিষয় নোটিশে জানানো হয়।", a: [A.go("notices", "📢 নোটিশ দেখুন"), WA("💬 ফ্রি ক্লাসের সময় জানুন", "আসসালামু আলাইকুম, সোপান ফ্রাইডের সময় জানতে চাই।")] }),
  exam: () => {
    const n = (typeof ex !== "undefined" && ex.exams) ? ex.exams.length : 0;
    return { t: "অনলাইন পরীক্ষা প্রথম থেকে দ্বাদশ ও NU ভর্তি প্রস্তুতির জন্য" + (n ? ` (এখন ${BN(n)}টি পরীক্ষা আছে)` : "") + "।\n১) পরীক্ষা অংশে নিজের শ্রেণি বাছুন\n২) পরীক্ষা বেছে \"শুরু করুন\" চাপুন — সময়সীমার মধ্যে নিজের টাইমারে দিন\n৩) জমার পর বা সময়সীমা শেষে সঠিক উত্তর ও ব্যাখ্যা দেখুন, লিডারবোর্ডে নিজের অবস্থান জানুন\nফ্রি পরীক্ষাও সাইন ইন ও মোবাইল নম্বর যাচাই (বিনামূল্যে) করে দিতে হয়; পেইড পরীক্ষায় আরও টোকেন লাগে (ভর্তিকৃতদের ফ্রি)।", a: [A.go("exams", "📝 পরীক্ষা দেখুন"), A.say("টোকেন কীভাবে কিনব?"), A.fn("signin", "🔑 সাইন ইন")] };
  },
  honor: () => ({ t: "🏅 সোপান সম্মাননায় অনলাইন ও অফলাইন পরীক্ষার সেরা ১০ জন এবং প্রতি মাসের শ্রেণিভিত্তিক সেরাদের নাম (শুধু প্রথম নাম ও শ্রেণি) দেখানো হয়।", a: [A.go("honor", "🏅 সোপান সম্মাননা দেখুন")] }),
  game: () => ({ t: "🎮 \"খেলে শেখো\" পাতায় পাঁচটি ছোট গেম আছে: সোপান বেয়ে ওঠো, দ্রুত হিসাব, শব্দ ধাঁধা, মেমোরি কার্ড ও আজকের চ্যালেঞ্জ। সাইন ইন লাগে না, স্কোর শুধু আপনার ফোনে থাকে।", a: [A.link("🎮 গেম খেলি", "games.html")] }),
  resource: () => ({ t: "রিসোর্স অংশে প্রথম থেকে দ্বাদশ ও NU-র PDF নোট, শিট ও প্রশ্নব্যাংক আছে। শ্রেণি ও বিষয় বেছে খুঁজুন। কিছু রিসোর্স সাইন ইন করলেই পাবেন, কিছু ভর্তিকৃতদের জন্য, আর কিছুতে টোকেন লাগে।", a: [A.go("resources", "📚 রিসোর্স দেখুন"), A.fn("signin", "🔑 সাইন ইন")] }),
  token: () => ({ t: "🪙 টোকেন দিয়ে পেইড পরীক্ষা ও রিসোর্স খোলা যায়। ১ টোকেন = ৳৫।\nকেনার নিয়ম: সাইন ইন → আমার পাতা → \"টোকেন কিনুন\" → বিকাশ/নগদে টাকা পাঠিয়ে TrxID ও নম্বর দিন → মালিক অনুমোদন দিলে টোকেন যোগ হবে।\nপেইড পরীক্ষা শুরুর সময় একবার টোকেন কাটে, পরে ফেরত হয় না। মোবাইল নম্বর যাচাই হলে কিছু উপহার টোকেন পাওয়া যায়। ভর্তিকৃতদের পেইড পরীক্ষা ও রিসোর্স ফ্রি।", a: [A.fn("mypage", "👤 আমার পাতা / টোকেন কিনুন"), A.say("কীভাবে সাইন ইন করব?")] }),
  signin: () => ({ t: "সাইট একদম ফ্রি দেখা যায়। পরীক্ষা দেওয়া, টোকেন, নিজের ফল ও রুটিনের জন্য সাইন ইন লাগে (পরীক্ষা, টোকেন ও রিসোর্সের আগে একবার বিনামূল্যে মোবাইল নম্বর যাচাইও লাগে): ওপরের \"সাইন ইন\" বোতাম → Google দিয়ে ঢুকুন → প্রথমবার নাম, মোবাইল ও শ্রেণি দিন (ছবি দেওয়া ঐচ্ছিক)।" + (signedIn() ? "\n\nআপনি এখন সাইন ইন করা আছেন।" : ""), a: [A.fn("signin", "🔑 এখনই সাইন ইন করুন"), A.fn("legal:help", "📘 ব্যবহারের নিয়ম")] }),
  mypage: () => ({ t: "আপনার ফি, বকেয়া, উপস্থিতি, অফলাইন পরীক্ষার ফল ও সোপান ধাপ শুধু আপনার নিজের \"আমার পাতা\"-য় দেখা যায় (ভর্তিকৃত শিক্ষার্থীদের জন্য)। উপস্থিতিতে \"দেরি\" উপস্থিত হিসেবেই গোনা হয়, আর যেদিন ক্লাস হয়নি সেদিন গণনায় আসে না। গোপনীয়তার জন্য আমি এসব তথ্য দেখতে পারি না। রোল বা তথ্য ভুল থাকলে WhatsApp-এ জানান।", a: [A.fn("mypage", "👤 আমার পাতা খুলুন"), WA("💬 তথ্য ঠিক করতে জানান", "আসসালামু আলাইকুম, আমার তথ্য নিয়ে একটি বিষয় জানতে চাই।")] }),
  photo: () => ({ t: "📸 ছবি থেকে MCQ প্র্যাকটিস: বইয়ের যেকোনো পৃষ্ঠার ছবি তুলে দিন (বা গ্যালারি থেকে বাছুন)। AI সেই পৃষ্ঠা পড়ে MCQ প্রশ্ন বানিয়ে দেবে, আপনি নিজে নিজে অনুশীলন করবেন।\nকীভাবে করবেন: ১) সাইন ইন করুন → ২) মেনু থেকে \"📸 ছবি থেকে প্র্যাকটিস\" খুলুন → ৩) শ্রেণি ও কঠিনতা বেছে পৃষ্ঠার পরিষ্কার ছবি দিন → ৪) প্রশ্নের সংখ্যা ঠিক করে সেট বানান → ৫) উত্তর দিন, শেষে সঠিক উত্তর ও ফল দেখুন।\n• প্রতিটি সেট আপনার নিজের নামে জমা থাকে, অন্য কেউ দেখতে পায় না। ছবি কোথাও জমা রাখা হয় না।\n• ভুল হওয়া প্রশ্নগুলো আবার অনুশীলনের জন্য \"🔁 ভুল\" বোতাম আছে।\n• দৈনিক সীমা আছে এবং ভর্তিকৃত নয় এমনদের টোকেন লাগতে পারে; কত বাকি তা পাতাতেই দেখায়।\n• পরিষ্কার আলোয়, কাত না করে এক পৃষ্ঠার ছবি তুললে সবচেয়ে ভালো প্রশ্ন হয়।", a: [A.link("📸 ছবি থেকে প্র্যাকটিস খুলুন", "practice.html"), A.fn("signin", "🔑 সাইন ইন"), A.say("টোকেন কীভাবে কিনব?")] }),
  focus: () => ({ t: "🧭 আমার ফোকাস: সাইন ইন করে \"আমার পাতা\" ও অনুশীলন অংশে নিজের জন্য পরের করণীয় দেখায় — কোন টপিকে দুর্বল, কোন প্রশ্ন আজ আবার ঝালাই করার সময় হয়েছে, আর আপনার টানা অনুশীলনের ধারা।\n• ঝালাই (স্পেসড রিভিউ): ভুল প্রশ্ন কয়েক দিন পরপর আবার সামনে আসে; ঠিক হতে থাকলে ব্যবধান বাড়ে (সর্বোচ্চ ৩০ দিন)।\n• ছবি থেকে বানানো সেটেও ভুল প্রশ্নগুলো আবার দিতে পারবেন।\nএসব তথ্য শুধু আপনিই দেখতে পান।", a: [A.fn("mypage", "👤 আমার পাতা"), A.link("📸 ছবি থেকে প্র্যাকটিস", "practice.html")] }),
  streak: () => ({ t: "🔥 টানা অনুশীলনের ধারা (স্ট্রিক): প্রতিদিন \"আজকের প্রশ্ন\" ঠিক-ভুল যাই হোক উত্তর দিলে, অনুশীলন করলে বা পরীক্ষা দিলে সেদিন গোনা হয়।\n• প্রতি ৭ দিন সক্রিয় থাকলে ১টি ❄️ ফ্রিজ জমে (সর্বোচ্চ ২টি); কোনো দিন বাদ গেলে ফ্রিজ ব্যবহার হয়ে ধারা বেঁচে যায়।\n• ৩, ৭, ১৪, ৩০, ৫০ ও ১০০ দিনে মাইলফলক দেখানো হয়।\n• সাইন ইন করে আজকের প্রশ্ন খুলুন, না হলে উত্তর দেওয়া যাবে না।", a: [A.go("exams", "📝 পরীক্ষা ও আজকের প্রশ্ন"), A.fn("signin", "🔑 সাইন ইন")] }),
  doubt: () => ({ t: "❓ ডাউট বক্স শুধু কোচিংয়ে ভর্তিকৃতদের জন্য। সাইন ইন করে \"আমার পাতা\" → \"ডাউট বক্স — শিক্ষককে প্রশ্ন করুন\" থেকে প্রশ্ন লিখুন; শিক্ষক উত্তর দিলে সেখানেই দেখবেন। অন্যরা WhatsApp-এ জিজ্ঞেস করতে পারেন।", a: [A.fn("mypage", "👤 আমার পাতা"), WA("💬 WhatsApp-এ প্রশ্ন", "আসসালামু আলাইকুম, একটি পড়ার বিষয়ে জানতে চাই।")] }),
  password: () => ({ t: "🔑 পাসওয়ার্ড:\n• ভুলে গেলে ও ইমেইল দিয়ে সাইন আপ করা থাকলে: সাইন ইন পাতায় \"পাসওয়ার্ড ভুলে গেছি\" চাপুন, ইমেইলে লিংক যাবে (Spam ফোল্ডারও দেখুন)।\n• শুধু মোবাইল নম্বর দিয়ে সাইন আপ করলে: WhatsApp-এ আমাদের জানান, আমরা নতুন পাসওয়ার্ড বসিয়ে দেব।\n• মনে থাকলে বদলাতে: সাইন ইন → আমার পাতা → \"পাসওয়ার্ড বদলান\"।\nতাই ভবিষ্যতের সুবিধার জন্য সাইন আপে ইমেইল দেওয়া ভালো।", a: [A.fn("signin", "🔑 সাইন ইন"), WA("💬 পাসওয়ার্ড রিসেটের জন্য জানান", "আসসালামু আলাইকুম, আমি পাসওয়ার্ড ভুলে গেছি। আমার নাম ও মোবাইল নম্বর: ")] }),
  noemail: () => ({ t: "সাইন আপে মোবাইল নম্বর বাধ্যতামূলক, ইমেইল ঐচ্ছিক — ইমেইল ছাড়াও মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে সাইন ইন করা যায়। তবে পাসওয়ার্ড ভুলে গেলে নিজে রিসেট করতে ইমেইল লাগে; ইমেইল না দিলে WhatsApp-এ জানাতে হবে।", a: [A.fn("signin", "🔑 সাইন আপ / সাইন ইন"), A.say("পাসওয়ার্ড ভুলে গেলে কী করব?")] }),
  notif: () => ({ t: "🔔 নোটিফিকেশন চালু করলে নতুন পরীক্ষা, নোটিশ ও আপডেটের খবর সরাসরি ফোনে আসে। সাইন ইন করে আমার পাতা থেকে \"নোটিফিকেশন চালু করুন\" চাপুন ও ব্রাউজারের অনুমতি দিন। বার্তায় কোনো ব্যক্তিগত তথ্য থাকে না; যেকোনো সময় বন্ধ করা যায়।", a: [A.fn("mypage", "👤 আমার পাতা"), A.fn("legal:install", "📲 ফোনে ইনস্টল")] }),
  step: () => ({ t: "🪜 সোপান ধাপ: নিজের শুরুর নম্বরের সঙ্গে প্রতি মাসের নম্বর মিলিয়ে ধাপ ঠিক হয় — শুরু → গতি → দৃঢ়তা → দক্ষ → শিখর। উন্নতি ১০%, ২০%, ৩০%, ৪০% হলে একেক ধাপ ওপরে ওঠা যায়, উপস্থিতি ৮০%-এর বেশি হলে বাড়তি ৫%। ভর্তিকৃতরা নিজের ধাপ \"আমার পাতা\"-য় দেখতে পান; ধাপ ওঠার জন্য ব্যাজ ও সনদ আছে।", a: [A.fn("mypage", "👤 আমার ধাপ দেখুন"), A.go("admission", "📝 ভর্তি হতে চাই")] }),
  notice: () => {
    const l = (typeof NOTICES !== "undefined" ? NOTICES : []).slice(0, 3);
    return { t: l.length ? "সাম্প্রতিক নোটিশ:\n" + l.map(n => `• ${n.title}${n.date ? " (" + n.date + ")" : ""}`).join("\n") : "এখন কোনো নতুন নোটিশ নেই।", a: [A.go("notices", "📢 সব নোটিশ দেখুন")] };
  },
  install: () => ({ t: "সাইটটি ফোনে অ্যাপের মতো ইনস্টল করা যায় — হোম স্ক্রিনে আইকন থেকে এক ট্যাপে খুলবে।", a: [A.fn("legal:install", "📲 ইনস্টলের নিয়ম")] }),
  demo: () => ({ t: "ভর্তির আগে ডেমো ক্লাসের বিষয়ে জানতে WhatsApp-এ মেসেজ করুন বা অফিসে যোগাযোগ করুন। আর প্রতি শুক্রবার সবার জন্য ফ্রি ক্লাস (সোপান ফ্রাইডে) তো আছেই!", a: [WA("💬 ডেমো ক্লাস সম্পর্কে জানুন", "আসসালামু আলাইকুম, ডেমো ক্লাস করতে চাই।"), A.say("সোপান ফ্রাইডে কী?")] }),
  classes: () => ({ t: "অনলাইন পরীক্ষা ও রিসোর্স প্রথম থেকে দ্বাদশ শ্রেণি এবং NU ভর্তি প্রস্তুতি — সবার জন্য, কোচিংয়ে ভর্তি না হলেও। কোচিংয়ের নিয়মিত ক্লাস এখন নবম-দশম, একাদশ-দ্বাদশ ও NU ভর্তি প্রস্তুতির।", a: [A.go("exams", "📝 পরীক্ষা"), A.go("resources", "📚 রিসোর্স"), A.go("programs", "🏫 কোচিংয়ের কোর্স")] }),
  human: () => ({ t: "অবশ্যই! সরাসরি কথা বলতে WhatsApp করুন বা কল দিন — আমরা সাহায্য করব।", a: [WA(), A.tel()] }),
  study: () => ({ t: "পড়াশোনার নির্দিষ্ট প্রশ্নের উত্তর বা সমাধান আমি দিতে পারি না — আমি শুধু সাইট ও কোচিং নিয়ে সাহায্য করি। 🙏 তবে অনুশীলনের জন্য অনলাইন পরীক্ষা ও রিসোর্সে ঢুকতে পারেন, প্রতি শুক্রবার ফ্রি ক্লাস আছে, আর শিক্ষকদের জিজ্ঞেস করতে চাইলে WhatsApp করুন।", a: [A.go("exams", "📝 অনুশীলনের পরীক্ষা"), A.go("resources", "📚 রিসোর্স"), WA("💬 শিক্ষকের সাহায্য চাই", "আসসালামু আলাইকুম, পড়াশোনার একটি বিষয়ে সাহায্য চাই।")] }),
  fallback: q => ({ t: "দুঃখিত, প্রশ্নটি ঠিক বুঝতে পারিনি। নিচের বিষয়গুলো থেকে বেছে নিন, অথবা সরাসরি WhatsApp-এ জিজ্ঞেস করুন — আপনার লেখা প্রশ্নটি সঙ্গে চলে যাবে।", a: [A.say("ভর্তি কীভাবে হবে?"), A.say("ফি কত?"), A.say("অনলাইন পরীক্ষা কীভাবে দেব?"), WA("💬 এই প্রশ্ন WhatsApp-এ পাঠান", "আসসালামু আলাইকুম, ওয়েবসাইটের সহায়কে এই প্রশ্নের উত্তর পাইনি: " + q)] })
};
const RE = {
  greet: () => ({ t: "Hello! I'm the Somoy Sopan assistant. Ask me about admission, fees, courses, online exams, tokens or contact details — and I'll take you straight to the right page.", a: [] }),
  about: () => ({ t: "Somoy Sopan is a coaching centre at 106 Khan Jahan Ali Road, Khulna, with classes for Class 9–10, Class 11–12 and NU admission prep. Online exams and PDF resources are open to every class from 1 to 12. Free class every Friday.", a: [A.go("programs", "📚 Courses")] }),
  admission: () => ({ t: "To apply, fill in the admission form (name, mobile, class, preferred batch) and we'll contact you. You can also message us on WhatsApp.", a: [A.go("admission", "📝 Admission form"), WA("💬 WhatsApp", "Hello, I want to get admitted.")] }),
  fee: () => ({ t: "Monthly fees: " + progs().filter(p => p.fee).map(p => `${p.title}: ${p.fee}`).join("; ") + ". Admission fee ৳500 (one-time). Contact us for NU/SSC/HSC fees.", a: [A.go("programs", "📚 Courses & fees"), WA("💬 Ask on WhatsApp", "Hello, I'd like to know about fees.")] }),
  address: () => ({ t: "106 Khan Jahan Ali Road, Khulna (opposite Sundarban College). Phone/WhatsApp: " + phone() + ".", a: [A.tel(), WA("💬 WhatsApp", "Hello.")] }),
  honor: () => ({ t: "Sopan Honour shows the top 10 of every online and offline exam and each month's best per class (first name and class only).", a: [A.go("honor", "🏅 Sopan Honour")] }),
  game: () => ({ t: "The \"Learn by Playing\" page has five short games: Climb the Steps, Quick Math, Word Puzzle, Memory Cards and the Daily Challenge. No sign-in needed; scores stay on your phone.", a: [A.link("🎮 Play", "games.html")] }),
  exam: () => ({ t: "Pick your class in the Exams section, choose an exam and start — you get your own timer. After submitting you can see correct answers and the leaderboard. Every exam needs sign-in and a one-time free mobile verification; paid exams also need tokens (1 token = ৳5; enrolled students are free).", a: [A.go("exams", "📝 Exams")] }),
  token: () => ({ t: "1 token = ৳5. Sign in → My Page → Buy tokens → send money by bKash/Nagad and enter the TrxID → tokens are added once approved. A paid exam uses tokens once at the start (no refund); enrolled students are free.", a: [A.fn("mypage", "👤 My Page")] }),
  signin: () => ({ t: "Use the Sign in button at the top (Google). On first sign-in add your name, mobile and class — a photo is optional.", a: [A.fn("signin", "🔑 Sign in")] }),
  photo: () => ({ t: "📸 Practice from a photo: take a photo of any book page (or pick one from the gallery) and AI makes MCQs from it for you to practise.\nSteps: sign in → open \"Practice from photo\" from the menu → pick class and difficulty, add a clear photo → choose how many questions → answer and review the correct answers.\nYour sets stay private to you and the photo is not stored. There is a daily limit, and non-enrolled students may need tokens. Wrong answers can be retried with the \"Wrong\" button.", a: [A.link("📸 Practice from photo", "practice.html"), A.fn("signin", "🔑 Sign in")] }),
  password: () => ({ t: "Forgot your password? If you signed up with an email, use \"Forgot password\" on the sign-in screen. If you signed up with only a mobile number, message us on WhatsApp and we will reset it. To change it, go to My Page → Change password.", a: [A.fn("signin", "🔑 Sign in"), WA("💬 WhatsApp", "Hello, I forgot my password. My name and mobile: ")] }),
  streak: () => ({ t: "🔥 Streak: answering the daily question, practising or taking an exam counts as an active day. Every 7 active days earns a ❄️ freeze (max 2) that saves your streak if you miss a day. Milestones at 3, 7, 14, 30, 50 and 100 days.", a: [A.go("exams", "📝 Exams")] }),
  friday: () => ({ t: "Sopan Friday — a free class for everyone every Friday, enrolled or not.", a: [A.go("notices", "📢 Notices")] }),
  human: () => ({ t: "Sure — message or call us directly.", a: [WA("💬 WhatsApp", "Hello."), A.tel()] }),
  fallback: q => ({ t: "Sorry, I couldn't understand that. Try one of these, or ask us directly on WhatsApp (your question will be included).", a: [A.say("How do I apply?"), A.say("What are the fees?"), WA("💬 Send this to WhatsApp", "Hello, the website assistant couldn't answer: " + q)] })
};

// ---- কীওয়ার্ড (bn = বাংলা/বাংলিশ, en = ইংরেজি) ----
const INTENTS = [
  ["human", ["মানুষের সাথে", "মানুষের সঙ্গে", "সরাসরি কথা", "কথা বলতে চাই", "অভিযোগ", "সমস্যা হচ্ছে", "কাস্টমার", "অপারেটর"], ["human", "agent", "complain", "speak to", "talk to"]],
  ["thanks", ["ধন্যবাদ", "থ্যাংক", "শুকরিয়া"], ["thanks", "thank you", "thx"]],
  ["password", ["পাসওয়ার্ড ভুল", "পাসওয়ার্ড রিসেট", "পাসওয়ার্ড বদল", "পাসওয়ার্ড হারি", "পাসওয়ার্ড মনে নেই", "পাসওয়ার্ড জানি না", "পাসওয়ার্ড ভুলে"], ["forgot password", "reset password", "change password", "lost password", "forgot my password"]],
  ["noemail", ["ইমেইল ছাড়া", "ইমেইল লাগ", "ইমেইল নেই", "জিমেইল নেই", "ইমেইল ছাড়াই", "মোবাইল নম্বর দিয়ে সাইন", "মোবাইল দিয়ে সাইন"], ["without email", "no email", "without an email", "only mobile"]],
  ["photo", ["ছবি থেকে", "ছবি তুল", "বইয়ের ছবি", "পৃষ্ঠার ছবি", "পাতার ছবি", "ছবি দিয়ে প্রশ্ন", "ছবি দিলে", "প্র্যাকটিস", "প্র্যাকটিস", "অনুশীলন কর", "এআই", "জেমিনি", "নিজে প্রশ্ন বানা"], ["photo", "picture", "image", "practice from", "ai question", "ai mcq", "gemini"]],
  ["focus", ["ফোকাস", "দুর্বল", "ঝালাই", "রিভিউ", "স্পেসড", "আবার দেখা", "কোথায় দুর্বল"], ["focus", "weak topic", "weak area", "spaced", "review mistakes"]],
  ["streak", ["স্ট্রিক", "টানা", "ফ্রিজ", "মাইলফলক", "আজকের প্রশ্ন", "দৈনিক প্রশ্ন", "প্রতিদিনের প্রশ্ন", "প্রতিদিন প্রশ্ন"], ["streak", "freeze", "daily question", "milestone"]],
  ["doubt", ["ডাউট", "শিক্ষককে প্রশ্ন", "প্রশ্ন করতে চাই", "সন্দেহ"], ["doubt box", "ask teacher", "ask a doubt"]],
  ["notif", ["নোটিফিকেশন", "বিজ্ঞপ্তি", "ফোনে খবর", "পুশ"], ["notification", "notifications", "push"]],
  ["token", ["টোকেন", "বিকাশ", "নগদ", "trx", "পেমেন্ট", "টাকা পাঠ", "কিনব", "কিনতে"], ["token", "bkash", "nagad", "payment", "buy"]],
  ["mypage", ["আমার পাতা", "বকেয়া", "উপস্থিতি", "আমার ফি", "আমার ফল", "আমার রোল", "রোল নম্বর", "প্রোফাইল", "আমার তথ্য", "ছবি দিত", "ছবি বদল"], ["my page", "attendance", "my fee", "my result", "profile", "dues"]],
  ["step", ["ধাপ", "ব্যাজ", "সনদ", "সার্টিফিকেট", "শিখর"], ["badge", "certificate", "step system"]],
  ["signin", ["সাইন ইন", "সাইন আপ", "লগইন", "লগ ইন", "একাউন্ট", "অ্যাকাউন্ট", "পাসওয়ার্ড", "গুগল দিয়ে", "নিবন্ধন"], ["sign in", "signin", "sign up", "signup", "login", "log in", "account", "password", "register"]],
  ["friday", ["শুক্রবার", "ফ্রাইডে", "ফ্রি ক্লাস"], ["friday", "free class"]],
  ["onlineCourse", ["অনলাইন কোর্স", "অনলাইনে ভর্তি", "ঘরে বসে কোর্স", "অনলাইন ব্যাচ"], ["online course", "online batch"]],
  ["recorded", ["রেকর্ডেড", "ভিডিও", "ইউটিউব", "মিস হলে", "মিস হয়ে", "অনলাইন ক্লাস"], ["recorded", "video", "youtube", "missed class"]],
  ["game", ["গেম", "গেমস", "খেলা", "খেলতে", "খেলি", "ধাঁধা", "মেমোরি কার্ড"], ["game", "games", "play", "puzzle", "fun"]],
  ["honor", ["সম্মাননা", "কৃতিত্ব", "সেরা শিক্ষার্থী", "টপার", "মেধাবী", "সেরা ১০", "সেরা দশ"], ["honor", "honour", "topper", "toppers", "top students", "achievers", "top 10"]],
  ["exam", ["পরীক্ষা", "কুইজ", "মডেল টেস্ট", "লিডারবোর্ড", "এমসিকিউ", "mcq", "porikkha", "poriksha"], ["exam", "quiz", "test", "leaderboard", "mcq"]],
  ["resource", ["রিসোর্স", "পিডিএফ", "pdf", "নোট", "শিট", "প্রশ্নব্যাংক", "প্রশ্নব্যাঙ্ক", "বই"], ["resource", "notes", "pdf", "sheet", "question bank"]],
  ["routine", ["রুটিন", "সময়সূচি", "কখন ক্লাস", "ক্লাসের সময়", "কয়টায়", "কয়টা", "কোন দিন"], ["routine", "schedule", "timing", "class time"]],
  ["teachers", ["শিক্ষক", "স্যার", "ম্যাডাম", "মেন্টর", "গালিব", "সজীব", "তাশরিফ", "shikkhok"], ["teacher", "mentor", "faculty", "instructor"]],
  ["fee", ["ফি", "বেতন", "খরচ", "কত টাকা", "মাসিক", "fee", "টাকা লাগ"], ["fee", "fees", "cost", "price", "tuition", "how much"]],
  ["admission", ["ভর্তি", "আবেদন", "ভর্তির", "rejistration", "vorti", "bhorti", "enroll"], ["admission", "admit", "apply", "enroll", "join"]],
  ["address", ["ঠিকানা", "কোথায়", "লোকেশন", "ফোন", "মোবাইল নম্বর", "নম্বর", "যোগাযোগ", "কল", "হোয়াটসঅ্যাপ", "ইমেইল", "ইমেল", "ফেসবুক", "thikana", "kothay"], ["address", "location", "where", "phone", "contact", "call", "whatsapp", "email", "facebook", "number"]],
  ["notice", ["নোটিশ", "ঘোষণা", "খবর", "আপডেট"], ["notice", "news", "update", "announcement"]],
  ["install", ["ইনস্টল", "অ্যাপ", "অ্যাপস"], ["install", "app"]],
  ["demo", ["ডেমো", "ট্রায়াল", "ট্রায়েল"], ["demo", "trial"]],
  ["classes", ["কোন শ্রেণি", "কোন ক্লাসের", "প্রথম শ্রেণি", "তৃতীয়", "চতুর্থ", "পঞ্চম", "ষষ্ঠ", "সপ্তম", "অষ্টম", "ছোট ক্লাস"], ["which class", "primary", "all classes"]],
  ["courses", ["কোর্স", "ব্যাচ", "কী কী পড়া", "কি কি পড়া", "কী কী আছে", "ক্লাস আছে"], ["course", "courses", "batch", "program", "programme"]],
  ["about", ["সম্পর্কে", "পরিচয়", "কোচিং কেমন", "কী করে", "কি করে", "কেমন কোচিং"], ["about", "who are you", "what is this", "what do you"]],
  ["greet", ["হ্যালো", "হাই", "আসসালামু", "আসসালামুআলাইকুম", "সালাম", "নমস্কার", "শুভ"], ["hello", "hi", "hey", "salam", "assalam", "good morning", "good evening"]]
];
const PROG_KEY = [["cmowts", ["mowts", "মাউটস", "কারিগরি", "এমওডব্লিউটিএস"]], ["chec", ["অনার্স অর্থনীতি", "honors economics", "honor's economics", "honours economics", "অর্থনীতি বিভাগ"]], ["chce", ["কম্পালসারি", "compulsory"]], ["c1112", ["একাদশ", "দ্বাদশ", "১১", "১২", "11", "12", "এইচএসসি", "hsc"]], ["c910", ["নবম", "দশম", "9", "10", "এসএসসি", "ssc"]], ["cnu", ["nu", "এনইউ", "অনার্স", "স্নাতক", "honours", "honors"]]];
const STUDY = /(সমাধান|ব্যাখ্যা|অংক|অঙ্ক|প্রমাণ|সূত্র|solve|equation|grammar|translate|essay|অনুবাদ|রচনা|প্যারাগ্রাফ|[0-9]\s*[+\-*/×÷=^]\s*[0-9]|করে দাও|বুঝিয়ে দাও)/i;
const hit = (t, kw) => t.includes(kw) || (/^[a-z ]+$/.test(kw) && new RegExp("(^| )" + kw.replace(/ /g, " ") + "( |$)").test(t));

function answer(raw) {
  const t = norm(raw), isBn = hasBn(raw);
  if (!t) return null;
  // কোর্স-নির্দিষ্ট প্রশ্ন (কোর্স/ক্লাস/ব্যাচ শব্দ থাকলে)
  const asksCourse = /(কোর্স|ব্যাচ|ক্লাস|শ্রেণি|course|batch|class|about|কেমন|বিস্তারিত|জানতে)/.test(t);
  let best = null, score = 0;
  INTENTS.forEach(([id, bn, en], i) => {
    let s = 0, viaEn = false;
    bn.forEach(k => { if (hit(t, k)) s += k.length + 2; });
    if (!isBn) en.forEach(k => { if (hit(t, k)) { s += k.length + 2; viaEn = true; } });
    if (id === "greet" && t.length > 25) s = 0;
    if (s > score) { score = s; best = { id, en: !isBn && viaEn }; }
  });
  if (STUDY.test(raw) && (!best || score < 8)) return R.study();
  {
    const fin = /(ফাইনাল|final|টেস্ট পরীক্ষা|প্রস্তুতি)/.test(t);
    let pk = null;
    if (fin && /(এসএসসি|ssc)/.test(t)) pk = "cssc"; else if (fin && /(এইচএসসি|hsc)/.test(t)) pk = "chsc";
    else { const m = PROG_KEY.find(([, ks]) => ks.some(k => hit(t, k))); if (m) pk = m[0]; }
    if (pk && progs().some(x => x.id === pk) && (!best || ["courses", "admission", "fee", "about"].includes(best.id) || (["cmowts", "chce", "chec"].includes(pk) && !["human", "thanks", "token", "mypage"].includes(best.id)))) {
      const r = R.course(pk);
      if (best && best.id === "admission") r.a.unshift(A.go("admission", "📝 ভর্তির ফরমে যান"));
      return r;
    }
  }
  if (best) {
    const f = (best.en && RE[best.id]) ? RE[best.id] : R[best.id];
    if (f) return f(raw);
  }
  // FAQ থেকে খোঁজা
  const faqs = typeof FAQS !== "undefined" ? FAQS : [];
  const words = t.split(" ").filter(w => w.length > 1);
  let fb = null, fs = 0;
  faqs.forEach(f => { const h = norm(f.q + " " + f.a); const s = words.filter(w => h.includes(w)).length; if (s > fs) { fs = s; fb = f; } });
  if (fb && fs >= 2) return { t: fb.a, a: [WA("💬 আরও জানতে WhatsApp", "আসসালামু আলাইকুম, " + fb.q)] };
  if (STUDY.test(raw)) return R.study();
  return (!isBn && /^[a-z0-9\s?.,!']+$/i.test(raw) ? RE.fallback : R.fallback)(raw);
}

// ---- বোতামের কাজ ----
function doAction(a) {
  if (a.t === "say") return send(a.q);
  if (a.t === "wa") return window.open(waUrl(a.msg), "_blank", "noopener");
  if (a.t === "tel") return (location.href = "tel:" + phone());
  if (a.t === "link") return /^https?:/.test(a.href) ? window.open(a.href, "_blank", "noopener") : (location.href = a.href);
  if (a.t === "go") {
    closeBot();
    const el = document.getElementById(a.id);
    if (el && el.closest(".pg-off") && typeof PAGE_OF !== "undefined" && PAGE_OF[a.id]) { location.href = PAGE_OF[a.id] + (a.id === "home" ? "" : "#" + a.id); return; }
    if (!el || el.classList.contains("hidden")) { addBot({ t: "এই অংশটি এখন সাইটে নেই। WhatsApp-এ জিজ্ঞেস করলে আমরা সাহায্য করব।", a: [WA()] }); openBot(); return; }
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return;
  }
  if (a.t === "fn") {
    closeBot();
    if (a.fn === "mypage") { if (typeof exMyPage === "function") return signedIn() ? exMyPage() : exAuth("in", "", null); }
    else if (a.fn === "signin") { if (signedIn() && typeof exMyPage === "function") return exMyPage(); if (typeof exAuth === "function") return exAuth("in", "", null); }
    else if (a.fn.startsWith("legal:")) { const b = document.querySelector(`[data-legal="${a.fn.slice(6)}"]`); if (b) b.click(); }
  }
}


// ---- সাইন ইন করা শিক্ষার্থীর নিজের হিসাব (শুধু নিজের তথ্য; সার্ভার সাইন-ইন টোকেন দেখে দেয়) ----
async function pApi(action) {
  const q = new URLSearchParams({ action: action, _: Date.now() });
  if (signedIn()) { try { q.set("idt", await au.user.getIdToken()); } catch (e) {} }
  const r = await fetch(CONFIG.examApi + "?" + q.toString(), { cache: "no-store" });
  return r.json();
}
const needSignin = () => ({ t: "এই তথ্য আপনার নিজের অ্যাকাউন্টের, তাই আগে সাইন ইন করতে হবে।", a: [A.fn("signin", "🔑 সাইন ইন করুন")] });
const notEnrolled = () => ({ t: "ফি, উপস্থিতি ও রুটিনের হিসাব শুধু আমাদের কোচিংয়ে ভর্তি হওয়া শিক্ষার্থীদের জন্য। আপনার অ্যাকাউন্টে রোল/আইডি যুক্ত না থাকলে WhatsApp-এ জানান।", a: [WA("💬 WhatsApp", "আসসালামু আলাইকুম, আমার অ্যাকাউন্টে আমার রোল/ব্যাচ যুক্ত করে দিন।")] });
const dstr = ms => new Date(+ms + 6 * 36e5).toISOString().slice(0, 16).replace("T", " ");
const ST_ICON = { live: "🔴 চলছে", upcoming: "⏳ শীঘ্রই", ended: "✔ শেষ" };
const PERS = [
  ["newexam", /(নতুন|সর্বশেষ|লেটেস্ট|latest|new|upcoming).{0,15}(পরীক্ষা|exam|কুইজ)|(পরীক্ষা|exam).{0,15}(নতুন|সর্বশেষ|latest|new)|কোন পরীক্ষা (আছে|চলছে)|আজকের পরীক্ষা|চলমান পরীক্ষা|পরীক্ষার তালিকা|exam list/i, false, async () => {
    const d = await pApi("list"); if (!d.ok) throw 0;
    const num = x => parseInt(String(x.id).replace(/\D/g, ""), 10) || 0;
    let ls = d.exams.filter(x => x.status !== "ended"); if (!ls.length) ls = d.exams.slice();
    ls.sort((a, b) => num(b) - num(a)); ls = ls.slice(0, 6);
    if (!ls.length) return { t: "এই মুহূর্তে কোনো পরীক্ষা নেই। নতুন পরীক্ষা যোগ হলে এখানে ও নোটিশে জানানো হবে।", a: [A.go("notices", "📢 নোটিশ")] };
    return { t: "📝 সর্বশেষ যুক্ত পরীক্ষা:\n" + ls.map((x, i) => `${BN(i + 1)}. ${x.title} — ${ST_ICON[x.status] || ""}${x.status === "upcoming" ? " (শুরু " + BN(dstr(x.start)) + ")" : x.status === "live" ? " (শেষ " + BN(dstr(x.end)) + ")" : ""}${x.paid && x.fee ? " • 🪙" + BN(x.fee) : ""}`).join("\n"), a: [A.go("exams", "📝 পরীক্ষার পাতায় যান")] };
  }],
  ["tokens", /(আমার|my).{0,8}(টোকেন|token)|টোকেন.{0,12}(আছে|ব্যালেন্স|বাকি)|token balance|how many tokens (do )?i/i, true, async () => {
    const d = await pApi("me"); if (!d.ok) throw 0;
    return { t: "🪙 আপনার বর্তমান টোকেন: " + BN(d.tokens || 0) + "টি।\n(১ টোকেন = ৳" + BN((d.tk && d.tk.price) || 5) + "; পেইড পরীক্ষা/রিসোর্সে একবার ব্যবহার হয়।)", a: [A.fn("mypage", "👤 টোকেন কিনুন / আমার পাতা")] };
  }],
  ["results", /(আমার|আমি|my).{0,12}(ফল|রেজাল্ট|র.?্যাংক|র্যাংক|নম্বর|স্কোর|result|rank|score)/i, true, async () => {
    const d = await pApi("me"); if (!d.ok) throw 0;
    const h = (d.history || []).slice(0, 5);
    if (!h.length) return { t: "আপনি এখনো কোনো অনলাইন পরীক্ষা দেননি।", a: [A.go("exams", "📝 পরীক্ষা দিন")] };
    return { t: "📊 আপনার সাম্প্রতিক ফল:\n" + h.map(x => `• ${x.title}: ${BN(x.score)}/${BN(x.total)} — র‍্যাংক ${BN(x.rank)}/${BN(x.of)}`).join("\n"), a: [A.fn("mypage", "👤 পুরো ইতিহাস দেখুন")] };
  }],
  ["fees", /(বকেয়া|ফি.{0,8}বাকি|বাকি.{0,8}ফি|(আমার|my).{0,8}(ফি|বেতন|fee)|my dues?|fee due)/i, true, async () => {
    const d = await pApi("private"); if (!d.ok) throw 0; if (!d.eligible) return notEnrolled();
    const f = d.fees, last = (f.rows || []).slice(0, 3);
    return { t: `💰 ফি-র হিসাব (রোল ${BN(d.roll || "")}):\nমোট ধার্য: ৳${BN(f.due)} • জমা: ৳${BN(f.paid)}\n` + (f.balance > 0 ? "বকেয়া: ৳" + BN(f.balance) : "বকেয়া নেই ✅") + (last.length ? "\n\nসাম্প্রতিক:\n" + last.map(r => `• ${r.month}: ধার্য ৳${BN(r.due)}, জমা ৳${BN(r.paid)}`).join("\n") : ""), a: [A.fn("mypage", "👤 আমার পাতা")] };
  }],
  ["att", /(উপস্থিতি|হাজিরা|attendance|কতদিন (আসি|অনুপস্থিত)|absent)/i, true, async () => {
    const d = await pApi("private"); if (!d.ok) throw 0; if (!d.eligible) return notEnrolled();
    const a = d.att, m = (a.months || [])[0];
    return { t: `📅 উপস্থিতি: মোট ${BN(a.total)} ক্লাসের মধ্যে ${BN(a.present)}টিতে উপস্থিত, ${BN(a.absent)}টিতে অনুপস্থিত` + (a.pct != null ? " (" + BN(a.pct) + "%)" : "") + "।" + (m ? `\n\n${m.label}: উপস্থিত ${BN(m.present)}/${BN(m.total)}` + (m.absentDays.length ? "\nঅনুপস্থিত: " + m.absentDays.map(x => BN(x.slice(8))).join(", ") + " তারিখ" : "") + ((m.leaveDays || []).length ? "\nছুটিতে ছিল: " + m.leaveDays.map(x => BN(x.slice(8))).join(", ") + " তারিখ" : "") : ""), a: [A.fn("mypage", "👤 আমার পাতা")] };
  }],
  ["routine", /(আমার|my).{0,8}(রুটিন|ক্লাস)|আজকের ক্লাস|কালকের ক্লাস|আজ কোন ক্লাস|today.{0,8}class|my routine|my schedule/i, true, async () => {
    const d = await pApi("routine"); if (!d.ok) throw 0;
    const bd = new Date(Date.now() + 6 * 36e5), dow = bd.getUTCDay();
    const tom = (dow + 1) % 7, ask = /কাল|tomorrow/i;
    return { t: "", _build: q => {
      const day = ask.test(q) ? tom : dow, names = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
      const ls = (d.items || []).filter(x => (x.days || []).indexOf(day) >= 0);
      return { t: "🗓️ " + (ask.test(q) ? "আগামীকাল" : "আজ") + " (" + names[day] + ") আপনার ক্লাস:\n" + (ls.length ? ls.map(x => `• ${x.time ? x.time + " — " : ""}${x.subject || ""}${x.batch ? " (" + x.batch + ")" : ""}`).join("\n") : "এই দিনে কোনো ক্লাস নেই।"), a: [A.link("🗓️ পুরো রুটিন", "routine.html")] };
    } };
  }]
];
async function personal(q) {
  for (const [, re, needAuth, fn] of PERS) {
    if (!re.test(q)) continue;
    if (needAuth && !signedIn()) return needSignin();
    try { const r = await fn(); return r._build ? r._build(q) : r; }
    catch (e) { return { t: "এখন তথ্য আনতে পারছি না, একটু পরে আবার চেষ্টা করুন।", a: [WA("💬 WhatsApp", "আসসালামু আলাইকুম, ওয়েবসাইটে আমার তথ্য দেখতে সমস্যা হচ্ছে।")] }; }
  }
  return null;
}

// ---- UI ----
let acts = [];
function bubble(html, me) {
  const d = document.createElement("div");
  d.className = "flex " + (me ? "justify-end" : "justify-start");
  d.innerHTML = `<div class="max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[15px] leading-relaxed whitespace-pre-line ${me ? "bg-brand-700 text-white rounded-br-sm" : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm"}">${html}</div>`;
  log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
function addBot(r) {
  const d = bubble(E(r.t), false);
  if (r.a && r.a.length) {
    const wrap = document.createElement("div"); wrap.className = "mt-2 grid gap-1.5 whitespace-normal";
    r.a.forEach(a => { const i = acts.push(a) - 1; const b = document.createElement("button"); b.type = "button"; b.dataset.i = i; b.className = "text-left text-sm px-3 py-2 rounded-xl border border-brand-200 bg-brand-50 text-brand-800 font-medium hover:bg-brand-100"; b.textContent = a.label; wrap.appendChild(b); });
    d.firstChild.appendChild(wrap);
  }
}
function setChips(list) {
  chips.innerHTML = "";
  list.forEach(q => { const b = document.createElement("button"); b.type = "button"; b.className = "shrink-0 text-sm px-3 py-1.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 whitespace-nowrap"; b.textContent = q; b.addEventListener("click", () => send(q)); chips.appendChild(b); });
}
let busy = false;
function send(q) {
  q = String(q || "").trim().slice(0, 200); if (!q || busy) return;
  bubble(E(q), true); inp.value = "";
  busy = true;
  const typing = bubble('<span class="inline-flex gap-1"><i class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></i><i class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay:.15s"></i><i class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay:.3s"></i></span>', false);
  personal(q).then(pr => new Promise(res => setTimeout(() => res(pr), 250))).catch(() => null).then(pr => { typing.remove(); let r = pr; if (!r) { try { r = answer(q); } catch (e) { r = R.fallback(q); } } if (r) addBot(r); busy = false; });
}
function reset() { log.innerHTML = ""; acts = []; addBot(R.greet()); setChips(["নতুন পরীক্ষা কী কী?", "আমার টোকেন কত?", "আমার বকেয়া কত?", "ভর্তি কীভাবে হবে?", "ফি কত?", "অনলাইন পরীক্ষা কীভাবে দেব?", "টোকেন কীভাবে কিনব?", "সোপান ফ্রাইডে কী?", "ঠিকানা ও ফোন নম্বর", "অনলাইন কোর্স আছে?"]); }
function openBot() { panel.classList.remove("hidden"); $b("botBtn").setAttribute("aria-expanded", "true"); $b("botBtn").classList.add("hidden"); if (!log.children.length) reset(); setTimeout(() => inp.focus(), 50); }
function closeBot() { panel.classList.add("hidden"); $b("botBtn").setAttribute("aria-expanded", "false"); $b("botBtn").classList.remove("hidden"); }
$b("botBtn").addEventListener("click", openBot);
$b("botX").addEventListener("click", closeBot);
$b("botReset").addEventListener("click", reset);
$b("botForm").addEventListener("submit", e => { e.preventDefault(); send(inp.value); });
log.addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b && acts[+b.dataset.i]) doAction(acts[+b.dataset.i]); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.classList.contains("hidden")) closeBot(); });
window.__bot = { answer };   // পরীক্ষার জন্য
} catch (err) { const b = document.getElementById("botBtn"); if (b) b.classList.add("hidden"); }
})();
