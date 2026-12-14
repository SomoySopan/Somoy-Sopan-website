/* সময় সোপান — ডার্ক / লাইট মোড (সব পেজে, এডমিন ও শিক্ষক পোর্টালসহ)। পছন্দ ফোনে মনে থাকে।
   মোড: auto (ফোনের সেটিং) → dark → light → auto … */
(function () {
  "use strict";
  var KEY = "ss_theme", root = document.documentElement;
  function get() { try { var v = localStorage.getItem(KEY); return v === "dark" || v === "light" ? v : "auto"; } catch (e) { return "auto"; } }
  function set(v) { try { if (v === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (e) {} }
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark(m) { return m === "dark" || (m === "auto" && !!(mq && mq.matches)); }
  function apply() {
    var m = get(), d = isDark(m);
    root.classList.toggle("dark", d);
    root.setAttribute("data-theme", m);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) { if (!tc.getAttribute("data-orig")) tc.setAttribute("data-orig", tc.getAttribute("content") || ""); tc.setAttribute("content", d ? "#0b1220" : tc.getAttribute("data-orig")); }
    var b = document.getElementById("ssTheme");
    if (b) { b.textContent = m === "auto" ? "🌓" : m === "dark" ? "🌙" : "☀️"; b.title = b.ariaLabel = m === "auto" ? "স্বয়ংক্রিয় (ফোনের সেটিং)" : m === "dark" ? "ডার্ক মোড" : "লাইট মোড"; }
  }
  apply();
  if (mq && mq.addEventListener) mq.addEventListener("change", apply);
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });

  var css = document.createElement("style");
  css.id = "ssThemeCss";
  css.textContent = [
    "#ssTheme{position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 140px);z-index:60;width:40px;height:40px;border-radius:50%;border:1px solid rgba(100,116,139,.35);background:rgba(255,255,255,.95);box-shadow:0 2px 8px rgba(0,0,0,.18);font-size:19px;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0;color:#1e293b}",
    "#ssThemeTip{position:fixed;left:60px;bottom:calc(env(safe-area-inset-bottom,0px) + 148px);z-index:60;background:#0b1220;color:#fff;border-radius:999px;padding:5px 12px;font-size:13px;opacity:0;pointer-events:none;transition:opacity .2s}",
    "html.dark #ssTheme{background:rgba(17,26,46,.95);color:#e5e9f5;border-color:#34415f}",
    "html.dark #ssThemeTip{background:#e5e9f5;color:#0b1220}",
    "@media print{#ssTheme,#ssThemeTip{display:none}}",
    /* ---- ডার্ক পালেট ---- */
    "html.dark{color-scheme:dark;--ink:#e5e9f5;--mut:#a3aec6;--line:#2a3654;--bg:#0b1220}",
    "html.dark body{background:#0b1220!important;color:#e5e9f5}",
    "html.dark input,html.dark select,html.dark textarea{background-color:#0f172a!important;color:#e5e9f5!important;border-color:#34415f!important}",
    "html.dark input::placeholder,html.dark textarea::placeholder{color:#7b87a3!important}",
    "html.dark input[type=checkbox],html.dark input[type=radio]{background-color:initial!important}",
    /* পটভূমি */
    "html.dark .bg-white,html.dark .hover\\:bg-white:hover{background-color:#111a2e!important}",
    "html.dark .bg-white\\/95,html.dark .bg-white\\/90,html.dark .bg-white\\/80{background-color:rgba(17,26,46,.95)!important}",
    "html.dark .bg-slate-50,html.dark .hover\\:bg-slate-50:hover,html.dark .odd\\:bg-slate-50:nth-child(odd){background-color:#0f172a!important}",
    "html.dark .bg-slate-100,html.dark .hover\\:bg-slate-100:hover{background-color:#1b2540!important}",
    "html.dark .bg-slate-200,html.dark .hover\\:bg-slate-200:hover{background-color:#263250!important}",
    "html.dark .bg-slate-300{background-color:#34415f!important}",
    "html.dark .bg-brand-50,html.dark .hover\\:bg-brand-50:hover{background-color:#16213f!important}",
    "html.dark .bg-brand-100,html.dark .hover\\:bg-brand-100:hover{background-color:#1d2a52!important}",
    "html.dark .bg-amber-50{background-color:#2b2310!important}html.dark .bg-amber-100{background-color:#3a2e10!important}",
    "html.dark .bg-red-50{background-color:#2d1517!important}html.dark .bg-red-100{background-color:#3b1a1d!important}",
    "html.dark .bg-emerald-50{background-color:#0f2a20!important}html.dark .bg-emerald-100{background-color:#12382a!important}",
    "html.dark .bg-sky-50{background-color:#0f2535!important}html.dark .bg-sky-100{background-color:#123349!important}",
    "html.dark .bg-violet-50{background-color:#1f1a3a!important}html.dark .bg-violet-100{background-color:#2a2350!important}",
    "html.dark .bg-yellow-50{background-color:#2b2310!important}html.dark .bg-yellow-100{background-color:#3a2e10!important}",
    "html.dark .from-brand-50{--tw-gradient-from:#16213f var(--tw-gradient-from-position)!important}html.dark .to-white{--tw-gradient-to:#111a2e var(--tw-gradient-to-position)!important}html.dark .from-white{--tw-gradient-from:#111a2e var(--tw-gradient-from-position)!important}html.dark .to-brand-50{--tw-gradient-to:#16213f var(--tw-gradient-to-position)!important}",
    /* লেখা */
    "html.dark .text-slate-900,html.dark .text-slate-800{color:#e5e9f5!important}",
    "html.dark .text-slate-700{color:#ccd4e6!important}html.dark .text-slate-600{color:#b6c0d6!important}",
    "html.dark .text-slate-500{color:#a3aec6!important}html.dark .text-slate-400{color:#8b97b1!important}html.dark .text-slate-300{color:#7b87a3!important}",
    "html.dark .text-brand-900,html.dark .text-brand-800{color:#c7d2fe!important}html.dark .text-brand-700,html.dark .text-brand-600{color:#a5b4fc!important}",
    "html.dark .hover\\:text-brand-700:hover{color:#c7d2fe!important}",
    "html.dark .text-red-600,html.dark .text-red-700,html.dark .text-red-800,html.dark .text-red-900{color:#fca5a5!important}",
    "html.dark .text-emerald-600,html.dark .text-emerald-700,html.dark .text-emerald-800,html.dark .text-emerald-900{color:#6ee7b7!important}",
    "html.dark .text-amber-600,html.dark .text-amber-700,html.dark .text-amber-800,html.dark .text-amber-900{color:#fcd34d!important}",
    "html.dark .text-yellow-700,html.dark .text-yellow-800{color:#fcd34d!important}",
    "html.dark .text-violet-600,html.dark .text-violet-700,html.dark .text-violet-800{color:#c4b5fd!important}",
    "html.dark .text-sky-700,html.dark .text-sky-800,html.dark .text-sky-900{color:#7dd3fc!important}",
    "html.dark .text-gold-600{color:#f0b000!important}",
    /* বর্ডার */
    "html.dark .border-slate-100,html.dark .border-slate-200,html.dark .divide-slate-100>*+*,html.dark .divide-slate-200>*+*{border-color:#24304a!important}",
    "html.dark .border-slate-300{border-color:#34415f!important}",
    "html.dark .border-brand-100,html.dark .border-brand-200,html.dark .border-brand-300{border-color:#2b3a6b!important}",
    "html.dark .border-amber-200,html.dark .border-amber-300{border-color:#5a4616!important}",
    "html.dark .border-red-200,html.dark .border-red-300,html.dark .border-red-400{border-color:#6b2a2e!important}",
    "html.dark .border-emerald-200,html.dark .border-emerald-300{border-color:#1f5a45!important}",
    "html.dark .border-sky-200{border-color:#1f4a66!important}",
    "html.dark .shadow-sm,html.dark .shadow,html.dark .shadow-md,html.dark .shadow-lg{--tw-shadow-color:rgba(0,0,0,.5)}",
    "html.dark .placeholder-slate-400::placeholder{color:#7b87a3}",
    /* টেবিল ও কোড */
    "html.dark table,html.dark th,html.dark td{border-color:#24304a}",
    "html.dark hr{border-color:#24304a}",
    /* ছবি আগের মতোই থাকবে (কোনো ফিল্টার নেই); সাদা-পটভূমির লোগো পাশে হালকা ফ্রেম */
    "html.dark header img[src*=icon],html.dark .hd img{background:#fff;border-radius:8px}",
    /* ---- games.html ---- */
    "html.dark header,html.dark .stat div,html.dark .g,html.dark .card,html.dark .btn.ghost,html.dark .opt,html.dark .c .bk,html.dark .seg button,html.dark .ttt button,html.dark .score div,html.dark .promo button{background:#111a2e}",
    "html.dark .btn.ghost{color:#c7d2fe;border-color:#34415f}",
    "html.dark .g .bx,html.dark .tag,html.dark .note,html.dark .slot.f,html.dark .seg button.on{background:#1d2a52;color:#c7d2fe}",
    "html.dark .g b,html.dark .hd b,html.dark h1,html.dark h2,html.dark h3,html.dark .big .n,html.dark .timer,html.dark .eq,html.dark .stat b,html.dark .score b,html.dark .slot,html.dark .c .bk,html.dark .cst,html.dark .stairs .me{color:#c7d2fe}",
    "html.dark .hero h1{color:#fff}html.dark .hd a.back{color:#a5b4fc}",
    "html.dark .g.today .bx{background:#3a2e10;color:#fcd34d}html.dark .g em{background:#3a2e10;color:#fcd34d}",
    "html.dark .opt.ok,html.dark .c.m .bk{background:#0f2a20;color:#86efac}html.dark .opt.no{background:#2d1517;color:#fca5a5}",
    "html.dark .bar{background:#263250}html.dark .stairs .st{background:#263250}html.dark .slot{border-color:#34415f}html.dark .slot.hint{background:#3a2e10}",
    "html.dark .c .bk{border-color:#34415f}html.dark .ttt button{box-shadow:inset 0 0 0 2px #34415f}html.dark .ttt button.win{background:#0f2a20}",
    "html.dark .ttt button.X{color:#93a4ff}",
    "html.dark .seg button{color:#e5e9f5;border-color:#34415f}html.dark .seg button.on{border-color:#7c8cff}",
    /* ---- ঘড়ি/ক্যালেন্ডার, নীতিকথা, বিশেষ রঙ ---- */
    "html.dark #ssBar.ss-float .ss-chip,html.dark .ss-chip{background:rgba(17,26,46,.96)!important;color:#e5e9f5!important;border-color:#2b3a6b!important}",
    "html.dark #ssPanel{background:#111a2e!important;color:#e5e9f5!important;border-color:#2a3654!important}",
    "html.dark #ssPanel .ss-nav button{background:#1b2540;color:#e5e9f5;border-color:#34415f}",
    "html.dark #ssPanel .ss-d,html.dark #ssPanel .ss-it{background:#16213f!important;color:#e5e9f5!important}",
    "html.dark #ssPanel .ss-ev{border-color:#2a3654}",
    "html.dark .ss-niti{color:#c7d2fe}html.dark .ss-niti small{color:#a3aec6}",
    "html.dark .bg-\\[\\#f7f7fd\\]{background-color:#0f172a!important}",
    "html.dark [style*='background:#eff6ff']{background:#16213f!important;color:#e5e9f5!important}",
    "html.dark [style*='color:#1b2aa6'],html.dark [style*='color:#1e3a8a']{color:#a5b4fc!important}",
    "html.dark .cb .l{background:#eadfc7}html.dark .cb .d{background:#9a7b52}"
  ].join("\n");
  (document.head || root).appendChild(css);

  function mount() {
    if (document.getElementById("ssTheme")) return;
    var b = document.createElement("button"); b.id = "ssTheme"; b.type = "button";
    var tip = document.createElement("div"); tip.id = "ssThemeTip";
    var tm = 0;
    b.onclick = function () {
      var m = get(), n = m === "auto" ? "dark" : m === "dark" ? "light" : "auto";
      set(n); apply();
      tip.textContent = n === "auto" ? "স্বয়ংক্রিয় (ফোনের সেটিং)" : n === "dark" ? "ডার্ক মোড" : "লাইট মোড";
      tip.style.opacity = 1; clearTimeout(tm); tm = setTimeout(function () { tip.style.opacity = 0; }, 1400);
    };
    document.body.appendChild(b); document.body.appendChild(tip);
    apply();
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
