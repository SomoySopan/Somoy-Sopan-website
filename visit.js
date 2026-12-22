/* নাম-পরিচয়হীন ভিজিটর গণনা: প্রতি পেজ খোলায় একটি ছোট অনুরোধ (অ্যাডমিন ব্রাউজার বাদ) */
(function () {
  try {
    if (localStorage.getItem("ss_nc") === "1") return;
    var api = (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; if (!api) return;
    var v = localStorage.getItem("ss_vid");
    if (!v) { v = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 24); localStorage.setItem("ss_vid", v); }
    var pg = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
    fetch(api + (api.indexOf("?") > -1 ? "&" : "?") + "action=hit&v=" + encodeURIComponent(v) + "&pg=" + encodeURIComponent(pg), { mode: "no-cors", keepalive: true }).catch(function () {});
  } catch (e) {}
})();
