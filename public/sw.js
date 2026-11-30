"use strict";

const CACHE_NAME = "eok-foundation-v2";
const CACHE_PREFIX = "eok-foundation-";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      const assets = [
        "/offline.html",
        "/icon.svg"
      ];

      await Promise.all(
        assets.map(async (asset) => {
          try {
            const response = await fetch(asset, {
              cache: "reload"
            });

            if (response.ok) {
              await cache.put(asset, response);
            }
          } catch (error) {
            console.warn(
              "[EOK] Asset cache skipped:",
              asset,
              error
            );
          }
        })
      );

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
          .filter(
            (key) =>
              key.startsWith(CACHE_PREFIX) &&
              key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();

      console.info("[EOK] Service Worker activated.");
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // Jangan mengganggu komunikasi internal Next.js.
  if (
    request.headers.has("RSC") ||
    request.headers.has("Next-Router-Prefetch")
  ) {
    return;
  }

  // Navigasi halaman menggunakan network-first.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            const type =
              response.headers.get("content-type") || "";

            if (type.includes("text/html")) {
              const cache = await caches.open(CACHE_NAME);

              await cache.put(
                request,
                response.clone()
              );
            }
          }

          return response;
        } catch (error) {
          console.warn("[EOK] Navigation fallback:", error);

          const cached = await caches.match(request);

          if (cached) return cached;

          const home = await caches.match("/");

          if (home) return home;

          const offline = await caches.match("/offline.html");

          if (offline) return offline;

          return new Response(
            "The requested page is currently unavailable.",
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

  // Hanya aset aplikasi yang dicache.
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/icon.svg";

  if (!isStaticAsset) return;

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);

          await cache.put(
            request,
            response.clone()
          );
        }

        return response;
      } catch (error) {
        const cached = await caches.match(request);

        if (cached) return cached;

        return new Response(
          "Application asset unavailable.",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain"
            }
          }
        );
      }
    })()
  );
});
