/* ফোনের নিচের ভাসমান ৫-বাটন বার (অ্যাডমিনের মতো): হোম • পরীক্ষা • সাইন ইন/আমার পাতা • লেসন • সোপান বট */
(function () {
  "use strict";
  if (document.getElementById("bnBar")) return;
  var page = (location.pathname.split("/").pop() || "index.html").replace(/^$/, "index.html");
  var css = document.createElement("style");
  css.textContent = "#bnBar{display:none}"
    + "@media(max-width:1023px){"
    + "#bnBar{position:fixed;left:0;right:0;bottom:0;z-index:58;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:6px 8px calc(6px + env(safe-area-inset-bottom));max-width:none;margin:0;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.92);border-width:1px 0 0;border-radius:26px 26px 0 0;box-shadow:0 -8px 26px rgba(20,31,133,.16)}"
    + "#bnBar>a,#bnBar>button{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:9px 0;border:0;background:none;color:#6b7194;font-size:11px;font-weight:600;font-family:inherit;text-decoration:none;cursor:pointer;min-width:0;border-radius:24px;transition:color .25s}"
    + "#bnBar i{font-style:normal;font-size:21px;line-height:1.15}"
    + "#bnBar span{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}"
    + "#bnBar .on{color:#0b1450;font-weight:800}"
    + "#bnPk{position:absolute;z-index:0;top:6px;bottom:calc(6px + env(safe-area-inset-bottom));left:0;width:0;border-radius:24px;background:linear-gradient(180deg,#f6c945,#f0b000);box-shadow:0 6px 14px rgba(240,176,0,.45);opacity:0;pointer-events:none;transition:left .36s cubic-bezier(.4,0,.2,1),width .36s cubic-bezier(.4,0,.2,1),opacity .2s}"
    + "#bnPk.v{opacity:1}"
    + "html.dark #bnBar{background:rgba(22,29,62,.78);border-color:rgba(255,255,255,.10)}html.dark #bnBar>a,html.dark #bnBar>button{color:#a9b2e8}html.dark #bnBar .on{color:#0c1458}"
    + "#authBtn{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;overflow:hidden!important;padding:0!important;border:0!important}"
    + "body{padding-bottom:calc(92px + env(safe-area-inset-bottom))!important}"
    + "#botBtn{display:none!important}.wa-pulse{bottom:calc(82px + env(safe-area-inset-bottom))!important}#ssPopBtn{bottom:calc(148px + env(safe-area-inset-bottom))!important}#ssInstBtn{bottom:calc(212px + env(safe-area-inset-bottom))!important}#toTop{bottom:calc(268px + env(safe-area-inset-bottom))!important}"
    + "}";
  document.head.appendChild(css);

  var on = function (h) { return page === h.split("#")[0] ? "on" : ""; };
  var nav = document.createElement("nav");
  nav.id = "bnBar"; nav.setAttribute("aria-label", "নিচের নেভিগেশন");
  nav.innerHTML = '<a href="index.html" class="' + on("index.html") + '"><i>🏠</i><span>হোম</span></a>'
    + '<a href="exams.html" class="' + on("exams.html") + '"><i>📝</i><span>পরীক্ষা</span></a>'
    + '<button type="button" id="bnMe" aria-label="সাইন ইন"><i id="bnIc">👤</i><span id="bnNm">সাইন ইন</span></button>'
    + '<a href="lessons.html" class="' + on("lessons.html") + '"><i>🎬</i><span>লেসন</span></a>'
    + '<button type="button" id="bnBot" aria-label="সোপান বট"><i>🤖</i><span>সোপান বট</span></button>';
  (document.body||document.documentElement).appendChild(nav);

  var pk = document.createElement("div"); pk.id = "bnPk"; nav.appendChild(pk);
  var links = [].slice.call(nav.children).filter(function (x) { return x.tagName === "A"; });
  function ssg(k, v) { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function at(a, anim) {
    if (!a) { pk.classList.remove("v"); return; }
    var n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (!anim) pk.style.transition = "none";
    pk.style.left = Math.round(r.left - n.left) + "px"; pk.style.width = Math.round(r.width) + "px";
    pk.classList.add("v");
    if (!anim) { void pk.offsetWidth; pk.style.transition = ""; }
  }
  function init() {
    var a = nav.querySelector("a.on"), pi = parseInt(ssg("bn_cur"), 10), ci = links.indexOf(a);
    if (a && links[pi] && pi !== ci) { at(links[pi], false); setTimeout(function () { at(a, true); }, 60); }
    else at(a, false);
    ssg("bn_cur", ci);
  }
  nav.addEventListener("click", function (e) { var t = e.target.closest("#bnBar>a"); if (!t) return; nav.querySelectorAll(".on").forEach(function (x) { x.classList.remove("on"); }); t.classList.add("on"); ssg("bn_cur", links.indexOf(t)); at(t, true); });
  window.addEventListener("resize", function () { at(nav.querySelector("a.on"), false); });
  window.addEventListener("pageshow", function () { at(nav.querySelector("a.on"), false); });
  setTimeout(init, 30);
  document.getElementById("bnBot").onclick = function () { var b = document.getElementById("botBtn"); if (b) b.click(); };
  var auth = null;
  var me = document.getElementById("bnMe");
  me.onclick = function () { var a = document.getElementById("authBtn"); if (a) a.click(); else location.href = "exams.html"; };
  function sync() {
    var a = document.getElementById("authBtn"), t = a ? (a.textContent || "").replace(/\s+/g, " ").trim() : "";
    var signed = t && !/সাইন\s*ইন/.test(t) && !/sign/i.test(t);
    document.getElementById("bnIc").textContent = signed ? "🙋" : "👤";
    document.getElementById("bnNm").textContent = signed ? "আমার পাতা" : "সাইন ইন";
    me.setAttribute("aria-label", signed ? "আমার পাতা" : "সাইন ইন");
  }
  sync();
  function hook() { var a = document.getElementById("authBtn"); if (a && a !== auth) { auth = a; new MutationObserver(sync).observe(a, { childList: true, characterData: true, subtree: true }); sync(); } }
  hook(); document.addEventListener("DOMContentLoaded", function () { hook(); init(); });
  setInterval(function () { hook(); sync(); }, 2000);
})();

/* শিক্ষার্থীর পাতার হাজিরায় আগের লেবেল "দেরি (উপস্থিত গণ্য)" এখন "ছুটিতে ছিল" — সার্ভার ছুটির দিনগুলো ওই ঘরেই পাঠায় */
(function () {
  "use strict";
  var RE = /^দেরি \(উপস্থিত গণ্য\)/;
  function fix() {
    var ps = document.querySelectorAll("p.text-amber-700");
    for (var i = 0; i < ps.length; i++) {
      var t = ps[i].textContent || "";
      if (RE.test(t)) ps[i].textContent = t.replace(RE, "ছুটিতে ছিল (গণনার বাইরে)");
    }
  }
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
  fix();
})();
