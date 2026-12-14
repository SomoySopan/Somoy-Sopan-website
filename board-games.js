/* সময় সোপান — টিক-ট্যাক-টো ও দাবা (ইন্টারনেট ছাড়াই চলে)। games.html থেকে লোড হয়।
   দাবার নিয়ম: সব চাল, ক্যাসলিং, এন-পাসান, প্রমোশন, চেক/চেকমেট/স্টেলমেট, ড্র (৫০ চাল, তিনবার একই অবস্থান, অপর্যাপ্ত উপাদান)। */
(function (root) {
  "use strict";
  /* ============================ দাবার ইঞ্জিন ============================ */
  const colorOf = p => p === "" ? "" : (p === p.toUpperCase() ? "w" : "b");
  const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const DG = [[-1, -1], [-1, 1], [1, -1], [1, 1]], ST = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

  function fromFEN(fen) {
    const f = fen.split(" "), b = [];
    f[0].split("/").forEach(row => { for (const ch of row) { if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) b.push(""); else b.push(ch); } });
    const c = { K: f[2].indexOf("K") >= 0, Q: f[2].indexOf("Q") >= 0, k: f[2].indexOf("k") >= 0, q: f[2].indexOf("q") >= 0 };
    const ep = f[3] && f[3] !== "-" ? (8 - +f[3][1]) * 8 + (f[3].charCodeAt(0) - 97) : -1;
    return { b, t: f[1] || "w", c, ep, hm: +(f[4] || 0), fm: +(f[5] || 1) };
  }
  function attacked(b, sq, by) {
    const r = sq >> 3, c = sq & 7, up = by === "w";
    const isP = by === "w" ? "P" : "p", isN = by === "w" ? "N" : "n", isK = by === "w" ? "K" : "k";
    const pr = r + (up ? 1 : -1);
    if (pr >= 0 && pr < 8) for (const dc of [-1, 1]) { const cc = c + dc; if (cc >= 0 && cc < 8 && b[pr * 8 + cc] === isP) return true; }
    for (const d of KN) { const rr = r + d[0], cc = c + d[1]; if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === isN) return true; }
    for (const d of KG) { const rr = r + d[0], cc = c + d[1]; if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === isK) return true; }
    const slide = (dirs, a, q) => {
      for (const d of dirs) {
        let rr = r + d[0], cc = c + d[1];
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          const p = b[rr * 8 + cc];
          if (p !== "") { if (p === a || p === q) return true; break; }
          rr += d[0]; cc += d[1];
        }
      }
      return false;
    };
    return slide(DG, by === "w" ? "B" : "b", by === "w" ? "Q" : "q") || slide(ST, by === "w" ? "R" : "r", by === "w" ? "Q" : "q");
  }
  const kingSq = (b, col) => b.indexOf(col === "w" ? "K" : "k");
  const inCheck = (pos, col) => { col = col || pos.t; const k = kingSq(pos.b, col); return k >= 0 && attacked(pos.b, k, col === "w" ? "b" : "w"); };

  function pseudo(pos) {
    const { b, t, c, ep } = pos, out = [], me = t, op = t === "w" ? "b" : "w";
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (p === "" || colorOf(p) !== me) continue;
      const r = s >> 3, col = s & 7, u = p.toUpperCase();
      if (u === "P") {
        const dir = me === "w" ? -1 : 1, start = me === "w" ? 6 : 1, last = me === "w" ? 0 : 7, r1 = r + dir;
        const add = (to, extra) => {
          if ((to >> 3) === last) ["Q", "R", "B", "N"].forEach(x => out.push({ from: s, to, promo: me === "w" ? x : x.toLowerCase() }));
          else out.push(Object.assign({ from: s, to }, extra || {}));
        };
        if (r1 >= 0 && r1 < 8) {
          if (b[r1 * 8 + col] === "") {
            add(r1 * 8 + col);
            if (r === start && b[(r + 2 * dir) * 8 + col] === "") out.push({ from: s, to: (r + 2 * dir) * 8 + col, dbl: true });
          }
          for (const dc of [-1, 1]) {
            const cc = col + dc; if (cc < 0 || cc > 7) continue;
            const to = r1 * 8 + cc;
            if (b[to] !== "" && colorOf(b[to]) === op) add(to);
            else if (to === ep && b[to] === "") out.push({ from: s, to, ep: true });
          }
        }
      } else if (u === "N" || u === "K") {
        for (const d of (u === "N" ? KN : KG)) {
          const rr = r + d[0], cc = col + d[1]; if (rr < 0 || rr > 7 || cc < 0 || cc > 7) continue;
          const to = rr * 8 + cc; if (b[to] === "" || colorOf(b[to]) === op) out.push({ from: s, to });
        }
        if (u === "K") {
          const home = me === "w" ? 60 : 4;
          if (s === home && !attacked(b, s, op)) {
            const ks = me === "w" ? c.K : c.k, qs = me === "w" ? c.Q : c.q, rk = me === "w" ? "R" : "r";
            if (ks && b[home + 1] === "" && b[home + 2] === "" && b[home + 3] === rk && !attacked(b, home + 1, op) && !attacked(b, home + 2, op)) out.push({ from: s, to: home + 2, castle: "K" });
            if (qs && b[home - 1] === "" && b[home - 2] === "" && b[home - 3] === "" && b[home - 4] === rk && !attacked(b, home - 1, op) && !attacked(b, home - 2, op)) out.push({ from: s, to: home - 2, castle: "Q" });
          }
        }
      } else {
        const dirs = u === "B" ? DG : u === "R" ? ST : DG.concat(ST);
        for (const d of dirs) {
          let rr = r + d[0], cc = col + d[1];
          while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
            const to = rr * 8 + cc;
            if (b[to] === "") out.push({ from: s, to });
            else { if (colorOf(b[to]) === op) out.push({ from: s, to }); break; }
            rr += d[0]; cc += d[1];
          }
        }
      }
    }
    return out;
  }
  function make(pos, m) {
    const b = pos.b.slice(), p = b[m.from], me = pos.t, c = Object.assign({}, pos.c);
    const cap = b[m.to] !== "" || m.ep;
    b[m.to] = m.promo || p; b[m.from] = "";
    if (m.ep) b[m.to + (me === "w" ? 8 : -8)] = "";
    if (m.castle) { const home = m.from; if (m.castle === "K") { b[home + 1] = b[home + 3]; b[home + 3] = ""; } else { b[home - 1] = b[home - 4]; b[home - 4] = ""; } }
    if (p === "K") { c.K = c.Q = false; } else if (p === "k") { c.k = c.q = false; }
    [[63, "K"], [56, "Q"], [7, "k"], [0, "q"]].forEach(x => { if (m.from === x[0] || m.to === x[0]) c[x[1]] = false; });
    return { b, t: me === "w" ? "b" : "w", c, ep: m.dbl ? (m.from + m.to) >> 1 : -1, hm: (p.toUpperCase() === "P" || cap) ? 0 : pos.hm + 1, fm: pos.fm + (me === "b" ? 1 : 0) };
  }
  function legal(pos) {
    const me = pos.t, op = me === "w" ? "b" : "w";
    return pseudo(pos).filter(m => { const n = make(pos, m); const k = kingSq(n.b, me); return k >= 0 && !attacked(n.b, k, op); });
  }
  function perft(pos, d) { if (d === 0) return 1; const ms = legal(pos); if (d === 1) return ms.length; let n = 0; for (const m of ms) n += perft(make(pos, m), d - 1); return n; }
  const key = pos => pos.b.join("") + pos.t + (pos.c.K ? "K" : "") + (pos.c.Q ? "Q" : "") + (pos.c.k ? "k" : "") + (pos.c.q ? "q" : "") + (pos.ep >= 0 && legal(pos).some(m => m.ep) ? pos.ep : "");
  function insufficient(b) {
    const ps = b.filter(x => x !== "" && x.toUpperCase() !== "K");
    if (!ps.length) return true;
    if (ps.length === 1 && "NBnb".indexOf(ps[0]) >= 0) return true;
    return false;
  }

  /* ---- কম্পিউটার ---- */
  const VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
  function evalPos(pos) {
    let s = 0;
    for (let i = 0; i < 64; i++) {
      const p = pos.b[i]; if (p === "") continue;
      const u = p.toUpperCase(), w = p === u, r = i >> 3, c = i & 7, rr = w ? 7 - r : r;
      let v = VAL[u];
      const cen = 3.5 - Math.max(Math.abs(c - 3.5), Math.abs(r - 3.5)) * 0 - Math.hypot(c - 3.5, r - 3.5);
      if (u === "P") v += rr * 6 + (c >= 2 && c <= 5 ? rr * 2 : 0);
      else if (u === "N" || u === "B") v += cen * 7;
      else if (u === "Q") v += cen * 2;
      else if (u === "K") v += rr === 0 ? 8 : -rr * 4;
      s += w ? v : -v;
    }
    return s;
  }
  function order(pos, ms) {
    return ms.map(m => { const t = pos.b[m.to]; let sc = 0; if (t !== "") sc += 10 * VAL[t.toUpperCase()] - VAL[pos.b[m.from].toUpperCase()] / 10; if (m.promo) sc += 800; return [sc, m]; }).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  function search(pos, depth, alpha, beta, ply, ctx) {
    if (ctx.stop || (++ctx.n & 1023) === 0 && Date.now() > ctx.end) { ctx.stop = true; return 0; }
    const ms = legal(pos), sign = pos.t === "w" ? 1 : -1;
    if (!ms.length) return inCheck(pos) ? -(100000 - ply) : 0;
    if (depth <= 0) {
      let stand = sign * evalPos(pos);
      if (ply >= ctx.maxPly) return stand;
      if (stand >= beta) return stand;
      if (stand > alpha) alpha = stand;
      const caps = order(pos, ms.filter(m => pos.b[m.to] !== "" || m.ep || m.promo));
      for (const m of caps) {
        const sc = -search(make(pos, m), 0, -beta, -alpha, ply + 1, ctx);
        if (ctx.stop) return 0;
        if (sc >= beta) return sc;
        if (sc > alpha) alpha = sc;
      }
      return alpha;
    }
    let best = -Infinity;
    for (const m of order(pos, ms)) {
      const sc = -search(make(pos, m), depth - 1, -beta, -alpha, ply + 1, ctx);
      if (ctx.stop) return 0;
      if (sc > best) best = sc;
      if (sc > alpha) alpha = sc;
      if (alpha >= beta) break;
    }
    return best;
  }
  // level: 1 সহজ, 2 মাঝারি, 3 কঠিন
  function bestMove(pos, level, rnd) {
    rnd = rnd || Math.random;
    const ms = legal(pos); if (!ms.length) return null;
    if (ms.length === 1) return ms[0];
    const depth = level === 1 ? 1 : level === 2 ? 2 : 3, ctx = { n: 0, end: Date.now() + (level === 3 ? 2500 : 1500), stop: false, maxPly: depth + 3 };
    const sign = pos.t === "w" ? 1 : -1;
    let scored = null;
    for (let d = 1; d <= depth; d++) {
      const cur = []; let alpha = -Infinity;
      for (const m of order(pos, ms)) {
        const sc = -search(make(pos, m), d - 1, -Infinity, -alpha + (level === 1 ? 0 : 0), 1, ctx);
        if (ctx.stop) break;
        cur.push([sc, m]); if (level >= 2 && sc > alpha) alpha = sc;
      }
      if (ctx.stop) break;
      scored = cur;
    }
    if (!scored) scored = ms.map(m => [-evalPos(make(pos, m)) * sign * -1, m]);
    if (level === 1) { scored = scored.map(x => [x[0] + (rnd() - 0.5) * 260, x[1]]); }
    else if (level === 2) { scored = scored.map(x => [x[0] + (rnd() - 0.5) * 30, x[1]]); }
    scored.sort((a, b) => b[0] - a[0]);
    return scored[0][1];
  }
  const sqName = s => String.fromCharCode(97 + (s & 7)) + (8 - (s >> 3));
  const CHESS = { START, fromFEN, legal, make, inCheck, perft, key, insufficient, bestMove, sqName, colorOf, kingSq };
  root.SSChess = CHESS;

  /* ============================ টিক-ট্যাক-টো ইঞ্জিন ============================ */
  const LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function tWin(b) { for (const l of LN) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { w: b[l[0]], line: l }; return b.every(x => x) ? { w: "d" } : null; }
  function tMini(b, turn, me) {
    const r = tWin(b); if (r) return r.w === me ? 10 : r.w === "d" ? 0 : -10;
    let best = turn === me ? -99 : 99;
    for (let i = 0; i < 9; i++) if (!b[i]) {
      b[i] = turn; const v = tMini(b, turn === "X" ? "O" : "X", me) + (turn === me ? -0.01 : 0.01) * 0; b[i] = "";
      best = turn === me ? Math.max(best, v) : Math.min(best, v);
    }
    return best;
  }
  function tAI(b, me, hard, rnd) {
    rnd = rnd || Math.random;
    const empt = []; for (let i = 0; i < 9; i++) if (!b[i]) empt.push(i);
    if (!hard && rnd() < 0.55) return empt[Math.floor(rnd() * empt.length)];
    let best = -99, mv = [];
    for (const i of empt) { b[i] = me; const v = tMini(b, me === "X" ? "O" : "X", me); b[i] = ""; if (v > best) { best = v; mv = [i]; } else if (v === best) mv.push(i); }
    return mv[Math.floor(rnd() * mv.length)];
  }
  root.SSTtt = { tWin, tAI };
  if (typeof module !== "undefined" && module.exports) { module.exports = { CHESS, TTT: root.SSTtt }; }
  if (typeof document === "undefined") return;

  /* ============================ ইন্টারফেস ============================ */
  const $ = (s, r) => (r || document).querySelector(s);
  const BNd = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
  const css = document.createElement("style");
  css.textContent = `
  .seg{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}.seg button{flex:1;min-width:84px;min-height:44px;border-radius:12px;border:2px solid var(--line);background:#fff;font:inherit;font-size:15px;color:var(--ink);cursor:pointer}
  .seg button.on{border-color:var(--navy2);background:#eef1fd;color:var(--navy);font-weight:700}
  .lbl{font-size:13px;color:var(--mut);margin:10px 0 2px}
  .ttt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:340px;margin:12px auto}
  .ttt button{aspect-ratio:1;border-radius:16px;border:0;background:#fff;box-shadow:inset 0 0 0 2px #c7d0f5;font:inherit;font-size:clamp(40px,16vw,64px);font-weight:700;cursor:pointer;line-height:1}
  .ttt button.X{color:var(--navy2)}.ttt button.O{color:#d97706}.ttt button.win{background:#f0fdf4;box-shadow:inset 0 0 0 3px var(--ok)}
  .score{display:flex;gap:8px;margin:6px 0}.score div{flex:1;text-align:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;font-size:12px;color:var(--mut)}.score b{display:block;font-size:20px;color:var(--navy)}
  .cb{display:grid;grid-template-columns:repeat(8,1fr);width:100%;max-width:520px;margin:10px auto;border:3px solid var(--navy3);border-radius:8px;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  .cb .sq{position:relative;aspect-ratio:1;display:grid;place-items:center;font-size:clamp(26px,9.2vw,48px);line-height:1;cursor:pointer;border:0;padding:0;font-family:"Segoe UI Symbol","Noto Sans Symbols 2","Apple Symbols",system-ui,sans-serif}
  .cb .l{background:#eadfc7}.cb .d{background:#9a7b52}
  .cb .sel{background:#f6e27a!important}.cb .lm{box-shadow:inset 0 0 0 100px rgba(246,226,122,.45)}.cb .ck{background:#ef6a6a!important}
  .cb .pw{color:#fff;text-shadow:0 0 2px #000,0 0 1px #000,0 1px 1px #000}.cb .pb{color:#161616;text-shadow:0 0 1px #fff3}
  .cb .dot::after{content:"";position:absolute;width:30%;height:30%;border-radius:50%;background:rgba(21,128,61,.55)}
  .cb .cap::after{content:"";position:absolute;inset:6%;border-radius:50%;border:4px solid rgba(21,128,61,.6)}
  .cb .co{position:absolute;font-size:9px;line-height:1;color:#0006;font-family:system-ui}.cb .co.r{left:2px;top:2px}.cb .co.f{right:2px;bottom:2px}
  .cst{min-height:46px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;color:var(--navy);font-size:17px}
  .cst.bad{color:var(--bad)}.cst.ok{color:var(--ok)}
  .promo{display:flex;gap:8px;justify-content:center;margin:6px 0}.promo button{width:62px;height:62px;border-radius:12px;border:2px solid var(--navy2);background:#fff;font-size:38px;cursor:pointer;line-height:1}
  `;
  document.head.appendChild(css);
  const app = () => $("#app");
  const CHAR = { P: "♟", N: "♞", B: "♝", R: "♜", Q: "♛", K: "♚" };
  const glyph = p => CHAR[p.toUpperCase()] + "︎";

  /* ---------------- টিক-ট্যাক-টো ---------------- */
  const T = { mode: "ai", hard: false, first: "me", sc: { me: 0, ai: 0, d: 0, x: 0, o: 0 } };
  function tttSetup() {
    app().innerHTML = `<div class="top"><h2>${ic("target")} টিক-ট্যাক-টো</h2></div><div class="card">
      <p class="lbl">কার সাথে খেলবে?</p><div class="seg" id="tM"><button type="button" data-v="ai" class="${T.mode === "ai" ? "on" : ""}">🤖 কম্পিউটার</button><button type="button" data-v="2p" class="${T.mode === "2p" ? "on" : ""}">👥 দুজনে (একই ফোনে)</button></div>
      <div id="tAiOpt" style="${T.mode === "ai" ? "" : "display:none"}"><p class="lbl">কতটা কঠিন?</p><div class="seg" id="tH"><button type="button" data-v="0" class="${T.hard ? "" : "on"}">সহজ</button><button type="button" data-v="1" class="${T.hard ? "on" : ""}">কঠিন (হারানো যায় না)</button></div>
      <p class="lbl">কে আগে চাল দেবে?</p><div class="seg" id="tF"><button type="button" data-v="me" class="${T.first === "me" ? "on" : ""}">আমি (X)</button><button type="button" data-v="ai" class="${T.first === "ai" ? "on" : ""}">কম্পিউটার (X)</button></div></div>
      <button type="button" class="btn gold block" id="tGo">খেলা শুরু</button></div>
      <button type="button" class="btn ghost block" data-act="home">${ic("back")} সব গেম</button>`;
    const pick = (id, fn) => $(id).onclick = e => { const b = e.target.closest("button"); if (!b) return; fn(b.dataset.v); tttSetup(); };
    pick("#tM", v => T.mode = v); pick("#tH", v => T.hard = v === "1"); pick("#tF", v => T.first = v);
    $("#tGo").onclick = () => tttPlay();
    app().onclick = e => { if (e.target.closest("[data-act=home]")) go(home); };
  }
  function tttPlay() {
    const b = Array(9).fill(""); let turn = "X", over = false, aiThink = 0;
    const meSym = T.mode === "ai" ? (T.first === "me" ? "X" : "O") : "";
    const names = T.mode === "ai" ? { X: meSym === "X" ? "তুমি" : "কম্পিউটার", O: meSym === "O" ? "তুমি" : "কম্পিউটার" } : { X: "প্রথম জন (X)", O: "দ্বিতীয় জন (O)" };
    const status = () => { const r = tWinR(); return r ? (r.w === "d" ? "ড্র! 🤝" : `${names[r.w]} জিতেছে 🎉`) : T.mode === "ai" && turn !== meSym ? "কম্পিউটার ভাবছে…" : `${names[turn]}-র চাল (${turn})`; };
    const tWinR = () => root.SSTtt.tWin(b);
    function draw() {
      const r = tWinR();
      app().innerHTML = `<div class="top"><h2>${ic("target")} টিক-ট্যাক-টো</h2><span class="sub">${T.mode === "ai" ? (T.hard ? "কঠিন" : "সহজ") : "দুজনে"}</span></div>
        <div class="score"><div><b>${BNd(T.mode === "ai" ? T.sc.me : T.sc.x)}</b>${T.mode === "ai" ? "তুমি" : "X"}</div><div><b>${BNd(T.sc.d)}</b>ড্র</div><div><b>${BNd(T.mode === "ai" ? T.sc.ai : T.sc.o)}</b>${T.mode === "ai" ? "কম্পিউটার" : "O"}</div></div>
        <div class="cst ${r && r.w !== "d" ? "ok" : ""}" aria-live="polite">${status()}</div>
        <div class="ttt">${b.map((v, i) => `<button type="button" data-i="${i}" class="${v}${r && r.line && r.line.indexOf(i) >= 0 ? " win" : ""}" aria-label="ঘর ${BNd(i + 1)}${v ? ": " + v : ""}">${v}</button>`).join("")}</div>
        <div class="row2"><button type="button" class="btn gold" data-act="again">${ic("refresh")} আবার</button><button type="button" class="btn ghost" data-act="set">⚙ বদলাও</button></div>
        <button type="button" class="btn ghost block" data-act="home">${ic("back")} সব গেম</button>`;
    }
    function end() {
      const r = tWinR(); if (!r) return false; over = true;
      if (r.w === "d") T.sc.d++; else if (T.mode === "ai") { if (r.w === meSym) T.sc.me++; else T.sc.ai++; } else { r.w === "X" ? T.sc.x++ : T.sc.o++; }
      return true;
    }
    function aiMove() {
      if (over || T.mode !== "ai" || turn === meSym) return;
      aiThink = setTimeout(() => { const i = root.SSTtt.tAI(b, turn, T.hard); b[i] = turn; if (!end()) turn = turn === "X" ? "O" : "X"; draw(); }, 450);
    }
    draw(); aiMove();
    app().onclick = e => {
      const a = e.target.closest("[data-act]");
      if (a) { clearTimeout(aiThink); const v = a.dataset.act; return v === "home" ? go(home) : v === "set" ? tttSetup() : tttPlay(); }
      const c = e.target.closest("[data-i]"); if (!c || over) return;
      if (T.mode === "ai" && turn !== meSym) return;
      const i = +c.dataset.i; if (b[i]) return;
      b[i] = turn; if (!end()) turn = turn === "X" ? "O" : "X";
      draw(); aiMove();
    };
  }
  function gTtt() { tttSetup(); }

  /* ---------------- দাবা ---------------- */
  const C = { mode: "ai", level: 2, side: "w" };
  function chessSetup() {
    app().innerHTML = `<div class="top"><h2>${ic("brain")} দাবা</h2></div><div class="card">
      <p class="lbl">কার সাথে খেলবে?</p><div class="seg" id="cM"><button type="button" data-v="ai" class="${C.mode === "ai" ? "on" : ""}">🤖 কম্পিউটার</button><button type="button" data-v="2p" class="${C.mode === "2p" ? "on" : ""}">👥 দুজনে (একই ফোনে)</button></div>
      <div style="${C.mode === "ai" ? "" : "display:none"}"><p class="lbl">কম্পিউটার কতটা শক্ত?</p><div class="seg" id="cL"><button type="button" data-v="1" class="${C.level === 1 ? "on" : ""}">সহজ</button><button type="button" data-v="2" class="${C.level === 2 ? "on" : ""}">মাঝারি</button><button type="button" data-v="3" class="${C.level === 3 ? "on" : ""}">কঠিন</button></div>
      <p class="lbl">তুমি কোন রঙ?</p><div class="seg" id="cS"><button type="button" data-v="w" class="${C.side === "w" ? "on" : ""}">⚪ সাদা (আগে চাল)</button><button type="button" data-v="b" class="${C.side === "b" ? "on" : ""}">⚫ কালো</button></div></div>
      <button type="button" class="btn gold block" id="cGo">খেলা শুরু</button></div>
      <p class="sub" style="margin:10px 4px">ঘরে চাপলে সম্ভাব্য চাল সবুজ চিহ্নে দেখাবে। "কঠিন" স্তরে কম্পিউটার ২-৩ সেকেন্ড ভাবতে পারে।</p>
      <button type="button" class="btn ghost block" data-act="home">${ic("back")} সব গেম</button>`;
    const pick = (id, fn) => $(id).onclick = e => { const b = e.target.closest("button"); if (!b) return; fn(b.dataset.v); chessSetup(); };
    pick("#cM", v => C.mode = v); pick("#cL", v => C.level = +v); pick("#cS", v => C.side = v);
    $("#cGo").onclick = () => chessPlay();
    app().onclick = e => { if (e.target.closest("[data-act=home]")) go(home); };
  }
  function chessPlay() {
    const E = root.SSChess, me = C.mode === "ai" ? C.side : "";
    let pos = E.fromFEN(E.START), hist = [], reps = {}, sel = -1, targets = [], last = null, over = "", pend = null, thinking = 0;
    reps[E.key(pos)] = 1;
    const flip = C.mode === "ai" && C.side === "b";
    const stat = () => {
      if (over) return over;
      if (pend) return "কোন ঘুঁটিতে বদলাবে?";
      const chk = E.inCheck(pos);
      const who = pos.t === "w" ? "সাদার" : "কালোর";
      if (C.mode === "ai" && pos.t !== me) return "কম্পিউটার ভাবছে…";
      return (chk ? "⚠ চেক! " : "") + who + " চাল";
    };
    function finish() {
      const ms = E.legal(pos);
      if (!ms.length) over = E.inCheck(pos) ? `চেকমেট! ${pos.t === "w" ? "কালো" : "সাদা"} জিতেছে 🎉` : "স্টেলমেট — ড্র 🤝";
      else if (E.insufficient(pos.b)) over = "ঘুঁটি কম — ড্র 🤝";
      else if (pos.hm >= 100) over = "৫০ চালে কিছু হয়নি — ড্র 🤝";
      else if ((reps[E.key(pos)] || 0) >= 3) over = "একই অবস্থান তিনবার — ড্র 🤝";
    }
    function apply(m) {
      hist.push({ pos, last, reps: Object.assign({}, reps) });
      pos = E.make(pos, m); last = m; sel = -1; targets = [];
      const k = E.key(pos); reps[k] = (reps[k] || 0) + 1;
      finish(); draw(); think();
    }
    function think() {
      if (over || C.mode !== "ai" || pos.t === me) return;
      thinking = setTimeout(() => { const m = E.bestMove(pos, C.level); if (m) apply(m); }, 60);
    }
    function draw() {
      const chk = !over && E.inCheck(pos) ? E.kingSq(pos.b, pos.t) : -1;
      const order = [...Array(64).keys()]; if (flip) order.reverse();
      const cells = order.map(s => {
        const r = s >> 3, c = s & 7, p = pos.b[s], tg = targets.find(m => m.to === s);
        const cls = ["sq", (r + c) % 2 ? "d" : "l", sel === s ? "sel" : "", last && (last.from === s || last.to === s) ? "lm" : "", chk === s ? "ck" : "", tg ? (p || tg.ep ? "cap" : "dot") : "", p ? (E.colorOf(p) === "w" ? "pw" : "pb") : ""].filter(Boolean).join(" ");
        const colEdge = flip ? c === 7 : c === 0, rowEdge = flip ? r === 0 : r === 7;
        return `<button type="button" class="${cls}" data-s="${s}" aria-label="${E.sqName(s)}${p ? " " + p : ""}">${p ? glyph(p) : ""}${colEdge ? `<i class="co r">${8 - r}</i>` : ""}${rowEdge ? `<i class="co f">${String.fromCharCode(97 + c)}</i>` : ""}</button>`;
      }).join("");
      const promo = pend ? `<div class="promo">${["Q", "R", "B", "N"].map(x => `<button type="button" data-pr="${x}" class="${pos.t === "w" ? "pw" : "pb"}" style="${pos.t === "w" ? "background:#7b6a4a;color:#fff" : ""}">${glyph(x)}</button>`).join("")}</div>` : "";
      app().innerHTML = `<div class="top"><h2>${ic("brain")} দাবা</h2><span class="sub">${C.mode === "ai" ? "কম্পিউটার • " + ["", "সহজ", "মাঝারি", "কঠিন"][C.level] : "দুজনে"}</span></div>
        <div class="cst ${over ? (/ড্র/.test(over) ? "" : "ok") : E.inCheck(pos) ? "bad" : ""}" aria-live="polite">${stat()}</div>${promo}
        <div class="cb" id="cb">${cells}</div>
        <div class="row2"><button type="button" class="btn ghost" data-act="undo" ${hist.length ? "" : "disabled"}>↶ চাল ফেরান</button><button type="button" class="btn gold" data-act="again">${ic("refresh")} নতুন খেলা</button></div>
        <button type="button" class="btn ghost block" data-act="set">⚙ বদলাও</button><button type="button" class="btn ghost block" data-act="home">${ic("back")} সব গেম</button>`;
    }
    draw(); think();
    app().onclick = e => {
      const a = e.target.closest("[data-act]");
      if (a) {
        const v = a.dataset.act; clearTimeout(thinking);
        if (v === "home") return go(home); if (v === "set") return chessSetup(); if (v === "again") return chessPlay();
        if (v === "undo" && hist.length) {
          let h = hist.pop(); if (C.mode === "ai" && hist.length && pos.t === me && h) { /* কম্পিউটারের চাল সহ */ h = hist.pop(); }
          else if (C.mode === "ai" && hist.length === 0 && pos.t !== me) { /* কেবল প্রথম চাল */ }
          pos = h.pos; last = h.last; reps = h.reps; over = ""; sel = -1; targets = []; pend = null; draw(); think();
        }
        return;
      }
      const pr = e.target.closest("[data-pr]");
      if (pr && pend) { const m = pend.find(x => x.promo && x.promo.toUpperCase() === pr.dataset.pr); pend = null; return apply(m); }
      const q = e.target.closest("[data-s]"); if (!q || over || pend) return;
      if (C.mode === "ai" && pos.t !== me) return;
      const s = +q.dataset.s, p = pos.b[s];
      if (sel >= 0) {
        const ms = targets.filter(m => m.to === s);
        if (ms.length) { if (ms.length > 1 && ms[0].promo) { pend = ms; targets = []; return draw(); } return apply(ms[0]); }
      }
      if (p && E.colorOf(p) === pos.t) { sel = s; targets = E.legal(pos).filter(m => m.from === s); } else { sel = -1; targets = []; }
      draw();
    };
  }
  function gChess() { chessSetup(); }
  root.gTtt = gTtt; root.gChess = gChess;
})(typeof window !== "undefined" ? window : globalThis);
