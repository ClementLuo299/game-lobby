"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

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
  const gameRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    // Dynamically import Phaser to avoid SSR issues
    import("phaser").then((Phaser) => {
      class TicTacToeScene extends Phaser.Scene {
        private board: Cell[] = Array(9).fill(null);
        private xIsNext: boolean = true;
        private cells: any[] = [];
        private markers: any[] = [];
        private statusText!: any;
        private resetButton!: any;
        private resetText!: any;
        private cellSize: number = 110;
        private cellSpacing: number = 10;
        private boardStartX: number = 0;
        private boardStartY: number = 0;

        constructor() {
          super({ key: "TicTacToeScene" });
        }

        create() {
          const width = this.cameras.main.width;
          const height = this.cameras.main.height;

          // Calculate board position to center it
          const boardWidth = this.cellSize * 3 + this.cellSpacing * 2;
          const boardHeight = this.cellSize * 3 + this.cellSpacing * 2;
          this.boardStartX = (width - boardWidth) / 2;
          this.boardStartY = 100;

          // Create cells
          for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
              const index = row * 3 + col;
              const x = this.boardStartX + col * (this.cellSize + this.cellSpacing) + this.cellSize / 2;
              const y = this.boardStartY + row * (this.cellSize + this.cellSpacing) + this.cellSize / 2;

              // Create cell rectangle
              const cell = this.add.rectangle(x, y, this.cellSize, this.cellSize, 0xffffff, 1);
              cell.setStrokeStyle(1, 0x000000, 0.2);
              cell.setInteractive({ useHandCursor: true });
              cell.setData("index", index);

              cell.on("pointerdown", () => this.handleCellClick(index));
              cell.on("pointerover", () => {
                if (!this.board[index] && !this.getWinner().winner) {
                  cell.setFillStyle(0xf0f0f0);
                }
              });
              cell.on("pointerout", () => {
                const { line } = calculateWinner(this.board);
                const isWinningCell = line ? line.includes(index) : false;
                cell.setFillStyle(isWinningCell ? 0xc8ffc8 : 0xffffff);
              });

              this.cells[index] = cell;

              // Create marker text (initially empty)
              const marker = this.add.text(x, y, "", {
                fontSize: "44px",
                fontWeight: "700",
                color: "#000000",
              });
              marker.setOrigin(0.5);
              marker.setVisible(false);
              this.markers[index] = marker;
            }
          }

          // Status text
          this.statusText = this.add.text(width / 2, 50, "Turn: X", {
            fontSize: "18px",
            color: "#000000",
          });
          this.statusText.setOrigin(0.5);

          // Reset button
          const resetY = this.boardStartY + boardHeight + 40;
          this.resetButton = this.add.rectangle(width / 2, resetY, 120, 40, 0xffffff, 1);
          this.resetButton.setStrokeStyle(1, 0x000000, 0.2);
          this.resetButton.setInteractive({ useHandCursor: true });
          this.resetButton.on("pointerdown", () => this.resetGame());
          this.resetButton.on("pointerover", () => this.resetButton.setFillStyle(0xf0f0f0));
          this.resetButton.on("pointerout", () => this.resetButton.setFillStyle(0xffffff));

          this.resetText = this.add.text(width / 2, resetY, "Reset", {
            fontSize: "16px",
            fontWeight: "600",
            color: "#000000",
          });
          this.resetText.setOrigin(0.5);

          this.updateDisplay();
        }

        private getCurrentPlayer(): Player {
          return this.xIsNext ? "X" : "O";
        }

        private getWinner(): { winner: Player | null; line: number[] | null } {
          return calculateWinner(this.board);
        }

        private handleCellClick(index: number) {
          const { winner } = this.getWinner();
          if (this.board[index] || winner) return;

          this.board[index] = this.getCurrentPlayer();
          this.xIsNext = !this.xIsNext;

          this.updateDisplay();
        }

        private updateDisplay() {
          const { winner, line } = this.getWinner();
          const isDraw = !winner && this.board.every((c) => c !== null);

          // Update status text
          if (winner) {
            this.statusText.setText(`Winner: ${winner}`);
          } else if (isDraw) {
            this.statusText.setText("Draw!");
          } else {
            this.statusText.setText(`Turn: ${this.getCurrentPlayer()}`);
          }

          // Update markers and cell colors
          for (let i = 0; i < 9; i++) {
            const cell = this.cells[i];
            const marker = this.markers[i];
            const isWinningCell = line ? line.includes(i) : false;

            // Update marker
            if (this.board[i]) {
              marker.setText(this.board[i]);
              marker.setVisible(true);
            } else {
              marker.setVisible(false);
            }

            // Update cell color
            if (isWinningCell) {
              cell.setFillStyle(0xc8ffc8); // Light green for winning cells
            } else {
              cell.setFillStyle(0xffffff);
            }

            // Disable interaction if cell is filled or game is over
            if (this.board[i] || winner) {
              cell.disableInteractive();
            } else {
              cell.setInteractive({ useHandCursor: true });
            }
          }
        }

        private resetGame() {
          this.board = Array(9).fill(null);
          this.xIsNext = true;
          this.updateDisplay();

          // Re-enable all cells
          for (const cell of this.cells) {
            cell.setInteractive({ useHandCursor: true });
          }
        }
      }

      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: containerRef.current,
        scene: TicTacToeScene,
        backgroundColor: "#ffffff",
      };

      gameRef.current = new Phaser.Game(config);
    });

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Tic-Tac-Toe</h1>
        <Link href="/" style={{ textDecoration: "none", opacity: 0.85 }}>
          ← Back to Lobby
        </Link>
      </div>
      <div ref={containerRef} style={{ marginTop: 16, display: "flex", justifyContent: "center" }} />
    </main>
  );
}
