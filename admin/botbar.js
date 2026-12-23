/* অ্যাডমিন ও শিক্ষক প্যানেলের নিচের ভাসমান ৫-বাটন বার — সক্রিয় ট্যাবটি গোল-বড় (শুধু চিহ্ন), ট্যাব বদলালে গোলটি গড়িয়ে যায় */
(function () {
  "use strict";
  var st = document.createElement("style");
  st.textContent = "#tabs{background:transparent!important;border:0!important;pointer-events:none;left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;padding:0!important}"
    + "#tabs>div{pointer-events:auto;grid-template-columns:repeat(5,1fr);align-items:end;padding:8px 4px 6px;background:rgba(255,255,255,.97);border-radius:34px;box-shadow:inset 0 2px 0 #fff,0 5px 0 rgba(15,23,90,.08),0 14px 30px rgba(15,23,90,.28)}"
    + "#tabs>div>button{position:relative;height:56px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding:4px 0!important;min-width:0;background:none;border:0;color:#6b7194!important;font-weight:600}"
    + "#tabs>div>button .text-xl{font-size:22px}"
    + "#tabs>div>button.font-bold>span{opacity:0}"
    + "#tabs>div>button:not(.font-bold)>span:last-child{animation:tbf .28s ease}"
    + "@keyframes tbf{from{opacity:0}to{opacity:1}}"
    + "#tbPk{position:absolute;left:0;bottom:22px;width:58px;height:58px;margin-left:-29px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 25%,#2d3fd0,#0b1450);border:4px solid #fff;box-shadow:0 5px 0 rgba(0,0,0,.28),0 10px 20px rgba(15,23,90,.4),inset 0 2px 0 rgba(255,255,255,.35);pointer-events:none;transition:left .36s cubic-bezier(.4,.1,.2,1)}"
    + "#tbPk span{font-size:26px;line-height:1;color:#fff;transition:opacity .14s}"
    + "#view{padding-bottom:calc(150px + env(safe-area-inset-bottom))!important}";
  document.head.appendChild(st);

  var nav = document.getElementById("tabs"); if (!nav) return;
  var pk = document.createElement("div"); pk.id = "tbPk"; pk.innerHTML = "<span></span>"; nav.appendChild(pk);
  var ic = pk.firstChild, cur = "", first = true, tm = 0;
  function sync() {
    var b = nav.querySelector("button.font-bold"); if (!b) return;
    var key = b.dataset.tab, ico = (b.querySelector("span") || {}).innerHTML || "";
    var n = nav.getBoundingClientRect(), r = b.getBoundingClientRect();
    var x = Math.round(r.left - n.left + r.width / 2);
    if (first) { pk.style.transition = "none"; pk.style.left = x + "px"; ic.innerHTML = ico; void pk.offsetWidth; pk.style.transition = ""; first = false; cur = key; return; }
    pk.style.left = x + "px";
    if (key !== cur) { cur = key; ic.style.opacity = 0; clearTimeout(tm); tm = setTimeout(function () { ic.innerHTML = ico; ic.style.opacity = 1; }, 140); }
  }
  new MutationObserver(function () { sync(); }).observe(nav, { childList: true, subtree: true });
  window.addEventListener("resize", sync);
  sync();
})();
