/* কোর্স কার্ড: অ্যাডমিন পোর্টালের তালিকা থাকলে সেটি দিয়ে ডিফল্ট তালিকা বদলে দেয় */
(function () {
  "use strict";
  if (typeof PROGRAMS === "undefined" || typeof CONFIG === "undefined" || !CONFIG.examApi || typeof progRender !== "function") return;
  var KEY = "ss_progs_v1";
  function apply(list) {
    if (!Array.isArray(list) || !list.length) return;
    PROGRAMS.length = 0;
    list.forEach(function (x) {
      PROGRAMS.push({ id: x.id, classes: x.classes || [], status: x.status === "soon" ? "soon" : "open", title: x.title, tag: x.tag || "", examLabel: x.examLabel || undefined, groups: x.groups || [], subjectClasses: x.subjectClasses || [], info: x.info || "", schedule: x.schedule || "", fee: x.fee || "", admissionFee: x.admissionFee || "" });
    });
    try { progRender(); } catch (e) {}
    try {
      var f = document.getElementById("fClass");
      if (f) {
        var cur = f.value;
        while (f.options.length > 1) f.remove(1);
        PROGRAMS.forEach(function (p) { var o = document.createElement("option"); o.value = p.id; o.textContent = p.title + (p.status === "soon" ? " (শীঘ্রই চালু হবে)" : ""); f.appendChild(o); });
        if (cur) f.value = cur;
      }
      var ab = document.getElementById("aboutCourses");
      if (ab) ab.textContent = PROGRAMS.filter(function (p) { return p.status !== "soon"; }).map(function (p) { return p.title; }).join(", ");
    } catch (e) {}
  }
  try { var c = JSON.parse(localStorage.getItem(KEY) || "null"); if (c) apply(c); } catch (e) {}
  var u = CONFIG.examApi + (CONFIG.examApi.indexOf("?") >= 0 ? "&" : "?") + "action=progs&_=" + Math.floor(Date.now() / 60000);
  fetch(u, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
    if (!d || !d.ok || !d.has) return;
    try { localStorage.setItem(KEY, JSON.stringify(d.list)); } catch (e) {}
    apply(d.list);
  }).catch(function () {});
})();
