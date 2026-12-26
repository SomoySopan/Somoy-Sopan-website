/* নাম-পরিচয়হীন ভিজিটর গণনা: প্রতি পেজ খোলায় একটি ছোট অনুরোধ (অ্যাডমিন ব্রাউজার বাদ) */
(function () {
  try {
    if (localStorage.getItem("ss_nc") === "1") return;
    var api = (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; if (!api) return;
    var v = localStorage.getItem("ss_vid");
    if (!v) { v = (Math.random().toString(36).slice(2, 10) + Date.now().toString(36)).slice(0, 24); localStorage.setItem("ss_vid", v); }
    var pg = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
    /* শুধু মোটা, নাম-পরিচয়হীন তথ্য: ডিভাইসের ধরন, সিস্টেম, ব্রাউজার, ভাষা, পর্দার মাপ (ধাপে), সময়-অঞ্চল, কোথা থেকে এল (শুধু সাইটের নাম)। আইপি/সঠিক অবস্থান/আঙুলের ছাপ নেওয়া হয় না। */
    var ua = navigator.userAgent || "", w = Math.min(screen.width || 0, screen.height || 0), h = Math.max(screen.width || 0, screen.height || 0), ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; if (ref === location.hostname) ref = ""; } catch (e) {}
    var dv = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? "ট্যাবলেট" : /Mobi|Android|iPhone/i.test(ua) ? "মোবাইল" : "কম্পিউটার";
    var os = /Android/i.test(ua) ? "Android" : /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Windows/i.test(ua) ? "Windows" : /Mac OS/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : "অন্য";
    var br = /Edg\//i.test(ua) ? "Edge" : /OPR\/|Opera/i.test(ua) ? "Opera" : /SamsungBrowser/i.test(ua) ? "Samsung" : /Firefox/i.test(ua) ? "Firefox" : /Chrome|CriOS/i.test(ua) ? "Chrome" : /Safari/i.test(ua) ? "Safari" : "অন্য";
    var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    var q = { d: dv, o: os, b: br, l: (navigator.language || "").slice(0, 8), s: (Math.round(w / 100) * 100) + "x" + (Math.round(h / 100) * 100), z: tz, r: ref };
    var qs = Object.keys(q).map(function (k) { return k + "=" + encodeURIComponent(q[k]); }).join("&");
    fetch(api + (api.indexOf("?") > -1 ? "&" : "?") + "action=hit&v=" + encodeURIComponent(v) + "&pg=" + encodeURIComponent(pg) + "&" + qs, { mode: "no-cors", keepalive: true }).catch(function () {});
  } catch (e) {}
})();
