import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Game Lobby (MVP)</h1>
      <p style={{ marginBottom: 24, opacity: 0.8 }}>
        Choose a game to play.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
            <h2 style={{ fontSize: 22, margin: 0 }}>Connect 4</h2>
            <p style={{ marginTop: 8, marginBottom: 0, opacity: 0.8 }}>
              Local 2-player, same device.
            </p>
          </div>

          <Link
            href="/play/connect4"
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
            <h2 style={{ fontSize: 22, margin: 0 }}>Checkers</h2>
            <p style={{ marginTop: 8, marginBottom: 0, opacity: 0.8 }}>
              Local 2-player, same device.
            </p>
          </div>

          <Link
            href="/play/checkers"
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
      </div>
    </main>
  );
}
