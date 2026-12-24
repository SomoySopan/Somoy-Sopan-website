/* সময় সোপান — খোলার পর্দা: পুরো পর্দা গাঢ় নীল, মাঝে সাদা জায়গায় লোগো, চারপাশে ঘড়ির দাগ লোডিংয়ের মতো জ্বলে */
(function () {
  "use strict";
  if (window.__ssSplash) return; window.__ssSplash = 1;
  /* শুধু প্রথমবার ঢুকলে (প্রতিবার অ্যাপ/ট্যাব নতুন খুললে); পেজ বদলালে নয় */
  var skip = false;
  try {
    var now = Date.now(), last = +localStorage.getItem("ss_sp_t") || 0;
    if (sessionStorage.getItem("ss_sp") === "1" || now - last < 45000) skip = true;   // এই ট্যাবে আগেই এসেছে, অথবা এইমাত্র সাইটেই ছিলেন (পেজ বদল)
    sessionStorage.setItem("ss_sp", "1");
    var beat = function () { try { localStorage.setItem("ss_sp_t", String(Date.now())); } catch (e) {} };
    beat(); setInterval(beat, 5000);
    window.addEventListener("pagehide", beat);
    document.addEventListener("visibilitychange", beat);
  } catch (e) {}
  if (skip) return;
  var cs = document.currentScript, base = "";
  try { base = cs && cs.src ? cs.src.replace(/[^\/?#]*([?#].*)?$/, "") : ""; } catch (e) {}
  var N = 60, DUR = 1.5, cx = 168.4, cy = 209.6, R1 = 268, R2 = 304;
  var tk = "";
  for (var i = 0; i < N; i++) {
    var maj = i % 5 === 0, r1 = maj ? R1 - 22 : R1 - 6, a = (i / N) * Math.PI * 2;
    tk += '<line class="sp-tk" x1="' + (cx + Math.sin(a) * r1).toFixed(1) + '" y1="' + (cy - Math.cos(a) * r1).toFixed(1) + '" x2="' + (cx + Math.sin(a) * R2).toFixed(1) + '" y2="' + (cy - Math.cos(a) * R2).toFixed(1) + '" stroke-width="' + (maj ? 11 : 5) + '" style="animation-delay:-' + (DUR - (i / N) * DUR).toFixed(3) + 's"/>';
  }
  var css = "#ssSplash{position:fixed;inset:0;z-index:2147483000;background:#0b1450;background:radial-gradient(circle at 50% 35%,#1b2aa6,#0b1450 70%);display:flex;align-items:center;justify-content:center;transition:opacity .4s ease}"
    + "#ssSplash.out{opacity:0;pointer-events:none}"
    + "#ssSplash .sp-p{width:min(78vw,340px);aspect-ratio:1;background:#fff;border-radius:16%;box-shadow:0 18px 50px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;overflow:hidden}"
    + "#ssSplash svg{width:100%;height:100%;display:block}"
    + "#ssSplash .sp-tk{stroke:#2a3cbe;opacity:.14;animation:sptk " + DUR + "s linear infinite}"
    + "@keyframes sptk{0%{opacity:1}40%{opacity:.14}100%{opacity:.14}}";
  var el = document.createElement("div"); el.id = "ssSplash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = "<style>" + css + '</style><div class="sp-p"><svg viewBox="-195 -175 770 770" xmlns="http://www.w3.org/2000/svg"><image href="' + base + 'logo-mark.png" x="0" y="0" width="520" height="501"/>' + tk + "</svg></div>";
  (document.body || document.documentElement).appendChild(el);
  var t0 = Date.now(), done = false;
  function hide() {
    if (done) return; done = true;
    var wait = Math.max(0, 1200 - (Date.now() - t0));
    setTimeout(function () { el.classList.add("out"); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450); }, wait);
  }
  if (document.readyState === "complete") hide(); else window.addEventListener("load", hide);
  setTimeout(hide, 6000);
})();
