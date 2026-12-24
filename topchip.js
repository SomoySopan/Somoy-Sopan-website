/* হেডারে টোকেন 🪙 ও নোটিফিকেশন 🔔 চিপ (নাম/সাইন ইন বোতাম আগের জায়গাতেই থাকে) */
(function () {
  "use strict";
  var API = (typeof CONFIG !== "undefined" && CONFIG.examApi) || "";
  var auth = document.getElementById("authBtn"), menu = document.getElementById("menuBtn");
  var host = (auth && auth.parentElement) || (menu && menu.parentElement);
  if (!host || !API || document.getElementById("tcWrap")) return;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };

  var st = document.createElement("style");
  st.textContent = ".tc-wrap{display:flex;align-items:center;gap:6px}.tc-chip{position:relative;display:inline-flex;align-items:center;gap:5px;height:36px;padding:0 10px;border-radius:999px;border:1.5px solid #c7cdf5;background:#fff;font-weight:800;font-size:14px;color:#1b2aa6;line-height:1;cursor:pointer;box-shadow:0 2px 0 rgba(15,23,90,.12)}.tc-chip:active{transform:translateY(2px);box-shadow:none}.tc-coin{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff3b0,#f0b000 60%,#b78300);color:#6a4a00;font-size:12px}.tc-dot{position:absolute;top:3px;right:4px;width:10px;height:10px;border-radius:50%;background:#ef4444;border:2px solid #fff}.tc-sh{position:fixed;inset:0;z-index:200;display:flex;align-items:flex-end}.tc-bg{position:absolute;inset:0;background:rgba(8,12,50,.55)}.tc-box{position:relative;width:100%;max-height:80vh;overflow-y:auto;background:#fff;border-radius:24px 24px 0 0;padding:18px 16px 28px}.tc-box h3{margin:0 36px 12px 0;font-size:18px;font-weight:800;color:#0b1450}.tc-x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;background:#eef0fa;border:0;font-size:16px;cursor:pointer}.tc-row{padding:12px;margin-bottom:8px;border-radius:14px;background:#f5f6fd}.tc-row b{display:block}.tc-row small{color:#6b7194}.tc-row p{margin:6px 0 0;white-space:pre-line;font-size:14px}@media(min-width:640px){.tc-sh{align-items:center;justify-content:center}.tc-box{max-width:520px;border-radius:24px}}";
  document.head.appendChild(st);
  var st2 = document.createElement("style");
  st2.textContent = ".tc-tt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;background:none;border:0;padding:0;text-align:left;color:inherit;font:inherit;cursor:pointer}"
    + ".tc-tt b{flex:1}.tc-ch{font-size:16px;transition:transform .25s;color:#6b7194}.tc-row.op .tc-ch{transform:rotate(180deg)}"
    + ".tc-bd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s ease}.tc-bd>div{overflow:hidden}.tc-row.op .tc-bd{grid-template-rows:1fr}"
    + ".tc-bd small{display:block;margin-top:8px}";
  document.head.appendChild(st2);

  var wrap = document.createElement("div"); wrap.id = "tcWrap"; wrap.className = "tc-wrap";
  wrap.innerHTML = '<a id="tcTk" class="tc-chip" href="exams.html#exams" hidden aria-label="টোকেন"><span class="tc-coin">৳</span><span id="tcN">0</span></a><button id="tcBell" type="button" class="tc-chip" aria-label="নোটিফিকেশন">🔔<i id="tcDot" class="tc-dot" hidden></i></button>';
  host.insertBefore(wrap, auth || menu);

  var notes = [];
  function open(html) {
    var o = document.createElement("div"); o.className = "tc-sh";
    o.innerHTML = '<div class="tc-bg"></div><div class="tc-box"><button class="tc-x" type="button" aria-label="বন্ধ করুন">✕</button>' + html + "</div>";
    o.onclick = function (e) {
      if (e.target.className === "tc-bg" || e.target.className === "tc-x") { o.remove(); return; }
      var t = e.target.closest && e.target.closest(".tc-tt");
      if (t) t.parentNode.classList.toggle("op");
    };
    document.body.appendChild(o);
  }
  function jget(action, idt) {
    var u = API + (API.indexOf("?") > -1 ? "&" : "?") + "action=" + action + "&_=" + Math.floor(Date.now() / 30000) + (idt ? "&idt=" + encodeURIComponent(idt) : "");
    return fetch(u, { cache: "no-store" }).then(function (r) { return r.json(); });
  }
  jget("notices").then(function (d) {
    notes = (d && d.items) || [];
    var seen = 0; try { seen = +localStorage.getItem("tc_seen") || 0; } catch (e) {}
    document.getElementById("tcDot").hidden = !(notes.length && notes.length !== seen);
  }).catch(function () {});
  document.getElementById("tcBell").onclick = function () {
    try { localStorage.setItem("tc_seen", String(notes.length)); } catch (e) {}
    document.getElementById("tcDot").hidden = true;
    open("<h3>🔔 নোটিশ ও বিজ্ঞপ্তি</h3>" + (notes.length ? notes.map(function (n) { return '<div class="tc-row"><button type="button" class="tc-tt" aria-expanded="false"><b>' + esc(n.title) + '</b><span class="tc-ch">▾</span></button><div class="tc-bd"><div><small>' + esc(n.date) + "</small><p>" + esc(n.body) + "</p></div></div></div>"; }).join("") : '<p style="color:#6b7194">এখন কোনো নোটিশ নেই।</p>'));
  };

  /* টোকেন: সাইন ইন থাকলে সংখ্যা দেখায় (Firebase তৈরি হওয়া পর্যন্ত অপেক্ষা করে) */
  function setTk(n) { var a = document.getElementById("tcTk"); a.hidden = false; document.getElementById("tcN").textContent = bn(n); }
  var tries = 0, iv = setInterval(function () {
    tries++;
    if (window.firebase && firebase.apps && firebase.apps.length && firebase.auth) {
      clearInterval(iv);
      firebase.auth().onAuthStateChanged(function (u) {
        var a = document.getElementById("tcTk");
        if (!u) { a.hidden = true; return; }
        u.getIdToken().then(function (t) { return jget("list", t); }).then(function (d) { if (d && d.ok) setTk(d.tokens || 0); }).catch(function () {});
      });
    } else if (tries > 40) clearInterval(iv);
  }, 500);
})();
