/* সময় সোপান — ভাসমান আইকন ও পুরো-স্ক্রিন প্রোমো অ্যানিমেশন
   নতুন অ্যানিমেশন দিতে শুধু নিচের POP বদলান (id বদলালে সবার ফোনে আবার আইকন আসবে)।
   ধরন (type): "promo" = সোনালি স্ফুলিঙ্গ, "celebrate" = রঙিন কনফেটি, "announce" = ঢেউ ও ঘোষণা */
(function () {
  var POP = {
    id: "admission-2026-12",
    type: "promo",
    from: "2026-12-19", to: "2027-02-28",
    icon: "🎓",
    tip: "ভর্তি চলছে!",
    title: "ভর্তি চলছে!",
    sub: "স্বপ্ন থেকে সাফল্যে, পাশে আছে সময় সোপান",
    lines: ["নবম–দশম ও একাদশ–দ্বাদশ শ্রেণি", "🎓 জাতীয় বিশ্ববিদ্যালয় (NU) ভর্তি কোচিং — ভর্তি চলছে", "📝 এসএসসি ও এইচএসসি ফাইনাল ব্যাচে ভর্তি চলছে", "প্রতি শুক্রবার সবার জন্য ফ্রি ক্লাস"],
    link: "index.html#admission", linkLabel: "এখনই ভর্তির আবেদন করুন",
    phone: "01575817019"
  };
  var K_SEEN = "ss_pop_seen", K_MUTE = "ss_pop_mute";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  /* বিজ্ঞাপন আইকন প্রতিটি নতুন ভিজিটে (সেশনে) একবার আসে */
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  var preview = /[?&]pop=preview/.test(location.search);
  var now = Date.now(), t0 = Date.parse(POP.from + "T00:00:00+06:00"), t1 = Date.parse(POP.to + "T23:59:59+06:00");
  if (!preview && (sget(K_SEEN) === POP.id || now < t0 || now > t1)) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function bn(s) { return String(s).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[+d]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var css = document.createElement("style");
  css.textContent =
    "#ssPopBtn{position:fixed;right:14px;bottom:96px;z-index:55;width:56px;height:56px;border-radius:9999px;border:2px solid #f0b000;background:radial-gradient(circle at 30% 25%,#2a3bd0,#141f85);color:#fff;font-size:28px;box-shadow:0 6px 18px rgba(20,31,133,.45);cursor:pointer;animation:ssBob 2.6s ease-in-out infinite}" +
    "#ssPopBtn::after{content:'';position:absolute;inset:-6px;border-radius:9999px;border:2px solid #f0b000;opacity:.6;animation:ssRing 2s ease-out infinite}" +
    "#ssPopBtn .t{position:absolute;right:64px;top:50%;transform:translateY(-50%);background:#fff;color:#141f85;font-weight:700;font-size:12px;line-height:1;padding:6px 10px;border-radius:9999px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.2)}" +
    "@keyframes ssBob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-8px) rotate(4deg)}}" +
    "@keyframes ssRing{0%{transform:scale(.9);opacity:.7}100%{transform:scale(1.5);opacity:0}}" +
    "#ssPop{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#2a3bd0 0%,#141f85 45%,#070b3a 100%);color:#fff;text-align:center;overflow:hidden;animation:ssIn .5s ease-out}" +
    "#ssPop canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    "#ssPop .box{position:relative;z-index:2;padding:24px 20px;max-width:520px;width:100%}" +
    "#ssPop .ic{font-size:84px;line-height:1;animation:ssPop .9s cubic-bezier(.2,1.6,.4,1) both}" +
    "#ssPop img.lg{width:96px;height:96px;border-radius:24px;border:3px solid #f0b000;margin-bottom:8px;animation:ssPop .8s cubic-bezier(.2,1.6,.4,1) both}" +
    "#ssPop .nm{font-family:Galada,'Hind Siliguri',sans-serif;font-size:44px;line-height:1.1;animation:ssUp .7s .3s both}" +
    "#ssPop h2{font-size:38px;font-weight:800;color:#f0b000;margin:10px 0 4px;animation:ssUp .7s .6s both;text-shadow:0 0 24px rgba(240,176,0,.6)}" +
    "#ssPop .sub{font-size:15px;color:#dbe4ff;animation:ssUp .7s .8s both}" +
    "#ssPop ul{list-style:none;margin:16px 0 0;padding:0;font-size:17px}" +
    "#ssPop li{margin:7px 0;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);animation:ssUp .6s both}" +
    "#ssPop .go{display:inline-block;margin-top:20px;padding:14px 26px;border-radius:14px;background:#f0b000;color:#141f85;font-weight:800;font-size:18px;text-decoration:none;animation:ssUp .6s 2.4s both,ssGlow 1.6s 3s ease-in-out infinite}" +
    "#ssPop .ph{margin-top:12px;font-size:clamp(26px,9vw,42px);font-weight:700;color:#dbe4ff;animation:ssUp .6s 2.7s both}" +
    "#ssPop .x{font-size:30px;line-height:1}#ssPop .x,#ssPop .mu{position:absolute;top:12px;z-index:3;width:44px;height:44px;border-radius:9999px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);color:#fff;font-size:20px;cursor:pointer}" +
    "#ssPop .x{right:12px}#ssPop .mu{left:12px}" +
    "#ssPop .rg{position:absolute;left:50%;top:40%;width:80px;height:80px;margin:-40px 0 0 -40px;border-radius:9999px;border:3px solid #f0b000;opacity:0;animation:ssRg 2.4s ease-out infinite}" +
    "@keyframes ssIn{from{opacity:0;transform:scale(1.15)}to{opacity:1;transform:scale(1)}}" +
    "@keyframes ssPop{from{opacity:0;transform:scale(.2) rotate(-25deg)}to{opacity:1;transform:scale(1) rotate(0)}}" +
    "@keyframes ssUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}" +
    "@keyframes ssGlow{0%,100%{box-shadow:0 0 0 0 rgba(240,176,0,.7)}50%{box-shadow:0 0 0 14px rgba(240,176,0,0)}}" +
    "@keyframes ssRg{0%{transform:scale(.4);opacity:.9}100%{transform:scale(9);opacity:0}}" +
    "@media (prefers-reduced-motion:reduce){#ssPopBtn,#ssPopBtn::after,#ssPop,#ssPop *{animation:none!important}}";
  document.head.appendChild(css);

  var btn = document.createElement("button");
  btn.id = "ssPopBtn"; btn.type = "button"; btn.setAttribute("aria-label", POP.tip);
  btn.innerHTML = POP.icon + '<span class="t">' + esc(POP.tip) + "</span>";
  document.body.appendChild(btn);
  setTimeout(function () { var t = btn.querySelector(".t"); if (t) t.style.display = "none"; }, 7000);

  /* ---------- আওয়াজ (ছোট, সিনথেসাইজ করা; ট্যাপের পরই বাজে) ---------- */
  var ac = null;
  function sound() {
    if (get(K_MUTE) === "1") return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ac = new AC(); var n = ac.currentTime;
      var master = ac.createGain(); master.gain.value = 0.22; master.connect(ac.destination);
      var len = Math.floor(ac.sampleRate * 0.7), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ac.createBufferSource(); src.buffer = buf;
      var bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.2; bp.frequency.setValueAtTime(300, n); bp.frequency.exponentialRampToValueAtTime(3500, n + 0.6);
      var gw = ac.createGain(); gw.gain.setValueAtTime(0.0001, n); gw.gain.exponentialRampToValueAtTime(0.9, n + 0.25); gw.gain.exponentialRampToValueAtTime(0.0001, n + 0.7);
      src.connect(bp); bp.connect(gw); gw.connect(master); src.start(n);
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k) {
        var o = ac.createOscillator(), g = ac.createGain(), s = n + 0.55 + k * 0.14;
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.7, s + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.9);
        o.connect(g); g.connect(master); o.start(s); o.stop(s + 1);
      });
      var o2 = ac.createOscillator(), g2 = ac.createGain(), s2 = n + 1.2;
      o2.type = "sine"; o2.frequency.value = 2093; g2.gain.setValueAtTime(0.0001, s2); g2.gain.exponentialRampToValueAtTime(0.35, s2 + 0.02); g2.gain.exponentialRampToValueAtTime(0.0001, s2 + 1.2);
      o2.connect(g2); g2.connect(master); o2.start(s2); o2.stop(s2 + 1.4);
    } catch (e) {}
  }
  function stopSound() { try { if (ac) ac.close(); } catch (e) {} ac = null; }

  /* ---------- কণা (স্ফুলিঙ্গ / কনফেটি) ---------- */
  var raf = 0;
  function particles(cv, mode) {
    var c = cv.getContext("2d"), W = cv.width = cv.offsetWidth * (window.devicePixelRatio > 1 ? 1.5 : 1), H = cv.height = cv.offsetHeight * (window.devicePixelRatio > 1 ? 1.5 : 1), ps = [], N = mode === "celebrate" ? 140 : 90;
    var cols = mode === "celebrate" ? ["#f0b000", "#ff5d73", "#4dd2ff", "#7cffb2", "#fff", "#b388ff"] : ["#f0b000", "#ffd24d", "#fff6c9", "#ffffff"];
    for (var i = 0; i < N; i++) {
      var a = Math.random() * Math.PI * 2, sp = (mode === "celebrate" ? 5 : 7) * (0.4 + Math.random());
      ps.push({ x: W / 2, y: H * 0.4, vx: Math.cos(a) * sp * (W / 400), vy: Math.sin(a) * sp * (W / 400) - (mode === "celebrate" ? 3 : 0), r: 2 + Math.random() * 4, c: cols[i % cols.length], life: 1, rot: Math.random() * 6, vr: (Math.random() - .5) * .4, sq: mode === "celebrate" });
    }
    var f = 0;
    (function step() {
      c.clearRect(0, 0, W, H); f++;
      ps.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += mode === "celebrate" ? 0.12 : 0.05; p.vx *= 0.992; p.life -= mode === "celebrate" ? 0.0035 : 0.009; p.rot += p.vr;
        if (p.life <= 0) return;
        c.globalAlpha = Math.max(0, Math.min(1, p.life)); c.fillStyle = p.c;
        if (p.sq) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); c.restore(); }
        else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); }
      });
      if (f < 420) raf = requestAnimationFrame(step);
    })();
  }

  /* ---------- পুরো-স্ক্রিন দৃশ্য ---------- */
  function open() {
    sset(K_SEEN, POP.id);
    if (btn.parentNode) btn.parentNode.removeChild(btn);
    var logo = ""; try { var im = document.querySelector("header img"); if (im && im.src) logo = im.src; } catch (e) {}
    var ov = document.createElement("div");
    ov.id = "ssPop"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", POP.title);
    var muted = get(K_MUTE) === "1";
    ov.innerHTML =
      (POP.type !== "announce" && !reduce ? "<canvas></canvas>" : "") +
      (POP.type === "announce" ? '<i class="rg"></i><i class="rg" style="animation-delay:.8s"></i><i class="rg" style="animation-delay:1.6s"></i>' : "") +
      '<button type="button" class="mu" aria-label="আওয়াজ">' + (muted ? "🔇" : "🔊") + '</button><button type="button" class="x" aria-label="বন্ধ করুন">&times;</button>' +
      '<div class="box">' + (logo ? '<img class="lg" alt="" src="' + logo + '">' : '<div class="ic">' + POP.icon + "</div>") +
      '<div class="nm">সময় সোপান</div><h2>' + esc(POP.title) + '</h2><div class="sub">' + esc(POP.sub) + "</div><ul>" +
      POP.lines.map(function (l, i) { return '<li style="animation-delay:' + (1.1 + i * 0.3) + 's">' + esc(l) + "</li>"; }).join("") + "</ul>" +
      (POP.link ? '<a class="go" href="' + esc(POP.link) + '">' + esc(POP.linkLabel || "দেখুন") + " →</a>" : "") +
      (POP.phone ? '<div class="ph">ফোন: ' + bn(POP.phone) + "</div>" : "") + "</div>";
    document.body.appendChild(ov);
    var prevOv = document.body.style.overflow; document.body.style.overflow = "hidden";
    function close() { cancelAnimationFrame(raf); stopSound(); document.removeEventListener("keydown", key); document.body.style.overflow = prevOv; if (ov.parentNode) ov.parentNode.removeChild(ov); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    ov.querySelector(".x").onclick = close;
    ov.querySelector(".go") && ov.querySelector(".go").addEventListener("click", close);
    ov.querySelector(".mu").onclick = function () {
      var m = get(K_MUTE) === "1"; set(K_MUTE, m ? "0" : "1"); this.textContent = m ? "🔊" : "🔇";
      if (m) sound(); else stopSound();
    };
    var cv = ov.querySelector("canvas"); if (cv) particles(cv, POP.type);
    sound();
  }
  btn.addEventListener("click", open);
  if (preview) setTimeout(open, 400);
})();
