"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[EOK] Critical application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#0a111c",
          color: "#e8e0d1",
          fontFamily: "Georgia, serif"
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 25,
            textAlign: "center"
          }}
        >
          <div
            style={{
              width: 65,
              height: 65,
              border: "1px solid #b99a59",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              color: "#e0c78e",
              fontSize: 29
            }}
          >
            E
          </div>

          <h1
            style={{
              marginTop: 28,
              fontWeight: 400
            }}
          >
            EMPIRE OF KINGS
          </h1>

          <p
            style={{
              maxWidth: 350,
              color: "#8997a5",
              fontSize: 13,
              lineHeight: 1.8
            }}
          >
            The application encountered a critical
            error. Please try loading it again.
          </p>

          {error.digest && (
            <p
              style={{
                color: "#b99a59",
                fontSize: 10
              }}
            >
              ERROR ID: {error.digest}
            </p>
          )}

          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: 20,
              padding: "13px 23px",
              border: "1px solid #b99a59",
              background: "#b99a59",
              color: "#101722",
              cursor: "pointer"
            }}
          >
            RELOAD APPLICATION
          </button>

          <p
            style={{
              marginTop: 30,
              color: "#8997a5",
              fontSize: 9,
              letterSpacing: 2
            }}
          >
            VERSION 0.0.1
          </p>
        </main>
      </body>
    </html>
  );
                }
