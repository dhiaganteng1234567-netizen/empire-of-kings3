"use strict";

const CACHE_NAME = "eok-foundation-v1";

const APP_SHELL = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await cache.addAll(APP_SHELL);

      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => key.startsWith("eok-foundation-"))
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  /*
   * Navigasi halaman:
   * Gunakan jaringan terlebih dahulu.
   * Jika gagal, tampilkan halaman yang sudah tersimpan.
   */
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (
            response.ok &&
            url.pathname === "/"
          ) {
            const cache = await caches.open(CACHE_NAME);

            await cache.put("/", response.clone());
          }

          return response;
        } catch {
          const cachedPage = await caches.match(request);

          if (cachedPage) {
            return cachedPage;
          }

          const offlinePage = await caches.match("/offline.html");

          if (offlinePage) {
            return offlinePage;
          }

          return new Response(
            "EMPIRE OF KINGS: Halaman offline belum tersedia.",
            {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8"
              }
            }
          );
        }
      })()
    );

    return;
  }

  /*
   * Cache aset statis yang memiliki nama versi/hash.
   * Permintaan API dan autentikasi tidak ikut dicache.
   */
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/icon.svg";

  if (!isStaticAsset) {
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);

      if (cached) {
        return cached;
      }

      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);

          await cache.put(request, response.clone());
        }

        return response;
      } catch {
        return new Response("", {
          status: 503
        });
      }
    })()
  );
});
