import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Game Lobby (MVP)</h1>
      <p style={{ marginBottom: 24, opacity: 0.8 }}>
        Choose a game to play. (For now: just one!)
      </p>

      <section
        style={{
          border: "1px solid rgba(0,0,0,0.15)",
          borderRadius: 12,
          padding: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div>
          <h2 style={{ fontSize: 22, margin: 0 }}>Tic-Tac-Toe</h2>
          <p style={{ marginTop: 8, marginBottom: 0, opacity: 0.8 }}>
            Local 2-player, same device.
          </p>
        </div>

        <Link
          href="/play/tic-tac-toe"
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.2)",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Play
        </Link>
      </section>
    </main>
  );
}
