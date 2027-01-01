/* শুধু ১ জানুয়ারি ২০২৭ (ঢাকার সময়): হ্যাপি নিউ ইয়ার বার্তা — প্রতিবার সাইটে ঢুকলে (নতুন সেশনে) দেখায় */
(function () {
  "use strict";
  var d; try { d = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date()); } catch (e) { return; }
  if (d !== "2027-01-01" || window.__ny) return; window.__ny = 1;
  try { if (sessionStorage.getItem("ss_ny27")) return; sessionStorage.setItem("ss_ny27", "1"); } catch (e) {}
  function go() {
    var st = document.createElement("style");
    st.textContent = ".ny-bg{position:fixed;inset:0;z-index:2147483200;background:rgba(8,12,50,.78);display:flex;align-items:center;justify-content:center;padding:18px;animation:nyf .4s}@keyframes nyf{from{opacity:0}}.ny-box{position:relative;max-width:360px;width:100%;background:linear-gradient(160deg,#10206e,#1b2aa6);color:#fff;border:2px solid #f6c445;border-radius:22px;padding:26px 20px 20px;text-align:center;box-shadow:0 20px 50px -10px #000a;font-family:inherit;overflow:hidden;animation:nyp .5s cubic-bezier(.2,1.4,.4,1)}@keyframes nyp{from{transform:scale(.6);opacity:0}}.ny-box h2{font-size:26px;font-weight:800;color:#ffd66b;margin:6px 0}.ny-box p{font-size:15px;line-height:1.6;margin:8px 0}.ny-box button{margin-top:10px;background:#f6c445;color:#1a2050;border:0;border-radius:999px;padding:10px 26px;font-size:16px;font-weight:700}.ny-c{position:absolute;top:-10px;width:8px;height:12px;opacity:.9;animation:nyd linear forwards}@keyframes nyd{to{transform:translateY(420px) rotate(540deg);opacity:0}}";
    document.head.appendChild(st);
    var o = document.createElement("div"); o.className = "ny-bg";
    o.innerHTML = "<div class='ny-box'><div style='font-size:44px'>🎆🎉</div><h2>শুভ নববর্ষ ২০২৭!</h2><p>সময় সোপান পরিবারের পক্ষ থেকে সবাইকে ইংরেজি নতুন বছরের আন্তরিক শুভেচ্ছা। নতুন বছর হোক নতুন স্বপ্ন ও সাফল্যের।</p><p style='color:#ffd66b;font-weight:600'>স্বপ্ন থেকে সাফল্যে, পাশে আছে সময় সোপান</p><button type='button'>ধন্যবাদ ✨</button></div>";
    var box = o.firstChild, cols = ["#f6c445", "#ff5a7a", "#4ad1ff", "#7dff9a", "#fff"];
    for (var i = 0; i < 40; i++) { var c = document.createElement("i"); c.className = "ny-c"; c.style.cssText = "left:" + Math.random() * 100 + "%;background:" + cols[i % 5] + ";animation-duration:" + (2 + Math.random() * 2.5) + "s;animation-delay:" + Math.random() * 1.2 + "s"; box.appendChild(c); }
    var close = function () { o.remove(); }; o.onclick = function (e) { if (e.target === o || e.target.tagName === "BUTTON") close(); };
    document.body.appendChild(o);
  }
  if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
})();
