/* =========================================================
   梦间 · 通知插件
   在浏览器允许的范围内，把下一次主动消息写入 Service Worker，
   这样页面关闭后仍有机会由系统通知提醒。
   ========================================================= */

(function () {
  "use strict";

  const CACHE_NAME = "mengjian-notify-v1";
  const CACHE_KEY = new URL("./__mengjian_notify__", location.href).href;
  const TAGS = ["mengjian-proactive"];
  let lookupPromise = null;
  let registerPromise = null;
  let periodicRegistered = false;
  let queue = Promise.resolve();

  function enqueue(task) {
    const run = queue.then(task, task);
    queue = run.catch(() => {});
    return run;
  }

  function hasWorker() {
    return "serviceWorker" in navigator && /^https?:$/.test(location.protocol);
  }

  function getRegistration() {
    if (!hasWorker()) return Promise.resolve(null);
    if (!lookupPromise) {
      lookupPromise = navigator.serviceWorker.getRegistration()
        .then((registration) => registration || null)
        .catch(() => null);
    }
    return lookupPromise;
  }

  function ensureWorker() {
    if (!hasWorker()) return Promise.resolve(null);
    if (registerPromise) return registerPromise;
    registerPromise = (async () => {
      try {
        const existing = await getRegistration();
        if (existing) return existing;
        const registration = await navigator.serviceWorker.register("sw.js", {
          scope: "./",
          updateViaCache: "none",
        });
        await Promise.race([
          navigator.serviceWorker.ready,
          new Promise((resolve) => setTimeout(resolve, 2500)),
        ]);
        lookupPromise = Promise.resolve(registration);
        return registration;
      } catch (error) {
        return getRegistration();
      }
    })();
    return registerPromise;
  }

  async function writeSchedule(data) {
    if (!("caches" in window)) return;
    try {
      const cache = await caches.open(CACHE_NAME);
      if (!data) {
        await cache.delete(CACHE_KEY);
        return;
      }
      await cache.put(CACHE_KEY, new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json" },
      }));
    } catch (error) {}
  }

  async function closeScheduled(registration) {
    const reg = registration || await getRegistration();
    if (!reg?.getNotifications) return;
    try {
      const notices = await reg.getNotifications({ includeTriggered: true });
      notices.forEach((notice) => {
        if (TAGS.some((tag) => (notice.tag || "").startsWith(tag))) {
          try { notice.close(); } catch (error) {}
        }
      });
    } catch (error) {}
  }

  async function scheduleNow(data) {
    if (!data || !Number(data.at)) {
      return clearNow();
    }
    const registration = await ensureWorker();
    if (!registration) return false;

    await closeScheduled(registration);
    await writeSchedule(data);

    // 支持 Notification Triggers 的浏览器可以直接定时唤起通知。
    if ("TimestampTrigger" in window && registration.showNotification) {
      try {
        await registration.showNotification(data.title || "梦间", {
          body: data.body || "对方想你了。",
          tag: "mengjian-proactive",
          data: { url: "./" },
          showTrigger: new window.TimestampTrigger(Number(data.at)),
        });
      } catch (error) {}
    }

    try {
      const worker = registration.active
        || (navigator.serviceWorker.controller)
        || (await navigator.serviceWorker.ready).active;
      worker?.postMessage({ type: "mengjian-schedule", data });
    } catch (error) {}

    if (registration.periodicSync?.register) {
      try {
        await registration.periodicSync.register("mengjian-proactive", {
          minInterval: 15 * 60 * 1000,
        });
        periodicRegistered = true;
      } catch (error) {}
    }
    return true;
  }

  async function clearNow() {
    await writeSchedule(null);
    const registration = await getRegistration();
    await closeScheduled(registration);
    try {
      const worker = registration?.active || navigator.serviceWorker?.controller;
      worker?.postMessage({ type: "mengjian-clear" });
      if (periodicRegistered && registration?.periodicSync?.unregister) {
        await registration.periodicSync.unregister("mengjian-proactive").catch(() => {});
        periodicRegistered = false;
      }
    } catch (error) {}
  }

  function schedule(data) {
    return enqueue(() => scheduleNow(data));
  }

  function clear() {
    return enqueue(clearNow);
  }

  window.DreamNotify = {
    schedule,
    clear,
    register: ensureWorker,
    supported: hasWorker(),
  };
})();
