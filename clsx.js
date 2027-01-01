/* নতুন দুই শ্রেণি: এসএসসি পরীক্ষার্থী (১৭) ও এইচএসসি পরীক্ষার্থী (১৮) — app.js-এর তালিকায় যোগ */
(function () {
  "use strict";
  try {
    var A = [["এসএসসি পরীক্ষার্থী", 17, { "50": "#fff7ed", "100": "#ffedd5", "500": "#f97316", "600": "#ea580c", "700": "#c2410c", "800": "#9a3412", "900": "#7c2d12" }], ["এইচএসসি পরীক্ষার্থী", 18, { "50": "#f0fdf4", "100": "#dcfce7", "500": "#22c55e", "600": "#16a34a", "700": "#15803d", "800": "#166534", "900": "#14532d" }]];
    A.forEach(function (a) {
      if (CLS_FILTER.indexOf(a[0]) < 0) { while (CLS_FILTER.length < a[1] - 1) CLS_FILTER.push("—"); CLS_FILTER[a[1] - 1] = a[0]; }
      CLS_SHORT[a[1] - 1] = a[0]; CLS_NAMES_BN[a[1] - 1] = a[0];
      if (CLS_PICKABLE.indexOf(a[1]) < 0) CLS_PICKABLE.push(a[1]);
      CLS_THEME[a[1]] = a[2];
    });
    if (typeof clsSync === "function") clsSync();
  } catch (e) {}
})();
