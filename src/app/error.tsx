"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[EOK] Application error:", error);
  }, [error]);

  return (
    <main className="eok-error-screen">
      <div className="eok-error-emblem">E</div>

      <span className="eok-error-label">
        EMPIRE OF KINGS
      </span>

      <h1>Something went wrong.</h1>

      <p>
        The application encountered an unexpected
        error while displaying this page.
      </p>

      {error.digest && (
        <span className="eok-error-code">
          ERROR ID: {error.digest}
        </span>
      )}

      <button
        type="button"
        onClick={() => reset()}
      >
        TRY AGAIN
      </button>

      <span className="eok-error-version">
        VERSION 0.0.1
      </span>
    </main>
  );
        }
