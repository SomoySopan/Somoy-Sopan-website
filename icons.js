
/* ইমোজি → সময় সোপানের নিজস্ব নীল-সোনালি আইকন (পেজে আসা সব লেখায় নিজে থেকেই বসে) */
(function () {
  const MAP = {"\ud83c\udfc5": "medal", "\ud83e\udd47": "medal1", "\ud83e\udd48": "medal2", "\ud83e\udd49": "medal3", "\ud83c\udf93": "cap", "\ud83c\udfeb": "school", "\ud83d\udcbb": "laptop", "\ud83c\udfaf": "target", "\ud83c\udf1f": "star", "\u2728": "sparkle", "\ud83c\udf89": "sparkle", "\u2705": "checkc", "\u2714": "check", "\u274c": "crossc", "\u2718": "x", "\u2715": "x", "\u2796": "minus", "\ud83d\udcda": "books", "\ud83d\udcd8": "book", "\ud83d\udcd6": "book", "\ud83d\udccd": "pin", "\ud83d\udcde": "phone", "\ud83d\udd58": "clock", "\ud83d\udd52": "clock", "\ud83d\udcf2": "mobile", "\ud83d\udcf1": "mobile", "\u270f": "pencil", "\ud83d\uddd3": "calendar", "\ud83d\udcc5": "calendar", "\ud83c\udfac": "video", "\ud83c\udfa5": "video", "\ud83d\udd14": "bell", "\ud83d\udcf7": "camera", "\ud83d\udcb3": "card", "\ud83e\uddfe": "receipt", "\ud83d\udd13": "unlock", "\ud83d\udd12": "lock", "\ud83d\udc65": "users", "\ud83d\udc64": "user", "\ud83d\udc68\u200d\ud83c\udfeb": "teacher", "\ud83e\udde0": "brain", "\u2709": "mail", "\u26a0": "warning", "\ud83d\udca1": "bulb", "\ud83d\udccb": "clipboard", "\ud83d\udcdd": "note", "\ud83d\udce2": "megaphone", "\ud83d\udcac": "chat", "\ud83c\udfc6": "trophy", "\ud83e\ude99": "coin", "\ud83d\udcb0": "wallet", "\ud83e\ude9c": "stairs", "\ud83d\udcc4": "file", "\ud83d\udd11": "key", "\ud83c\udfae": "gamepad", "\ud83d\udd25": "flame"};
  const keys = Object.keys(MAP).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp("(?:" + keys.join("|") + ")\\uFE0F?", "gu"), has = new RegExp("(?:" + keys.join("|") + ")", "u");
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE|NOSCRIPT|SVG|SYMBOL)$/i, NS = "http://www.w3.org/2000/svg";
  function fix(t) {
    const v = t.nodeValue; if (!v || !has.test(v)) return;
    const f = document.createDocumentFragment(); let last = 0, m; re.lastIndex = 0;
    while ((m = re.exec(v))) {
      const name = MAP[m[0].replace(/\uFE0F$/, "")]; if (!name) continue;
      if (m.index > last) f.appendChild(document.createTextNode(v.slice(last, m.index)));
      const s = document.createElementNS(NS, "svg"), u = document.createElementNS(NS, "use");
      s.setAttribute("class", "ic"); s.setAttribute("aria-hidden", "true"); u.setAttribute("href", "#i-" + name); s.appendChild(u); f.appendChild(s);
      last = m.index + m[0].length;
    }
    if (last < v.length) f.appendChild(document.createTextNode(v.slice(last)));
    t.parentNode.replaceChild(f, t);
  }
  function walk(n) {
    if (n.nodeType === 3) { if (n.parentNode && !SKIP.test(n.parentNode.nodeName)) fix(n); return; }
    if (n.nodeType !== 1 || SKIP.test(n.nodeName)) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, { acceptNode: t => SKIP.test(t.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(fix);
  }
  walk(document.body);
  new MutationObserver(ms => ms.forEach(r => {
    if (r.type === "characterData") { if (r.target.parentNode && !SKIP.test(r.target.parentNode.nodeName)) fix(r.target); }
    else r.addedNodes.forEach(walk);
  })).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
