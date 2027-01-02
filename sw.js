/* সময় সোপান — সার্ভিস ওয়ার্কার। শুধু পাতার কাঠামো (HTML/আইকন) অফলাইনে রাখে।
   API/Google/Firebase অনুরোধ কখনো ক্যাশ হয় না — তাই ব্যক্তিগত তথ্য কোথাও জমা থাকে না। */
const V = "ss-v37", FILES = ["./icon-192.png", "./icon-512.png", "./index.html", "./exams.html", "./resources.html", "./routine.html", "./courses.html", "./lessons.html", "./honor.html", "./faq.html"];
const CDN = /^(cdn\.tailwindcss\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|www\.gstatic\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com)$/;
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(async c => {
    await Promise.all(FILES.map(f => c.add(f).catch(() => {})));
    try { // প্রথম পাতার স্ক্রিপ্ট/স্টাইলও আগে থেকে রাখি, যেন ইন্টারনেট ছাড়াও পাতা সাজানো দেখায়
      const h = await (await fetch("./index.html")).text(), urls = new Set();
      h.replace(/(?:src|href)="([^"#]+\.(?:js|css)(?:\?[^"]*)?)"/g, (m, u) => { if (!/^https?:/.test(u) || CDN.test(new URL(u).hostname)) urls.add(u); });
      await Promise.all([...urls].map(u => c.add(new Request(u, /^https?:/.test(u) ? { mode: "no-cors" } : {})).catch(() => {})));
    } catch (x) {}
  }).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* জমা থেকে সঙ্গে সঙ্গে দেখায়, পেছনে নতুনটি এনে রাখে (পরের বার নতুন); জমা না থাকলে নেটওয়ার্ক; নেট না থাকলে যা জমা আছে */
function swr(e, r, opts) {
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, opts);
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(async () => (await c.match(r, opts)) || (r.mode === "navigate" ? await c.match("./index.html") : Response.error()));
  }));
}
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (u.origin !== location.origin) { if (CDN.test(u.hostname)) swr(e, r); return; }   // বাইরের API/Google/Firebase কখনো জমা হয় না
  if (r.mode === "navigate") return swr(e, r, { ignoreSearch: true });
  if (/\.(js|css|png|jpg|jpeg|webp|svg|ico|webmanifest|woff2?)$/.test(u.pathname) || /\/tour\/tour\.json$/.test(u.pathname)) swr(e, r);
});

/* ---------- নোটিফিকেশন (Firebase Cloud Messaging থেকে আসা বার্তা) ---------- */
self.addEventListener("push", e => {
  let j = {}; try { j = e.data ? e.data.json() : {}; } catch (x) {}
  const d = Object.assign({}, j.notification || {}, j.data || {});
  e.waitUntil(self.registration.showNotification(d.title || "সময় সোপান", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", lang: "bn",
    tag: d.tag || undefined, data: { url: d.url || "index.html" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const u = new URL((e.notification.data && e.notification.data.url) || "index.html", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ("focus" in c && c.url.split("#")[0] === u.split("#")[0]) return c.focus().then(() => ("navigate" in c ? c.navigate(u) : c));
    return clients.openWindow(u);
  }));
});
