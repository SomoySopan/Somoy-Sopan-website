/* সময় সোপান — স্টোরি (২৪ ঘণ্টা): ফেসবুক/ইনস্টাগ্রামের মতো। app.js-এর পরে লোড হয়। */
(function () {
  "use strict";
  const isHome = /(^|\/)(index\.html)?$/.test(location.pathname);
  if (typeof exApi !== "function" || !isHome || !document.querySelector("main")) return;
  const st = { list: [], canPost: false, left: 0, hasCls: false, tph: {}, uid: "__init", imgs: {}, groups: [], view: null, timer: 0, t0: 0, paused: 0 };
  const COLORS = ["#1e3a8a", "#b45309", "#047857", "#9d174d", "#5b21b6", "#0f766e", "#334155", "#b91c1c"];
  const DUR = 6000;
  const EM = [["love", "❤️", "লাভ"], ["like", "👍", "লাইক"], ["respect", "🙏", "সম্মান"], ["angry", "😡", "রাগ"]];
  const ago = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? "এইমাত্র" : m < 60 ? bnD(m) + " মিনিট আগে" : bnD(Math.floor(m / 60)) + " ঘণ্টা আগে"; };
  const ring = (adm, seen, own) => adm ? "linear-gradient(135deg,#d99a1c,#f6d365)" : own ? "linear-gradient(135deg,#64748b,#94a3b8)" : seen ? "#cbd5e1" : "linear-gradient(135deg,#1e3a8a,#3b82f6)";
  const seenSet = () => { try { return JSON.parse(sessionStorage.getItem("ss_st_seen") || "{}"); } catch (e) { return {}; } };
  const markSeen = id => { try { const s = seenSet(); s[id] = 1; sessionStorage.setItem("ss_st_seen", JSON.stringify(s)); } catch (e) {} };

  /* ----- তালিকা ও সারি ----- */
  function group() {
    const m = {}, order = [];
    st.list.forEach(s => { if (!m[s.k]) { m[s.k] = { k: s.k, name: s.name, adm: s.adm, mine: s.mine, items: [] }; order.push(m[s.k]); } m[s.k].items.push(s); });
    order.sort((a, b) => (b.adm - a.adm) || (b.mine - a.mine));
    st.groups = order;
  }
  function strip() {
    let el = document.getElementById("stStrip");
    const main = document.querySelector("main");
    if (!el) { el = document.createElement("div"); el.id = "stStrip"; el.className = "bg-white border-b border-slate-100"; main.insertBefore(el, main.firstChild); }
    group();
    if (!st.groups.length && !st.canPost) { el.innerHTML = ""; return; }
    const seen = seenSet(), mineG = st.groups.find(g => g.mine);
    const circle = (g, i) => `<button type="button" data-g="${i}" class="shrink-0 w-[68px] text-center"><span class="block mx-auto rounded-full p-[3px]" style="width:62px;height:62px;background:${ring(g.adm, g.items.every(x => seen[x.id]), g.mine)}"><span class="block w-full h-full rounded-full bg-white p-[2px]">${g.adm ? '<img src="icon-192.png" alt="" class="w-full h-full rounded-full object-cover" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'grid place-items-center w-full h-full rounded-full bg-brand-800 text-white font-bold\',textContent:\'স\'}))">' : avatarHtml(st.tph[g.k] || "", g.name, 54).replace('style="', 'style="width:100%;height:100%;')}</span></span><span class="block text-[11px] mt-1 truncate text-slate-700">${g.mine ? "আপনার স্টোরি" : esc(g.name)}</span></button>`;
    el.innerHTML = `<div class="max-w-6xl mx-auto px-4 pt-3 pb-3"><div class="flex gap-3 overflow-x-auto pb-1" style="scrollbar-width:none">
      ${st.canPost ? `<button type="button" id="stAdd" class="shrink-0 w-[68px] text-center"><span class="block mx-auto rounded-full grid place-items-center text-2xl text-brand-700 bg-brand-50 border-2 border-dashed border-brand-300" style="width:62px;height:62px">＋</span><span class="block text-[11px] mt-1 text-slate-700">স্টোরি দিন</span></button>` : ""}
      ${st.groups.map((g, i) => circle(g, i)).join("")}</div></div>`;
    $("#stAdd") && ($("#stAdd").onclick = compose);
    el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => open(+b.dataset.g, 0));
  }
  async function load() {
    try {
      const d = await exApi({ action: "stories" });
      if (!d || !d.ok) return;
      st.list = d.list; st.tph = d.tph || {}; st.canPost = !!d.canPost && !!au.user; st.left = d.left; st.hasCls = d.hasCls;
      strip();
    } catch (e) {}
  }

  /* ----- দেখার পর্দা ----- */
  function viewer() {
    let v = document.getElementById("stView");
    if (v) return v;
    v = document.createElement("div"); v.id = "stView";
    v.style.cssText = "position:fixed;inset:0;z-index:95;background:#000;display:none;touch-action:manipulation";
    v.innerHTML = `<div id="stBox" style="position:absolute;inset:0;max-width:440px;margin:0 auto;display:flex;flex-direction:column;background:#0b1220;color:#fff">
      <div id="stBars" style="display:flex;gap:4px;padding:10px 10px 0"></div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px"><div id="stWho" style="flex:1;min-width:0"></div><button type="button" id="stX" aria-label="বন্ধ" style="font-size:22px;line-height:1;padding:4px 8px">✕</button></div>
      <div id="stBody" style="flex:1;position:relative;display:grid;place-items:center;overflow:hidden"></div>
      <div id="stFoot" style="position:relative;z-index:3;padding:10px 12px 16px;display:flex;gap:10px;align-items:center;justify-content:space-between;font-size:13px"></div>
      <div id="stPrev" style="position:absolute;left:0;top:70px;bottom:130px;width:33%"></div><div id="stNext" style="position:absolute;right:0;top:70px;bottom:130px;width:67%"></div></div>`;
    document.body.appendChild(v);
    $("#stX", v).onclick = close;
    $("#stPrev", v).onclick = () => step(-1); $("#stNext", v).onclick = () => step(1);
    ["pointerdown"].forEach(e => v.addEventListener(e, ev => { if (ev.target.closest("#stPrev,#stNext")) pause(true); }));
    ["pointerup", "pointerleave", "pointercancel"].forEach(e => v.addEventListener(e, () => pause(false)));
    document.addEventListener("keydown", ev => { if (!st.view) return; if (ev.key === "Escape") close(); else if (ev.key === "ArrowRight") step(1); else if (ev.key === "ArrowLeft") step(-1); });
    return v;
  }
  function open(gi, ii) { st.view = { g: gi, i: ii }; viewer().style.display = "block"; document.body.style.overflow = "hidden"; show(); }
  function close() {
    clearInterval(st.timer); st.view = null;
    const v = document.getElementById("stView"); if (v) v.style.display = "none";
    document.body.style.overflow = ""; strip();
  }
  function step(d) {
    const v = st.view; if (!v) return;
    let g = st.groups[v.g], i = v.i + d;
    if (i < 0) { if (v.g > 0 && d < 0) { v.g--; v.i = st.groups[v.g].items.length - 1; } else v.i = 0; }
    else if (i >= g.items.length) { if (v.g + 1 < st.groups.length) { v.g++; v.i = 0; } else return close(); }
    else v.i = i;
    show();
  }
  function pause(on) { if (!st.view) return; if (on && !st.paused) st.paused = Date.now(); else if (!on && st.paused) { st.t0 += Date.now() - st.paused; st.paused = 0; } }
  async function imgOf(s) {
    if (st.imgs[s.id]) return st.imgs[s.id];
    const d = await exApi({ action: "story_img", id: s.id });
    if (d && d.ok) { st.imgs[s.id] = d.img; return d.img; }
    return "";
  }
  async function show() {
    const v = st.view, g = st.groups[v.g], s = g.items[v.i], root = viewer(), token = ++st.tok || (st.tok = 1);
    clearInterval(st.timer); st.paused = 0; markSeen(s.id);
    $("#stBars", root).innerHTML = g.items.map((x, k) => `<div style="flex:1;height:3px;background:rgba(255,255,255,.35);border-radius:2px;overflow:hidden"><div data-b="${k}" style="height:100%;width:${k < v.i ? 100 : 0}%;background:#fff"></div></div>`).join("");
    $("#stWho", root).innerHTML = `<div style="display:flex;align-items:center;gap:8px"><b style="font-size:14px">${s.mine ? "আপনার স্টোরি" : esc(s.name)}</b><span style="font-size:12px;opacity:.7">${s.adm ? "" : esc(s.cls)} ${ago(s.at)}</span></div>`;
    const body = $("#stBody", root), foot = $("#stFoot", root);
    const badge = s.mine && s.status && s.status !== "অনুমোদিত" ? `<span style="background:#f59e0b;color:#000;border-radius:999px;padding:2px 10px;font-size:12px">${s.status === "অপেক্ষায়" ? "⏳ অনুমোদনের অপেক্ষায় — এখনো কেউ দেখছে না" : "✖ অনুমোদন হয়নি"}</span>` : "";
    const rxBar = () => s.mine
      ? (s.rc ? `<div style="display:flex;gap:14px;font-size:15px;flex-wrap:wrap">${EM.map(e => `<span title="${e[2]}">${e[1]} ${bnD(s.rc[e[0]] || 0)}</span>`).join("")}</div>` : "")
      : `<div id="stRx" style="display:flex;gap:8px">${EM.map(e => `<button type="button" data-r="${e[0]}" aria-label="${e[2]}" style="display:flex;flex-direction:column;align-items:center;min-width:58px;padding:6px 8px;border-radius:14px;font-size:22px;line-height:1.1;background:${s.my === e[0] ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.12)"};outline:${s.my === e[0] ? "2px solid #fff" : "none"}">${e[1]}<span style="font-size:11px;margin-top:2px">${e[2]}</span></button>`).join("")}</div>`;
    foot.style.flexWrap = "wrap";
    foot.innerHTML = `<div id="stRxW" style="width:100%;display:flex;justify-content:center">${rxBar()}</div><span>${badge}</span>` + (s.mine ? `<button type="button" id="stDel" style="background:rgba(255,255,255,.15);border-radius:10px;padding:6px 12px">🗑 মুছুন</button>` : `<button type="button" id="stRep" style="background:rgba(255,255,255,.12);border-radius:10px;padding:6px 12px">🚩 রিপোর্ট</button>`);
    const rxBind = () => { const w = $("#stRxW", root); if (!w) return; w.innerHTML = rxBar(); w.querySelectorAll("[data-r]").forEach(bt => bt.onclick = async () => {
      if (!au.user) { close(); return exAuth && exAuth("in", "", () => {}); }
      const old = s.my, nw = old === bt.dataset.r ? "" : bt.dataset.r;
      s.my = nw; rxBind();
      const r = await exPost({ action: "story_react", id: s.id, t: nw }).catch(() => null);
      if (!r || !r.ok) { s.my = old; rxBind(); }
    }); };
    rxBind();
    if (s.mine) $("#stDel", root).onclick = async ev => { if (!confirm("স্টোরিটি মুছবেন?")) return; pause(true); const r = await exApi({ action: "story_del", id: s.id }).catch(() => null); if (r && r.ok) { st.list = st.list.filter(x => x.id !== s.id); group(); if (!st.groups.length) return close(); st.view.g = Math.min(st.view.g, st.groups.length - 1); st.view.i = 0; show(); } else pause(false); };
    else $("#stRep", root).onclick = async ev => { if (!confirm("এই স্টোরিটি অনুপযুক্ত মনে হলে রিপোর্ট করুন। অ্যাডমিন দেখবেন।")) return; ev.target.disabled = true; await exApi({ action: "story_report", id: s.id }).catch(() => {}); ev.target.textContent = "✔ রিপোর্ট হয়েছে"; };
    if (s.type === "text") {
      body.style.background = s.color; body.innerHTML = `<p style="padding:28px;text-align:center;font-size:26px;line-height:1.5;font-weight:600;word-break:break-word">${esc(s.text)}</p>`;
    } else {
      body.style.background = "#000"; body.innerHTML = '<p style="opacity:.6">লোড হচ্ছে…</p>';
      const im = await imgOf(s);
      if (!st.view || token !== st.tok) return;
      body.innerHTML = im ? `<img src="${esc(im)}" alt="" style="max-width:100%;max-height:100%;object-fit:contain">${s.text ? `<p style="position:absolute;left:0;right:0;bottom:0;padding:14px 16px;background:linear-gradient(transparent,rgba(0,0,0,.7));text-align:center;font-size:16px">${esc(s.text)}</p>` : ""}` : '<p style="opacity:.7">ছবি আনা যায়নি</p>';
    }
    st.t0 = Date.now();
    const bar = $(`[data-b="${v.i}"]`, root);
    st.timer = setInterval(() => {
      if (!st.view || st.paused) return;
      const p = Math.min(1, (Date.now() - st.t0) / DUR);
      if (bar) bar.style.width = p * 100 + "%";
      if (p >= 1) { clearInterval(st.timer); step(1); }
    }, 60);
  }

  /* ----- স্টোরি দেওয়া ----- */
  function shrink(file) {
    return new Promise((ok, no) => {
      if (!file || !/^image\//.test(file.type)) return no(new Error("type"));
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let scale = Math.min(1, 720 / Math.max(img.width, img.height)), q = 0.72, d = "";
        for (let k = 0; k < 8; k++) {
          const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.width * scale)); c.height = Math.max(1, Math.round(img.height * scale));
          const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          d = c.toDataURL("image/jpeg", q);
          if (d.length <= 45000) return ok(d);
          if (q > 0.4) q -= 0.1; else scale *= 0.85;
        }
        no(new Error("big"));
      };
      img.onerror = () => { URL.revokeObjectURL(url); no(new Error("load")); };
      img.src = url;
    });
  }
  function compose() {
    if (!au.user) return exAuth && exAuth("in", "", () => compose());
    const f = { type: "photo", img: "", color: COLORS[0], aud: "class" };
    exOpen(`${exTop("✨ স্টোরি দিন")}<div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 grid gap-3">
      <div class="grid grid-cols-2 gap-2"><button type="button" id="stTP" class="py-2 rounded-xl border-2 border-brand-700 bg-brand-700 text-white font-semibold text-sm">📷 ছবি</button><button type="button" id="stTT" class="py-2 rounded-xl border-2 border-brand-700 text-brand-700 font-semibold text-sm">✍ লেখা</button></div>
      <div id="stPh"><label class="block rounded-xl border-2 border-dashed border-slate-300 text-center py-8 text-slate-600 cursor-pointer"><span id="stPv">ছবি বাছুন (ক্যামেরা বা গ্যালারি)</span><input id="stFile" type="file" accept="image/*" class="hidden"></label>
        <input id="stCap" maxlength="120" class="${exInput} mt-2" placeholder="ছবির নিচে ছোট লেখা (ঐচ্ছিক)"></div>
      <div id="stTx" class="hidden"><div id="stTb" class="rounded-xl p-4 text-white text-center font-semibold" style="background:${f.color}"><textarea id="stTxt" maxlength="220" rows="4" class="w-full bg-transparent text-center text-xl outline-none placeholder-white/70 resize-none" placeholder="কী বলতে চান…"></textarea></div>
        <div class="flex gap-2 mt-2 justify-center">${COLORS.map(c => `<button type="button" data-c="${c}" class="w-8 h-8 rounded-full border-2 ${c === f.color ? "border-slate-800" : "border-white shadow"}" style="background:${c}" aria-label="রং"></button>`).join("")}</div></div>
      <div><p class="text-sm font-medium mb-1">কারা দেখবে?</p>
        <label class="flex items-center gap-2 text-sm py-1"><input type="radio" name="stAud" value="class" checked> 🎓 শুধু আমার শ্রেণির সহপাঠীরা</label>
        <label class="flex items-center gap-2 text-sm py-1"><input type="radio" name="stAud" value="all"> 🌍 সাইন-ইন করা সবাই</label></div>
      <p id="stErr" class="hidden text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"></p>
      <button type="button" id="stSend" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold">পাঠান</button>
      <p class="text-xs text-slate-500">অ্যাডমিন দেখে অনুমোদন দিলে স্টোরি ২৪ ঘণ্টার জন্য দেখা যাবে। আজ আর ${bnD(st.left)}টি স্টোরি দিতে পারবেন। আপত্তিকর কিছু দেওয়া যাবে না — দিলে স্টোরি বন্ধ হয়ে যেতে পারে।</p></div>`);
    const err = m => { const e = $("#stErr"); e.textContent = m; e.classList.toggle("hidden", !m); };
    const tab = t => { f.type = t; $("#stPh").classList.toggle("hidden", t !== "photo"); $("#stTx").classList.toggle("hidden", t !== "text"); [["#stTP", "photo"], ["#stTT", "text"]].forEach(([s, k]) => { $(s).className = "py-2 rounded-xl border-2 border-brand-700 font-semibold text-sm " + (k === t ? "bg-brand-700 text-white" : "text-brand-700"); }); };
    $("#stTP").onclick = () => tab("photo"); $("#stTT").onclick = () => tab("text");
    document.querySelectorAll("#stTx [data-c]").forEach(b => b.onclick = () => { f.color = b.dataset.c; $("#stTb").style.background = f.color; document.querySelectorAll("#stTx [data-c]").forEach(x => x.className = "w-8 h-8 rounded-full border-2 " + (x === b ? "border-slate-800" : "border-white shadow")); });
    $("#stFile").onchange = async ev => {
      err(""); const file = ev.target.files[0]; if (!file) return;
      $("#stPv").textContent = "ছবি তৈরি হচ্ছে…";
      try { f.img = await shrink(file); $("#stPv").innerHTML = `<img src="${f.img}" alt="" class="mx-auto max-h-56 rounded-lg">`; }
      catch (e) { f.img = ""; $("#stPv").textContent = "ছবি বাছুন (ক্যামেরা বা গ্যালারি)"; err("ছবিটি ব্যবহার করা গেল না — অন্য একটি ছবি বাছুন।"); }
    };
    $("#stSend").onclick = async () => {
      err("");
      const aud = (document.querySelector('input[name="stAud"]:checked') || {}).value || "class";
      const text = f.type === "text" ? $("#stTxt").value.trim() : $("#stCap").value.trim();
      if (f.type === "photo" && !f.img) return err("আগে একটি ছবি বাছুন।");
      if (f.type === "text" && !text) return err("কিছু লিখুন।");
      const b = $("#stSend"); b.disabled = true; b.textContent = "পাঠানো হচ্ছে…";
      try {
        const d = await exPost({ action: "story_post", type: f.type, img: f.type === "photo" ? f.img : "", text, color: f.color, aud });
        if (!d || !d.ok) throw new Error((d && d.error) || "");
        exOpen(`${exTop("স্টোরি")}<div class="text-center py-14"><div class="text-5xl mb-3">✅</div><p class="font-semibold text-brand-800">স্টোরি জমা হয়েছে</p><p class="text-sm text-slate-600 mt-2">অ্যাডমিন অনুমোদন দিলে ২৪ ঘণ্টার জন্য দেখা যাবে।</p><button type="button" id="stOk" class="mt-5 px-5 py-2.5 rounded-xl bg-brand-700 text-white font-semibold">ঠিক আছে</button></div>`);
        $("#stOk").onclick = () => { exClose(true); load(); };
        load();
      } catch (e) { b.disabled = false; b.textContent = "পাঠান"; err(e && e.message && e.message !== "net" && !/fetch|Failed|json/i.test(e.message) ? e.message : NET_MSG); }
    };
  }

  /* ----- শুরু ----- */
  load();
  setInterval(() => { const u = au.user ? au.user.uid : ""; if (u !== st.uid) { st.uid = u; load(); } }, 2500);
  setInterval(() => { if (!document.hidden && !st.view) load(); }, 5 * 60 * 1000);
})();
