export default function NotFound() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 900 }}>Page not found</h1>
      <p style={{ marginTop: 10, opacity: 0.8 }}>
        That flowchart doesn’t exist (or the link is wrong).
      </p>

      <a
        href="/"
        style={{
          display: "inline-block",
          marginTop: 16,
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid #ddd",
          textDecoration: "none",
          color: "black",
          background: "white",
          fontWeight: 700,
        }}
      >
        Back to home
      </a>
    </main>
  );
}


