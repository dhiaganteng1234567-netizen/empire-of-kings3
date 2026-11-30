export default function Loading() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "24px",
        background: "#0a111c",
        color: "#e8e0d1",
        fontFamily: "Georgia, serif",
        textAlign: "center"
      }}
    >
      <div
        style={{
          width: 62,
          height: 62,
          border: "1px solid #b99a59",
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          color: "#e0c78e",
          fontSize: 27,
          marginBottom: 24
        }}
      >
        E
      </div>

      <div
        style={{
          color: "#e0c78e",
          fontSize: 18,
          letterSpacing: 3
        }}
      >
        EMPIRE OF KINGS
      </div>

      <p
        style={{
          color: "#8997a5",
          fontSize: 11,
          letterSpacing: 2
        }}
      >
        REWRITE THE COURSE OF HISTORY.
      </p>

      <div
        style={{
          width: 32,
          height: 2,
          marginTop: 24,
          background: "#b99a59"
        }}
      />
    </main>
  );
}
