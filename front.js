/* ফ্রন্ট পেজ: লাইভ স্ট্রিপ (ফ্রি পরীক্ষা, নতুন লেসন ও ল্যাব) ও সংখ্যা-পট্টি */
(function () {
  var box = document.getElementById("liveStrip");
  if (!box) return;
  function E(s) { return typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function B(n) { return typeof bnD === "function" ? bnD(n) : String(n); }
  function ok() { try { return typeof ex !== "undefined" && typeof res !== "undefined"; } catch (e) { return false; } }
  function match(i) { try { return typeof clsMatch === "function" ? clsMatch(i) : true; } catch (e) { return true; } }
  function stat(i) { try { return exStatus(i); } catch (e) { return "live"; } }
  function render() {
    if (!ok()) return;
    var exams = (ex.exams || []).filter(function (e) { return !(e.paid && e.fee > 0) && stat(e) !== "ended" && match(e); });
    exams.sort(function (a, b) { return (stat(a) === "live" ? 0 : 1) - (stat(b) === "live" ? 0 : 1) || (a.start || 0) - (b.start || 0); });
    var items = (res.items || []);
    var lessons = items.filter(function (i) { return i.lesson && !i.lab && match(i); }).reverse();
    var built = (window.SS_BUILTIN || []).filter(function (i) { return match(i); });
    var feed = lessons.concat(built).slice(0, 8);
    var nEx = (ex.exams || []).length, nLs = items.filter(function (i) { return i.lesson && !i.lab; }).length + (window.SS_BUILTIN || []).filter(function (i) { return i.lesson; }).length;
    var st = '<div class="grid grid-cols-4 gap-2 md:gap-4 max-w-3xl mx-auto -mt-2 mb-8">' + [
      [nEx ? B(nEx) : "—", "অনলাইন পরীক্ষা", "📝"], [B(nLs) || "—", "ইন্টারঅ্যাক্টিভ লেসন", "🎬"], ["৩০+", "ভিজুয়াল ল্যাব", "🧪"], ["৩–১২", "সব শ্রেণি", "🎓"]
    ].map(function (x) { return '<div class="rounded-2xl bg-white border border-slate-100 shadow-sm py-3 px-1 text-center"><div class="text-lg md:text-xl">' + x[2] + '</div><div class="text-xl md:text-2xl font-extrabold text-brand-800 leading-tight">' + x[0] + '</div><div class="text-[11px] md:text-xs text-slate-500 leading-tight">' + x[1] + "</div></div>"; }).join("") + "</div>";
    var badge = { live: ["চলমান", "bg-emerald-100 text-emerald-800"], upcoming: ["শীঘ্রই", "bg-amber-100 text-amber-800"] };
    var exH = exams.slice(0, 6).map(function (e) {
      var s = stat(e), b = badge[s] || badge.live;
      return '<a href="exams.html" class="shrink-0 w-64 snap-start bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md p-4 flex flex-col gap-1.5"><span class="self-start text-[11px] rounded-full px-2.5 py-0.5 font-semibold ' + b[1] + '">' + b[0] + ' • ফ্রি</span><span class="font-bold text-brand-800 leading-snug">' + E(e.title) + '</span>' + (e.chapter ? '<span class="text-xs text-brand-700">📖 ' + E(e.chapter) + "</span>" : "") + '<span class="text-xs text-slate-500 mt-auto pt-1">📝 ' + B(e.count || 0) + 'টি প্রশ্ন • ⏱ ' + B(e.dur || 0) + ' মিনিট</span><span class="text-sm font-semibold text-gold-600">পরীক্ষা দিন →</span></a>';
    }).join("") || '<div class="shrink-0 w-64 bg-white rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">এই মুহূর্তে কোনো ফ্রি পরীক্ষা চলছে না। নতুন পরীক্ষা শীঘ্রই আসছে।</div>';
    var lsH = feed.map(function (i) {
      var lab = !!i.lab;
      return '<a href="' + (lab ? "lab.html" : "lessons.html") + '" class="shrink-0 w-56 snap-start bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md p-4 flex flex-col gap-1.5"><span class="text-2xl w-11 h-11 grid place-items-center rounded-xl ' + (lab ? "bg-emerald-50" : "bg-violet-50") + '">' + (lab ? "🧪" : "🎬") + '</span><span class="font-bold text-brand-800 leading-snug text-sm">' + E(i.title) + '</span><span class="text-xs text-slate-500 mt-auto">' + E(i.subject || "") + (i.chapter ? " • " + E(i.chapter) : "") + "</span></a>";
    }).join("");
    box.innerHTML = '<div class="max-w-6xl mx-auto px-4">' + st +
      '<div class="flex items-end justify-between mb-3"><h2 class="text-xl md:text-2xl font-bold text-brand-800">🔥 এখনই দিতে পারো — ফ্রি পরীক্ষা</h2><a href="exams.html" class="text-sm font-semibold text-gold-600 whitespace-nowrap">সব পরীক্ষা →</a></div>' +
      '<div class="flex gap-3 overflow-x-auto snap-x pb-3 -mx-4 px-4">' + exH + "</div>" +
      (lsH ? '<div class="flex items-end justify-between mt-6 mb-3"><h2 class="text-xl md:text-2xl font-bold text-brand-800">🆕 নতুন লেসন ও ল্যাব</h2><a href="lessons.html" class="text-sm font-semibold text-gold-600 whitespace-nowrap">সব লেসন →</a></div><div class="flex gap-3 overflow-x-auto snap-x pb-3 -mx-4 px-4">' + lsH + "</div>" : "") + "</div>";
  }
  var n = 0, t = setInterval(function () { render(); if (++n > 30) clearInterval(t); }, 700);
  render();
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#clsGridHome")) setTimeout(render, 300); });
})();
