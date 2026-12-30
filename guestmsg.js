/* সাইন-আপ না করা দর্শকের জন্য হেডারে 💬 চিপ → নাম+ফোন+বার্তা ফর্ম (অ্যাডমিনের কাছে যায়) */
(function () {
  "use strict";
  if (window.__gm) return; window.__gm = 1;
  var D = document, api = function () { return (typeof CONFIG !== "undefined" && CONFIG.examApi) || ""; };
  var user = function () { try { return typeof au !== "undefined" && au.user ? au.user : null; } catch (e) { return null; } };
  var st = D.createElement("style");
  st.textContent = ".gm-chip{display:inline-flex;align-items:center;justify-content:center;height:34px;min-width:34px;padding:0 8px;border-radius:999px;border:1.5px solid #c7cdf5;background:#fff;font-size:16px;cursor:pointer}.gm-chip[hidden]{display:none}.gm-bg{position:fixed;inset:0;z-index:100000;background:#0008;display:flex;align-items:flex-end;justify-content:center}.gm-box{background:#fff;width:100%;max-width:440px;border-radius:18px 18px 0 0;padding:16px;box-sizing:border-box;font-family:inherit}.gm-box h3{margin:0 0 8px;font-weight:700;color:#14257a}.gm-box input,.gm-box textarea{width:100%;box-sizing:border-box;border:1px solid #c5cad3;border-radius:10px;padding:10px;margin:4px 0;font-size:15px;font-family:inherit}.gm-box button{border:0;border-radius:10px;padding:10px 16px;font-size:15px;margin-top:6px}.gm-ok{background:#14257a;color:#fff}.gm-x{background:#e5e7eb}.gm-m{font-size:13px;margin-top:6px}";
  D.head.appendChild(st);
  var chip = D.createElement("button"); chip.type = "button"; chip.className = "gm-chip"; chip.id = "gmChip"; chip.setAttribute("aria-label", "অ্যাডমিনকে মেসেজ"); chip.textContent = "💬"; chip.hidden = true;
  function mount() {
    var a = D.getElementById("authBtn"), host = a && a.parentElement; if (!host) return false;
    var tc = D.getElementById("tcWrap"); host.insertBefore(chip, tc || a); return true;
  }
  function form() {
    var o = D.createElement("div"); o.className = "gm-bg";
    o.innerHTML = "<div class='gm-box'><h3>💬 অ্যাডমিনকে মেসেজ</h3><input id='gmN' placeholder='আপনার নাম' maxlength='60'><input id='gmP' placeholder='মোবাইল নম্বর (01XXXXXXXXX)' inputmode='tel' maxlength='14'><textarea id='gmM' rows='4' maxlength='500' placeholder='আপনার বার্তা'></textarea><input id='gmH' tabindex='-1' autocomplete='off' style='position:absolute;left:-9999px'><div><button class='gm-ok'>পাঠান</button> <button class='gm-x'>বন্ধ</button></div><div class='gm-m' id='gmR'></div></div>";
    D.body.appendChild(o);
    var q = function (s) { return o.querySelector(s); }, close = function () { o.remove(); };
    o.onclick = function (e) { if (e.target === o) close(); }; q(".gm-x").onclick = close;
    q(".gm-ok").onclick = function () {
      var r = q("#gmR"), b = q(".gm-ok"); if (!api()) { r.textContent = "এখন পাঠানো যাচ্ছে না।"; return; }
      var u = api() + (api().indexOf("?") > -1 ? "&" : "?") + "action=guest_msg&name=" + encodeURIComponent(q("#gmN").value) + "&phone=" + encodeURIComponent(q("#gmP").value) + "&msg=" + encodeURIComponent(q("#gmM").value) + "&hp=" + encodeURIComponent(q("#gmH").value);
      b.disabled = true; r.textContent = "পাঠানো হচ্ছে…";
      fetch(u).then(function (x) { return x.json(); }).then(function (d) { b.disabled = false; if (d && d.ok) { r.style.color = "#157a3a"; r.textContent = "✔ পাঠানো হয়েছে। আমরা ফোনে যোগাযোগ করব।"; setTimeout(close, 1800); } else { r.style.color = "#b3261e"; r.textContent = (d && d.error) || "পাঠানো যায়নি।"; } }).catch(function () { b.disabled = false; r.style.color = "#b3261e"; r.textContent = "ইন্টারনেট সমস্যা, আবার চেষ্টা করুন।"; });
    };
  }
  chip.onclick = form;
  var n = 0, iv = setInterval(function () { n++; if (!chip.parentElement && !mount() && n < 40) return; chip.hidden = !!user(); if (n > 600) clearInterval(iv); }, 1000);
})();
