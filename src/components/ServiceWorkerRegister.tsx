"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    if (!("serviceWorker" in navigator)) {
      console.warn(
        "[EOK] Browser does not support Service Worker."
      );

      return;
    }

    let cancelled = false;

    async function registerWorker() {
      try {
        const registration =
          await navigator.serviceWorker.register(
            "/sw.js",
            {
              scope: "/",
              updateViaCache: "none"
            }
          );

        if (cancelled) return;

        console.info(
          "[EOK] Service Worker registered:",
          registration.scope
        );

        await registration.update();

      } catch (error) {
        console.error(
          "[EOK] Service Worker registration failed:",
          error
        );

        // Kegagalan Service Worker tidak boleh
        // menghentikan tampilan utama aplikasi.
      }
    }

    if (document.readyState === "complete") {
      void registerWorker();
    } else {
      window.addEventListener(
        "load",
        registerWorker,
        { once: true }
      );
    }

    return () => {
      cancelled = true;

      window.removeEventListener(
        "load",
        registerWorker
      );
    };
  }, []);

  return null;
}
