"use client";

import Link from "next/link";
import React from "react";

type Player = "X" | "O";
type Cell = Player | null;

function calculateWinner(board: Cell[]): { winner: Player | null; line: number[] | null } {
  const lines: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: null };
}

export default function TicTacToePage() {
  const [board, setBoard] = React.useState<Cell[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = React.useState(true);

  const currentPlayer: Player = xIsNext ? "X" : "O";
  const { winner, line } = calculateWinner(board);
  const isDraw = !winner && board.every((c) => c !== null);

  function onCellClick(i: number) {
    if (board[i] || winner) return;
    const next = board.slice();
    next[i] = currentPlayer;
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Tic-Tac-Toe</h1>
        <Link href="/" style={{ textDecoration: "none", opacity: 0.85 }}>
          ← Back to Lobby
        </Link>
      </div>

      <p style={{ marginTop: 12, opacity: 0.85 }}>
        {winner ? `Winner: ${winner}` : isDraw ? "Draw!" : `Turn: ${currentPlayer}`}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 110px)",
          gap: 10,
          marginTop: 16,
        }}
      >
        {board.map((cell, i) => {
          const isWinningCell = line ? line.includes(i) : false;
          return (
            <button
              key={i}
              onClick={() => onCellClick(i)}
              aria-label={`Cell ${i + 1}`}
              style={{
                width: 110,
                height: 110,
                fontSize: 44,
                fontWeight: 700,
                borderRadius: 14,
                border: "1px solid rgba(0,0,0,0.2)",
                cursor: board[i] || winner ? "not-allowed" : "pointer",
                background: isWinningCell ? "rgba(0, 200, 0, 0.12)" : "white",
              }}
            >
              {cell ?? ""}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
        <button
          onClick={reset}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,0.2)",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>
    </main>
  );
}
