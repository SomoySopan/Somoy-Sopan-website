/* সাপোর্ট চ্যাট (শিক্ষার্থী ↔ অ্যাডমিন): যাচাই কোড ও সাধারণ প্রশ্ন। শুধু সাইন-ইন করা ব্যবহারকারীর নিজের কথোপকথন। */
(function () {
  "use strict";
  if (!/(^|\/)routine(\.html)?$/.test(location.pathname)) return; /* শুধু "আমার পাতা" (routine) পেজে */
  if (window.__supchat) return; window.__supchat = 1;
  var D = document, api = function () { return (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; };
  var user = function () { try { return typeof au !== "undefined" && au.user ? au.user : null; } catch (e) { return null; } };
  var st = { open: false, last: null, t: null };
  var css = D.createElement("style");
  css.textContent = "#scF{position:fixed;left:12px;bottom:calc(150px + env(safe-area-inset-bottom));z-index:9990;display:none;align-items:center;gap:6px;border:0;border-radius:999px;padding:11px 14px;background:#1b2a8f;color:#fff;font:600 14px/1 inherit;box-shadow:0 8px 22px rgba(27,42,143,.35)}#scF.on{display:flex}#scF.pulse{animation:scP 1.6s infinite}@keyframes scP{0%,100%{box-shadow:0 8px 22px rgba(27,42,143,.35)}50%{box-shadow:0 0 0 8px rgba(212,160,23,.35)}}#scF b{background:#dc2626;border-radius:999px;font-size:11px;padding:2px 6px}@media(min-width:1024px){#scF{bottom:24px}}"
    + "#scP{position:fixed;inset:0;z-index:99990;display:none;background:rgba(15,23,42,.45);align-items:flex-end;justify-content:center}#scP.on{display:flex}#scB{width:100%;max-width:520px;max-height:88vh;background:#fff;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;color:#0f172a}.dark #scB{background:#111827;color:#e5e7eb}#scH{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;font-weight:700}#scH button{border:0;background:none;font-size:20px;color:inherit}#scS{font-size:12px;padding:6px 16px;background:#fff7ed;color:#9a3412}#scS.ok{background:#ecfdf5;color:#047857}#scL{flex:1;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px;min-height:120px}.scm{max-width:82%;padding:8px 12px;border-radius:16px;font-size:14px;white-space:pre-wrap;word-break:break-word;background:#f1f5f9}.dark .scm{background:#1f2937}.scm.me{align-self:flex-end;background:#1b2a8f;color:#fff}.scm small{display:block;opacity:.65;font-size:10px;margin-top:2px}#scI{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e2e8f0}#scT{flex:1;border:1px solid #cbd5e1;border-radius:14px;padding:8px 10px;font:inherit;font-size:14px;resize:none;background:transparent;color:inherit}#scG{border:0;border-radius:14px;background:#d4a017;color:#111;font-weight:700;padding:0 16px}#scE{font-size:12px;color:#b91c1c;padding:0 16px 4px}";
  D.head.appendChild(css);
  var fab = D.createElement("button"); fab.id = "scF"; fab.type = "button"; fab.innerHTML = "💬 <span>অ্যাডমিনকে মেসেজ</span>";
  var pan = D.createElement("div"); pan.id = "scP"; pan.innerHTML = '<div id="scB" role="dialog" aria-label="সাপোর্ট চ্যাট"><div id="scH"><span>💬 অ্যাডমিনকে মেসেজ</span><button type="button" id="scX" aria-label="বন্ধ">✕</button></div><div id="scS"></div><div id="scL"></div><div id="scE"></div><div id="scI"><textarea id="scT" rows="2" maxlength="600" placeholder="আপনার বার্তা লিখুন…"></textarea><button type="button" id="scG">পাঠান</button></div></div>';
  function mount() { if (!D.body) return setTimeout(mount, 100); D.body.appendChild(fab); D.body.appendChild(pan);
    fab.onclick = openP; D.getElementById("scX").onclick = closeP; pan.onclick = function (e) { if (e.target === pan) closeP(); }; D.getElementById("scG").onclick = send; }
  function q(extra) {
    var u = user(); if (!u || !api()) return Promise.resolve(null);
    return u.getIdToken().then(function (t) {
      var p = new URLSearchParams(Object.assign({ idt: t, _: Date.now() }, extra));
      return fetch(api() + "?" + p.toString(), { cache: "no-store" }).then(function (r) { return r.json(); });
    }).catch(function () { return null; });
  }
  function fmt(t) { try { return new Date(t).toLocaleString("bn-BD", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  function draft(d) {
    var base = "আসসালামু আলাইকুম, আমি " + (d.name || "") + (d.cls ? ", শ্রেণি " + d.cls : "") + (d.phone ? ", মোবাইল " + d.phone : "") + "।";
    return d.verified ? "" : base + (d.code ? " আমার যাচাই কোড: " + d.code + "।" : "") + " আমার অ্যাকাউন্ট যাচাই করে দিন।";
  }
  function render(d, first) {
    st.last = d;
    fab.classList.toggle("pulse", !d.verified);
    var badge = fab.querySelector("b"); if (badge) badge.remove();
    if (d.unread && !st.open) { var b = D.createElement("b"); b.textContent = d.unread; fab.appendChild(b); }
    if (!st.open) return;
    var S = D.getElementById("scS"); S.className = d.verified ? "ok" : ""; S.textContent = d.verified ? "✅ আপনার অ্যাকাউন্ট যাচাইকৃত।" : (d.phone ? "⏳ যাচাইয়ের অপেক্ষায়। নিচের বার্তাটি পাঠালেই অ্যাডমিন দেখবেন।" : "আগে \"আমার পাতা\" থেকে মোবাইল নম্বর দিন, তারপর বার্তা পাঠান।");
    var L = D.getElementById("scL"), near = L.scrollHeight - L.scrollTop - L.clientHeight < 80;
    L.textContent = "";
    if (!d.list.length) { var e = D.createElement("div"); e.className = "scm"; e.textContent = "অ্যাডমিনকে এখানে মেসেজ পাঠান। উত্তর এলে এখানেই দেখবেন।"; L.appendChild(e); }
    d.list.forEach(function (m) { var e = D.createElement("div"); e.className = "scm" + (m.who === "S" ? " me" : ""); e.textContent = m.msg; var s = D.createElement("small"); s.textContent = (m.who === "A" ? "অ্যাডমিন • " : "") + fmt(m.at); e.appendChild(s); L.appendChild(e); });
    if (first || near) L.scrollTop = L.scrollHeight;
    var T = D.getElementById("scT"); if (first && !d.list.length && !T.value) T.value = draft(d);
  }
  function poll(first) { q({ action: "chat_mine", open: st.open ? "1" : "0" }).then(function (d) { if (d && d.ok) render(d, first); }); }
  function openP() { st.open = true; pan.classList.add("on"); poll(true); clearInterval(st.t); st.t = setInterval(function () { if (st.open) poll(false); }, 12000); }
  function closeP() { st.open = false; pan.classList.remove("on"); clearInterval(st.t); st.t = setInterval(function () { poll(false); }, 120000); }
  function send() {
    var T = D.getElementById("scT"), v = T.value.trim(), g = D.getElementById("scG"), er = D.getElementById("scE"); if (!v) return;
    g.disabled = true; er.textContent = "";
    q({ action: "chat_send", msg: v }).then(function (r) {
      g.disabled = false;
      if (!r || !r.ok) { er.textContent = (r && r.error) || "পাঠানো যায়নি, আবার চেষ্টা করুন।"; return; }
      T.value = ""; poll(true);
    });
  }
  function boot() {
    mount(); var n = 0;
    var iv = setInterval(function () {
      n++; var u = user();
      if (u) { clearInterval(iv); fab.classList.add("on"); poll(false); st.t = setInterval(function () { poll(false); }, 120000); }
      else if (n > 40) { clearInterval(iv); var w = setInterval(function () { if (user()) { clearInterval(w); fab.classList.add("on"); poll(false); st.t = setInterval(function () { poll(false); }, 120000); } }, 5000); }
    }, 1000);
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot); else boot();
})();
