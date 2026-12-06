const NOTIFY_CACHE = "mengjian-notify-v1";
const NOTIFY_KEY = new URL("./__mengjian_notify__", self.location.href).href;

// 新版本尽快接管，避免旧 Service Worker 或旧缓存继续提供过期页面。
// 只清理本应用名下的旧缓存，不影响同一域名下的其他项目。
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => /mengjian|dream-phone/i.test(name) && !name.startsWith(NOTIFY_CACHE))
          .map((name) => caches.delete(name))
      );
    } catch (error) {}
    try { await self.clients.claim(); } catch (error) {}
  })());
});

async function readSchedule() {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    const response = await cache.match(NOTIFY_KEY);
    return response ? response.json() : null;
  } catch (error) {
    return null;
  }
}

async function writeSchedule(data) {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    if (!data) {
      await cache.delete(NOTIFY_KEY);
      return;
    }
    await cache.put(NOTIFY_KEY, new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    }));
  } catch (error) {}
}

async function closeMengjianNotifications() {
  if (!self.registration.getNotifications) return;
  try {
    const notices = await self.registration.getNotifications({ includeTriggered: true });
    notices.forEach((notice) => {
      if ((notice.tag || "").startsWith("mengjian-proactive")) {
        try { notice.close(); } catch (error) {}
      }
    });
  } catch (error) {}
}

function minutesOf(value, fallback) {
  const [hour, minute] = String(value || fallback).split(":").map(Number);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return minutesOf(fallback, "00:00");
  return hour * 60 + minute;
}

function isQuietAt(timestamp, data) {
  if (!data?.quietEnabled) return false;
  const start = minutesOf(data.quietStart, "23:30");
  const end = minutesOf(data.quietEnd, "07:30");
  if (start === end) return false;
  const date = new Date(timestamp);
  const value = date.getHours() * 60 + date.getMinutes();
  if (start < end) return value >= start && value < end;
  return value >= start || value < end;
}

function quietEndAfter(timestamp, data) {
  const end = minutesOf(data?.quietEnd, "07:30");
  const date = new Date(timestamp);
  date.setHours(Math.floor(end / 60), end % 60, 0, 0);
  if (date.getTime() <= timestamp) date.setDate(date.getDate() + 1);
  return date.getTime();
}

function nextBody(data) {
  const bodies = Array.isArray(data?.bodies) ? data.bodies.filter(Boolean) : [];
  if (bodies.length) return bodies[Math.floor(Math.random() * bodies.length)];
  return data?.body || "想你了，等你回来。";
}

async function showProactive(data) {
  if (!data) return;
  try {
    await self.registration.showNotification(data.title || "梦间", {
      body: nextBody(data),
      tag: "mengjian-proactive",
      data: { url: data.url || "./" },
    });
  } catch (error) {
    return;
  }

  const min = Math.max(1, Number(data.minMinutes) || 25);
  const max = Math.max(min, Number(data.maxMinutes) || 70);
  let next = Date.now() + Math.round((min + Math.random() * (max - min)) * 60000);
  if (isQuietAt(next, data)) next = quietEndAfter(next, data) + Math.round((5 + Math.random() * 10) * 60000);
  await writeSchedule({ ...data, at: next });
}

async function checkSchedule() {
  const data = await readSchedule();
  if (!data || !Number(data.at)) return;
  if (Date.now() < Number(data.at)) return;
  await showProactive(data);
}

self.addEventListener("periodicsync", (event) => {
  if (event.tag === "mengjian-proactive") {
    event.waitUntil(checkSchedule());
  }
});

self.addEventListener("message", (event) => {
  const message = event.data || {};
  if (message.type === "mengjian-schedule") {
    event.waitUntil((async () => {
      await writeSchedule(message.data || null);
      const data = message.data;
      if (data && Number(data.at) <= Date.now()) {
        await showProactive(data);
      }
    })());
  }
  if (message.type === "mengjian-clear") {
    event.waitUntil((async () => {
      await writeSchedule(null);
      await closeMengjianNotifications();
    })());
  }
  if (message.type === "mengjian-check") {
    event.waitUntil(checkSchedule());
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = event.notification.data?.url || self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target || self.registration.scope);
      return undefined;
    })
  );
});
