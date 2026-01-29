"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

type Player = "R" | "Y"; // Red and Yellow
type Cell = Player | null;

function checkWinner(board: Cell[][], row: number, col: number, player: Player): boolean {
  const directions = [
    [0, 1],   // horizontal
    [1, 0],   // vertical
    [1, 1],   // diagonal \
    [1, -1],  // diagonal /
  ];

  for (const [dx, dy] of directions) {
    let count = 1; // Count the current piece

    // Check in positive direction
    for (let i = 1; i < 4; i++) {
      const newRow = row + dx * i;
      const newCol = col + dy * i;
      if (
        newRow >= 0 &&
        newRow < 6 &&
        newCol >= 0 &&
        newCol < 7 &&
        board[newRow][newCol] === player
      ) {
        count++;
      } else {
        break;
      }
    }

    // Check in negative direction
    for (let i = 1; i < 4; i++) {
      const newRow = row - dx * i;
      const newCol = col - dy * i;
      if (
        newRow >= 0 &&
        newRow < 6 &&
        newCol >= 0 &&
        newCol < 7 &&
        board[newRow][newCol] === player
      ) {
        count++;
      } else {
        break;
      }
    }

    if (count >= 4) {
      return true;
    }
  }

  return false;
}

export default function Connect4Page() {
  const gameRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    import("phaser").then((Phaser) => {
      class Connect4Scene extends Phaser.Scene {
        private board: Cell[][] = Array(6).fill(null).map(() => Array(7).fill(null));
        private currentPlayer: Player = "R";
        private cells: any[][] = [];
        private pieces: any[][] = [];
        private statusText!: any;
        private resetButton!: any;
        private resetText!: any;
        private columnButtons: any[] = [];
        private cellSize: number = 60;
        private cellSpacing: number = 5;
        private boardStartX: number = 0;
        private boardStartY: number = 0;
        private gameOver: boolean = false;

        constructor() {
          super({ key: "Connect4Scene" });
        }

        create() {
          const width = this.cameras.main.width;
          const height = this.cameras.main.height;

          // Calculate board position
          const boardWidth = this.cellSize * 7 + this.cellSpacing * 6;
          const boardHeight = this.cellSize * 6 + this.cellSpacing * 5;
          this.boardStartX = (width - boardWidth) / 2;
          this.boardStartY = 100;

          // Create board cells
          for (let row = 0; row < 6; row++) {
            this.cells[row] = [];
            this.pieces[row] = [];
            for (let col = 0; col < 7; col++) {
              const x = this.boardStartX + col * (this.cellSize + this.cellSpacing) + this.cellSize / 2;
              const y = this.boardStartY + row * (this.cellSize + this.cellSpacing) + this.cellSize / 2;

              const cell = this.add.circle(x, y, this.cellSize / 2 - 2, 0x1e3a8a, 1);
              cell.setStrokeStyle(2, 0x000000, 0.3);
              this.cells[row][col] = cell;

              // Create piece placeholder (initially invisible)
              const piece = this.add.circle(x, y, this.cellSize / 2 - 4, 0xffffff, 0);
              piece.setVisible(false);
              this.pieces[row][col] = piece;
            }
          }

          // Create column buttons at the top
          for (let col = 0; col < 7; col++) {
            const x = this.boardStartX + col * (this.cellSize + this.cellSpacing) + this.cellSize / 2;
            const y = this.boardStartY - 30;

            const button = this.add.rectangle(x, y, this.cellSize, 25, 0x4a5568, 1);
            button.setInteractive({ useHandCursor: true });
            button.setData("column", col);
            button.on("pointerdown", () => this.handleColumnClick(col));
            button.on("pointerover", () => {
              if (!this.gameOver && this.canPlaceInColumn(col)) {
                button.setFillStyle(0x718096);
              }
            });
            button.on("pointerout", () => button.setFillStyle(0x4a5568));
            this.columnButtons[col] = button;
          }

          // Status text
          this.statusText = this.add.text(width / 2, 50, "Player Red's Turn", {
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
        }

        private canPlaceInColumn(col: number): boolean {
          return this.board[0][col] === null;
        }

        private handleColumnClick(col: number) {
          if (this.gameOver || !this.canPlaceInColumn(col)) return;

          // Find the lowest empty row in this column
          let row = 5;
          while (row >= 0 && this.board[row][col] !== null) {
            row--;
          }

          if (row < 0) return;

          // Place the piece
          this.board[row][col] = this.currentPlayer;
          this.updatePiece(row, col, this.currentPlayer);

          // Check for winner
          if (checkWinner(this.board, row, col, this.currentPlayer)) {
            this.gameOver = true;
            this.statusText.setText(`Player ${this.currentPlayer === "R" ? "Red" : "Yellow"} Wins!`);
            this.disableAllButtons();
            return;
          }

          // Check for draw
          if (this.board[0].every((cell) => cell !== null)) {
            this.gameOver = true;
            this.statusText.setText("Draw!");
            return;
          }

          // Switch player
          this.currentPlayer = this.currentPlayer === "R" ? "Y" : "R";
          this.statusText.setText(`Player ${this.currentPlayer === "R" ? "Red" : "Yellow"}'s Turn`);
        }

        private updatePiece(row: number, col: number, player: Player) {
          const piece = this.pieces[row][col];
          const color = player === "R" ? 0xef4444 : 0xfbbf24; // Red or Yellow
          piece.setFillStyle(color, 1);
          piece.setVisible(true);

          // Animate piece falling
          const targetY = this.boardStartY + row * (this.cellSize + this.cellSpacing) + this.cellSize / 2;
          piece.y = this.boardStartY - 50;
          this.tweens.add({
            targets: piece,
            y: targetY,
            duration: 300,
            ease: "Bounce.easeOut",
          });
        }

        private disableAllButtons() {
          for (const button of this.columnButtons) {
            button.disableInteractive();
          }
        }

        private resetGame() {
          this.board = Array(6).fill(null).map(() => Array(7).fill(null));
          this.currentPlayer = "R";
          this.gameOver = false;
          this.statusText.setText("Player Red's Turn");

          // Hide all pieces
          for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 7; col++) {
              this.pieces[row][col].setVisible(false);
            }
          }

          // Re-enable all buttons
          for (const button of this.columnButtons) {
            button.setInteractive({ useHandCursor: true });
          }
        }
      }

      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: containerRef.current,
        scene: Connect4Scene,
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
        <h1 style={{ fontSize: 28, margin: 0 }}>Connect 4</h1>
        <Link href="/" style={{ textDecoration: "none", opacity: 0.85 }}>
          ← Back to Lobby
        </Link>
      </div>
      <div ref={containerRef} style={{ marginTop: 16, display: "flex", justifyContent: "center" }} />
    </main>
  );
}

