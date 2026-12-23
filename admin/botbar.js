/* অ্যাডমিন ও শিক্ষক প্যানেলের নিচের ভাসমান ৫-বাটন বার (মাঝে উঁচু বাটন) — শুধু চেহারা */
(function () {
  "use strict";
  var st = document.createElement("style");
  st.textContent = "#tabs{background:transparent!important;border:0!important;pointer-events:none;left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;padding:0!important}"
    + "#tabs>div{pointer-events:auto;grid-template-columns:1fr 1fr 82px 1fr 1fr;align-items:end;padding:8px 4px 6px;background:rgba(255,255,255,.97);border-radius:34px;box-shadow:inset 0 2px 0 #fff,0 5px 0 rgba(15,23,90,.08),0 14px 30px rgba(15,23,90,.28)}"
    + "#tabs>div>button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 0!important;min-width:0;background:none;border:0;color:#6b7194!important;font-weight:600}"
    + "#tabs>div>button.font-bold{color:#0b1450!important;font-weight:800}"
    + "#tabs>div>button .text-xl{font-size:22px}"
    + "#tabs>div>button.tb-mid{position:relative;height:56px;padding:0!important}"
    + "#tabs>div>button.tb-mid>span:first-child{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:74px;height:74px;border-radius:50%;display:flex!important;align-items:center;justify-content:center;font-size:28px!important;background:radial-gradient(circle at 35% 25%,#2d3fd0,#0b1450);border:4px solid #fff;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.28),0 10px 20px rgba(15,23,90,.4),inset 0 2px 0 rgba(255,255,255,.3);transition:transform .08s}"
    + "#tabs>div>button.tb-mid:active>span:first-child{transform:translateX(-50%) translateY(3px)}"
    + "#tabs>div>button.tb-mid>span:last-child{position:absolute;left:0;right:0;bottom:-4px;text-align:center}"
    + "#tabs>div>button.tb-mid.font-bold>span:first-child{background:radial-gradient(circle at 35% 25%,#f5c84a,#b8860b);color:#0b1450}"
    + "#view{padding-bottom:calc(150px + env(safe-area-inset-bottom))!important}";
  document.head.appendChild(st);
})();
