"use client";

import {
  useCallback,
  useEffect,
  useState
} from "react";

type BrowserDiagnostics = {
  indexedDB: boolean;
  serviceWorker: boolean;
  serviceWorkerRegistered: boolean;
  manifest: boolean;
  online: boolean;
};

export default function BrowserStatus() {
  const [diagnostics, setDiagnostics] =
    useState<BrowserDiagnostics | null>(null);

  const [checking, setChecking] = useState(false);

  const refresh = useCallback(async () => {
    setChecking(true);

    try {
      const indexedDBAvailable =
        typeof window.indexedDB !== "undefined";

      const serviceWorkerSupported =
        "serviceWorker" in navigator;

      const manifestAvailable =
        Boolean(
          document.querySelector('link[rel="manifest"]')
        );

      let serviceWorkerRegistered = false;

      if (serviceWorkerSupported) {
        try {
          const registration =
            await navigator.serviceWorker.getRegistration("/");

          serviceWorkerRegistered =
            Boolean(registration?.active);
        } catch {
          serviceWorkerRegistered = false;
        }
      }

      setDiagnostics({
        indexedDB: indexedDBAvailable,
        serviceWorker: serviceWorkerSupported,
        serviceWorkerRegistered,
        manifest: manifestAvailable,
        online: navigator.onLine
      });
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void refresh();

    const handleConnectionChange = () => {
      void refresh();
    };

    window.addEventListener(
      "online",
      handleConnectionChange
    );

    window.addEventListener(
      "offline",
      handleConnectionChange
    );

    return () => {
      window.removeEventListener(
        "online",
        handleConnectionChange
      );

      window.removeEventListener(
        "offline",
        handleConnectionChange
      );
    };
  }, [refresh]);

  const rows = [
    {
      name: "IndexedDB",
      description: "Local database API",
      available: diagnostics?.indexedDB ?? false,
      ready: Boolean(diagnostics)
    },
    {
      name: "Service Worker",
      description: "Offline worker support",
      available: diagnostics?.serviceWorker ?? false,
      ready: Boolean(diagnostics)
    },
    {
      name: "PWA Manifest",
      description: "Application manifest",
      available: diagnostics?.manifest ?? false,
      ready: Boolean(diagnostics)
    },
    {
      name: "Network",
      description: "Browser connection status",
      available: diagnostics?.online ?? false,
      ready: Boolean(diagnostics),
      customLabel: diagnostics
        ? diagnostics.online
          ? "ONLINE"
          : "OFFLINE"
        : undefined
    }
  ];

  return (
    <section
      className="diagnostics-panel"
      aria-label="Browser diagnostics"
    >
      <div className="diagnostics-heading">
        <div>
          <span className="section-label">
            BROWSER DIAGNOSTICS
          </span>

          <h3>Foundation checks</h3>

          <p>
            Browser capabilities required by the
            offline architecture.
          </p>
        </div>

        <button
          type="button"
          className="diagnostic-refresh"
          onClick={() => void refresh()}
          disabled={checking}
        >
          {checking ? "CHECKING..." : "CHECK AGAIN"}
          <span aria-hidden="true"> ↻</span>
        </button>
      </div>

      <div className="diagnostic-list">
        {rows.map((item) => (
          <div
            className="diagnostic-row"
            key={item.name}
          >
            <div className="diagnostic-indicator">
              <span
                className={
                  item.ready && item.available
                    ? "status-circle available"
                    : item.ready
                      ? "status-circle unavailable"
                      : "status-circle checking"
                }
              />
            </div>

            <div className="diagnostic-information">
              <strong>{item.name}</strong>

              <span>{item.description}</span>
            </div>

            <div
              className={
                item.ready && item.available
                  ? "diagnostic-result success"
                  : "diagnostic-result pending"
              }
            >
              {!item.ready
                ? "CHECKING"
                : item.customLabel ??
                  (item.available
                    ? "SUPPORTED"
                    : "UNAVAILABLE")}
            </div>
          </div>
        ))}
      </div>

      <div className="diagnostics-note">
        <span aria-hidden="true">i</span>

        <p>
          Browser support is not the same as verified
          offline gameplay. Actual save, load, and
          offline simulation tests will be performed
          in their respective development stages.
        </p>
      </div>

      {diagnostics?.serviceWorker && (
        <div className="worker-information">
          Service Worker registration:{" "}
          <strong>
            {diagnostics.serviceWorkerRegistered
              ? "ACTIVE"
              : "NOT ACTIVE"}
          </strong>
        </div>
      )}
    </section>
  );
        }
