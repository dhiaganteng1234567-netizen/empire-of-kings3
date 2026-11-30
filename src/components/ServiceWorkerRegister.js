"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    if (!("serviceWorker" in navigator)) {
      console.warn(
        "[EMPIRE OF KINGS] Service Worker tidak didukung browser ini."
      );

      return;
    }

    navigator.serviceWorker
      .register("/sw.js", {
        scope: "/",
        updateViaCache: "none"
      })
      .then((registration) => {
        console.info(
          "[EMPIRE OF KINGS] Service Worker terdaftar.",
          registration.scope
        );
      })
      .catch((error: unknown) => {
        console.error(
          "[EMPIRE OF KINGS] Pendaftaran Service Worker gagal:",
          error
        );
      });
  }, []);

  return null;
}
