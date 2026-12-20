/* "সময় সোপান" নামটি সাইটের সব জায়গায় আলাদা ফন্টে (Galada — Google-এর ফ্রি ওপেন ফন্ট) দেখায়।
   ফন্ট বদলাতে চাইলে শুধু নিচের BRAND_FONT লাইন ও পেজের ফন্ট-লিংক বদলাতে হবে। বাকি লেখা অপরিবর্তিত। */
(function () {
  "use strict";
  var BRAND_FONT = '"Galada","Tiro Bangla",serif';
  var RE = /সময়[\s ]+সোপান/g, TEST = /সময়[\s ]+সোপান/;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, NOSCRIPT: 1, SVG: 1, CODE: 1, PRE: 1, IFRAME: 1, CANVAS: 1 };

  var st = document.createElement("style");
  st.textContent = ".ss-brand{font-family:" + BRAND_FONT + ";font-weight:400;font-style:normal;letter-spacing:0;text-transform:none}";
  document.head.appendChild(st);

  function wrap(t) {
    var p = t.parentNode, s = t.nodeValue;
    if (!p || !TEST.test(s)) return;
    if (p.closest && p.closest(".hero-title")) return;   // হিরো শিরোনামের নিজস্ব ফন্ট (Moyna Shalik) থাকবে
    if (p.classList && p.classList.contains("ss-brand")) return;
    if (p.nodeType === 1 && (SKIP[p.tagName.toUpperCase()] || p.isContentEditable)) return;
    var frag = document.createDocumentFragment(), last = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var sp = document.createElement("span"); sp.className = "ss-brand"; sp.textContent = m[0];
      frag.appendChild(sp); last = m.index + m[0].length;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    p.replaceChild(frag, t);
  }
  function walk(n) {
    if (n.nodeType === 3) return wrap(n);
    if (n.nodeType !== 1) return;
    var tag = n.tagName.toUpperCase();
    if (SKIP[tag] || (n.classList && n.classList.contains("ss-brand")) || n.isContentEditable) return;
    var kids = Array.prototype.slice.call(n.childNodes);
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }
  function run() {
    walk(document.body);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var add = list[i].addedNodes;
        for (var j = 0; j < add.length; j++) walk(add[j]);
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) run(); else document.addEventListener("DOMContentLoaded", run);
})();
