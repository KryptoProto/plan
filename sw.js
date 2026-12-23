// Shows reminders and opens the right post when one is tapped. Pages are never cached here.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let m = {};
  try { m = e.data.json(); } catch {}
  const post = /^[a-z0-9]+$/.test(m.post) ? m.post : "";
  e.waitUntil(self.registration.showNotification(m.title || "Time to post", { body: m.body || "", icon: "apple-touch-icon.png", tag: "post-" + post, data: { post } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const post = e.notification.data.post;
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (open) { open.postMessage({ post }); return open.focus(); }
    return self.clients.openWindow(post ? "/#post=" + post : "/");
  })());
});
