/* সময় সোপান — সার্ভিস ওয়ার্কার। শুধু পাতার কাঠামো (HTML/আইকন) অফলাইনে রাখে।
   API/Google/Firebase অনুরোধ কখনো ক্যাশ হয় না — তাই ব্যক্তিগত তথ্য কোথাও জমা থাকে না। */
const V = "ss-admin-v11", FILES = ["./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;       // বাইরের সব অনুরোধ সরাসরি নেটওয়ার্কে
  if (r.mode === "navigate") {                                          // পাতা: আগে নেটওয়ার্ক, না পেলে সংরক্ষিত
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match("./index.html"))));
    return;
  }
  if (/\.(png|webmanifest)$/.test(u.pathname)) e.respondWith(caches.match(r).then(m => m || fetch(r)));
});

/* ---------- নোটিফিকেশন (Firebase Cloud Messaging থেকে আসা বার্তা) ---------- */
self.addEventListener("push", e => {
  let j = {}; try { j = e.data ? e.data.json() : {}; } catch (x) {}
  const d = Object.assign({}, j.notification || {}, j.data || {});
  e.waitUntil(self.registration.showNotification(d.title || "সোপান অ্যাডমিন", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", lang: "bn",
    tag: d.tag || undefined, data: { url: d.url || "./" }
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
