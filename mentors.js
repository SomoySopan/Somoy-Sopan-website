/* মেন্টর/শিক্ষক পরিচিতি: "টাইমড কার্ড ওপেনিং" — বড় মঞ্চে একজন, পাশে ছোট কার্ড; নির্দিষ্ট সময় পর পরেরজন খোলে।
   মূল তালিকা (#mentors) যেমন আছে তেমনই থাকে (লুকানো), এখান থেকে তথ্য পড়ে নেওয়া হয়। */
(function () {
  "use strict";
  var src = null, stage = null, items = [], cur = 0, timer = 0, paused = false, t0 = 0, SEC = 7, raf = 0;
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BN = "০১২৩৪৫৬৭৮৯", bn = function (n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); };

  var st = document.createElement("style");
  st.textContent = "#mentors.mt-src{display:none!important}"
    + ".mt-st{position:relative;max-width:56rem;margin:0 auto;border-radius:28px;overflow:hidden;background:#0b1450;color:#fff;box-shadow:0 18px 44px rgba(11,20,80,.35);isolation:isolate}"
    + ".mt-bg{position:absolute;inset:0;background-size:cover;background-position:center 18%;opacity:0;transform:scale(1.08);transition:opacity .7s ease,transform 1.2s ease;z-index:-2}"
    + ".mt-bg.on{opacity:1;transform:scale(1)}"
    + ".mt-sh{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(11,20,80,.15) 0%,rgba(11,20,80,.55) 48%,rgba(7,12,50,.94) 100%)}"
    + ".mt-top{min-height:330px;padding:20px 20px 0;display:flex;flex-direction:column;justify-content:flex-end}"
    + ".mt-tag{width:34px;height:3px;background:#f0b000;border-radius:3px;margin-bottom:10px}"
    + ".mt-nm{font-size:2rem;font-weight:800;line-height:1.15;text-shadow:0 2px 12px rgba(0,0,0,.5);animation:mtup .55s cubic-bezier(.2,.8,.2,1) both}"
    + ".mt-q{margin-top:6px;font-weight:600;color:#ffd466;animation:mtup .55s .06s both}"
    + ".mt-ex{margin-top:4px;font-size:.9rem;opacity:.92;animation:mtup .55s .12s both}"
    + "@keyframes mtup{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}"
    + ".mt-row{display:flex;gap:10px;overflow-x:auto;padding:14px 20px 10px;scrollbar-width:none;scroll-snap-type:x proximity}.mt-row::-webkit-scrollbar{display:none}"
    + ".mt-c{flex:0 0 auto;width:84px;height:112px;border-radius:16px;background-size:cover;background-position:center top;border:2px solid rgba(255,255,255,.28);position:relative;overflow:hidden;cursor:pointer;scroll-snap-align:start;transition:transform .35s,border-color .35s,opacity .35s;opacity:.78;padding:0}"
    + ".mt-c.on{border-color:#f0b000;transform:translateY(-6px) scale(1.06);opacity:1}"
    + ".mt-c span{position:absolute;left:0;right:0;bottom:0;padding:14px 5px 5px;font-size:10.5px;font-weight:700;line-height:1.2;text-align:center;background:linear-gradient(0deg,rgba(0,0,0,.78),transparent);color:#fff}"
    + ".mt-ft{display:flex;align-items:center;gap:12px;padding:6px 20px 16px}"
    + ".mt-ar{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.12);color:#fff;font-size:20px;line-height:1;cursor:pointer;flex:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}"
    + ".mt-pl{flex:1;height:3px;background:rgba(255,255,255,.25);border-radius:3px;overflow:hidden}.mt-pl i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f0b000,#ffd466)}"
    + ".mt-no{font-weight:800;font-size:1.05rem;min-width:2.4em;text-align:right}"
    + "@media(min-width:768px){.mt-top{min-height:380px;padding:28px 32px 0}.mt-nm{font-size:2.8rem}.mt-row{padding:16px 32px 10px}.mt-c{width:110px;height:146px}.mt-ft{padding:6px 32px 20px}}"
    + "@media(prefers-reduced-motion:reduce){.mt-nm,.mt-q,.mt-ex{animation:none}.mt-bg{transition:none}}";
  (document.head || document.documentElement).appendChild(st);

  function read() {
    var out = [];
    [].slice.call(src.children).forEach(function (c) {
      var im = c.querySelector("img"); if (!im || !im.getAttribute("src")) return;
      var lines = [].slice.call(c.querySelectorAll("*")).filter(function (e) { return !e.children.length && e.tagName !== "IMG"; }).map(function (e) { return (e.textContent || "").trim(); }).filter(Boolean);
      out.push({ img: im.getAttribute("src"), name: lines[0] || "", q: lines[1] || "", ex: lines[2] || "" });
    });
    return out;
  }
  function build() {
    var d = read(); if (!d.length) return;
    var sig = d.map(function (x) { return x.name + x.img.length; }).join("|");
    if (stage && stage.__sig === sig) return;
    items = d; if (stage) stage.remove();
    stage = document.createElement("div"); stage.className = "mt-st"; stage.__sig = sig;
    stage.setAttribute("role", "region"); stage.setAttribute("aria-label", "আমাদের মেন্টর");
    stage.innerHTML = items.map(function (x, i) { return '<div class="mt-bg" data-i="' + i + '"></div>'; }).join("") + '<div class="mt-sh"></div>'
      + '<div class="mt-top" aria-live="polite"><div class="mt-tag"></div><div class="mt-nm"></div><div class="mt-q"></div><div class="mt-ex"></div></div>'
      + '<div class="mt-row">' + items.map(function (x, i) { return '<button type="button" class="mt-c" data-i="' + i + '" aria-label="' + x.name.replace(/"/g, "") + '"><span></span></button>'; }).join("") + "</div>"
      + '<div class="mt-ft"><button type="button" class="mt-ar" data-d="-1" aria-label="আগের">‹</button><button type="button" class="mt-ar" data-d="1" aria-label="পরের">›</button><div class="mt-pl"><i></i></div><div class="mt-no"></div></div>';
    items.forEach(function (x, i) {
      var u = 'url("' + x.img + '")';
      stage.querySelector('.mt-bg[data-i="' + i + '"]').style.backgroundImage = u;
      var c = stage.querySelector('.mt-c[data-i="' + i + '"]'); c.style.backgroundImage = u; c.querySelector("span").textContent = x.name;
    });
    src.parentNode.insertBefore(stage, src); src.classList.add("mt-src");
    stage.addEventListener("click", function (e) {
      var c = e.target.closest(".mt-c"), a = e.target.closest(".mt-ar");
      if (c) show(+c.dataset.i, true); else if (a) show((cur + +a.dataset.d + items.length) % items.length, true);
    });
    var x0 = 0;
    stage.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; paused = true; }, { passive: true });
    stage.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) show((cur + (dx < 0 ? 1 : -1) + items.length) % items.length, true); setTimeout(function () { paused = false; t0 = Date.now(); }, 2500); }, { passive: true });
    stage.addEventListener("mouseenter", function () { paused = true; }); stage.addEventListener("mouseleave", function () { paused = false; t0 = Date.now(); });
    show(Math.min(cur, items.length - 1), true);
    if (!raf) tick();
  }
  function show(i, reset) {
    cur = i; var bs = stage.querySelectorAll(".mt-bg"), cs = stage.querySelectorAll(".mt-c"), it = items[i];
    bs.forEach(function (b, k) { b.classList.toggle("on", k === i); });
    cs.forEach(function (c, k) { c.classList.toggle("on", k === i); });
    var top = stage.querySelector(".mt-top"), cl = top.cloneNode(true); // নতুন করে অ্যানিমেশন চালাতে
    top.querySelector(".mt-nm").textContent = it.name; top.querySelector(".mt-q").textContent = it.q; top.querySelector(".mt-ex").textContent = it.ex;
    ["mt-nm", "mt-q", "mt-ex"].forEach(function (k) { var e = top.querySelector("." + k); e.style.animation = "none"; void e.offsetWidth; e.style.animation = ""; });
    stage.querySelector(".mt-no").textContent = bn(i + 1) + "/" + bn(items.length);
    var c = cs[i], row = stage.querySelector(".mt-row"); if (c) row.scrollTo({ left: c.offsetLeft - 20, behavior: "smooth" });
    if (reset) t0 = Date.now();
  }
  function tick() {
    raf = requestAnimationFrame(tick);
    if (!stage || !stage.isConnected) return;
    var bar = stage.querySelector(".mt-pl i");
    if (paused || REDUCE || document.hidden || items.length < 2) { if (bar && (REDUCE || items.length < 2)) bar.style.width = "100%"; return; }
    var r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) { t0 = Date.now(); return; }   // স্ক্রিনে না থাকলে চলে না
    var p = (Date.now() - t0) / (SEC * 1000);
    if (p >= 1) { show((cur + 1) % items.length, true); p = 0; }
    bar.style.width = (p * 100) + "%";
  }
  function init() {
    if (window.__ssMt) { build(); return; } window.__ssMt = 1;
    src = document.getElementById("mentors"); if (!src) return;
    new MutationObserver(function () { clearTimeout(init.t); init.t = setTimeout(build, 80); }).observe(src, { childList: true });
    build();
  }
  if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init);
  setTimeout(init, 1500);
})();
