/* ফোনের নিচের ভাসমান ৫-বাটন নেভিগেশন বার: পরীক্ষা • লেসন • (সাইন ইন/নাম) • ভর্তি • কোর্সসমূহ */
(function () {
  "use strict";
  if (document.getElementById("bnBar")) return;
  var page = (location.pathname.split("/").pop() || "index.html").replace(/^$/, "index.html");
  var css = document.createElement("style");
  css.textContent = "#bnBar{display:none}"
    + "@media(max-width:1023px){"
    + "#bnBar{position:fixed;left:10px;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:58;display:grid;grid-template-columns:1fr 1fr 82px 1fr 1fr;align-items:end;padding:8px 4px 6px;background:rgba(255,255,255,.97);border-radius:34px;box-shadow:inset 0 2px 0 #fff,0 5px 0 rgba(15,23,90,.08),0 14px 30px rgba(15,23,90,.28)}"
    + "#bnBar a,#bnBar button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 0;border:0;background:none;color:#6b7194;font-size:12px;font-weight:600;font-family:inherit;text-decoration:none;cursor:pointer;min-width:0}"
    + "#bnBar i{font-style:normal;font-size:22px;line-height:1.1}"
    + "#bnBar>a,#bnBar>button:not(.mid){position:relative;height:56px;justify-content:flex-end}"
    + "#bnBar .on{color:#0b1450;font-weight:800}"
    + "#bnBar .on i{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:radial-gradient(circle at 35% 25%,#2d3fd0,#0b1450);border:4px solid #fff;box-shadow:0 5px 0 rgba(0,0,0,.28),0 10px 20px rgba(15,23,90,.4),inset 0 2px 0 rgba(255,255,255,.35);filter:none}"
    + "#bnBar .mid{position:relative;height:56px;padding:0}"
    + "#bnBar .mid b{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:74px;height:74px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:radial-gradient(circle at 35% 25%,#2d3fd0,#0b1450);border:4px solid #fff;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.28),0 10px 20px rgba(15,23,90,.4),inset 0 2px 0 rgba(255,255,255,.35)}"
    + "#bnBar .mid:active b{transform:translateX(-50%) translateY(3px)}"
    + "#bnBar .mid b em{font-style:normal;font-size:24px;line-height:1}"
    + "#bnBar .mid b span{font-size:10px;font-weight:700;max-width:62px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + "#authBtn{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important;padding:0!important;border:0!important}"
    + "body{padding-bottom:calc(150px + env(safe-area-inset-bottom))!important}"
    + "#botBtn{display:none!important}.wa-pulse{bottom:106px!important}#ssPopBtn{bottom:172px!important}#ssInstBtn{bottom:236px!important}#toTop{bottom:292px!important}"
    + "}";
  document.head.appendChild(css);

  var on = function (h) { return page === h.split("#")[0] ? "on" : ""; };
  var nav = document.createElement("nav");
  nav.id = "bnBar"; nav.setAttribute("aria-label", "নিচের নেভিগেশন");
  nav.innerHTML = '<a href="exams.html" class="' + on("exams.html") + '"><i>📝</i><span>পরীক্ষা</span></a>'
    + '<a href="lessons.html" class="' + on("lessons.html") + '"><i>🎬</i><span>লেসন</span></a>'
    + '<button type="button" id="bnMe" class="mid" aria-label="সাইন ইন"><b><em id="bnIc">👤</em><span id="bnNm">সাইন ইন</span></b></button>'
    + '<button type="button" id="bnBot" aria-label="সময় বট"><i>🤖</i><span>সময় বট</span></button>'
    + '<a href="index.html#programs"><i>📚</i><span>কোর্সসমূহ</span></a>';
  document.body.appendChild(nav);

  nav.addEventListener("click", function (e) { var t = e.target.closest("#bnBar>a"); if (!t) return; nav.querySelectorAll(".on").forEach(function (x) { x.classList.remove("on"); }); t.classList.add("on"); });
  document.getElementById("bnBot").onclick = function () { var b = document.getElementById("botBtn"); if (b) b.click(); };
  var auth = document.getElementById("authBtn");
  var me = document.getElementById("bnMe");
  me.onclick = function () { var a = document.getElementById("authBtn"); if (a) a.click(); else location.href = "exams.html"; };
  function sync() {
    var a = document.getElementById("authBtn"), t = a ? (a.textContent || "").replace(/\s+/g, " ").trim() : "";
    var signed = t && !/সাইন\s*ইন/.test(t) && !/sign/i.test(t);
    document.getElementById("bnIc").textContent = signed ? t.charAt(0).toUpperCase() : "👤";
    document.getElementById("bnNm").textContent = signed ? t.split(" ")[0] : "সাইন ইন";
    me.setAttribute("aria-label", signed ? t : "সাইন ইন");
  }
  sync();
  if (auth) new MutationObserver(sync).observe(auth, { childList: true, characterData: true, subtree: true });
  setInterval(sync, 2000);
})();
