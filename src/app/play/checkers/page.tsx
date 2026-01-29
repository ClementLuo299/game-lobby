"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

type PieceType = "red" | "black" | null;
type Piece = {
  type: "red" | "black";
  isKing: boolean;
} | null;

function isValidMove(
  board: Piece[][],
  fromRow: number,
  fromCol: number,
  toRow: number,
  toCol: number,
  currentPlayer: "red" | "black"
): { valid: boolean; isJump: boolean; jumpedRow?: number; jumpedCol?: number } {
  // Check bounds
  if (toRow < 0 || toRow >= 8 || toCol < 0 || toCol >= 8) {
    return { valid: false, isJump: false };
  }

  // Check if destination is empty
  if (board[toRow][toCol] !== null) {
    return { valid: false, isJump: false };
  }

  const piece = board[fromRow][fromCol];
  if (!piece || piece.type !== currentPlayer) {
    return { valid: false, isJump: false };
  }

  const rowDiff = toRow - fromRow;
  const colDiff = Math.abs(toCol - fromCol);

  // Check if it's a diagonal move
  if (Math.abs(rowDiff) !== colDiff) {
    return { valid: false, isJump: false };
  }

  // Regular move (one square)
  if (Math.abs(rowDiff) === 1 && colDiff === 1) {
    if (piece.isKing) {
      return { valid: true, isJump: false };
    }
    // Red moves down, black moves up
    if (currentPlayer === "red" && rowDiff === 1) {
      return { valid: true, isJump: false };
    }
    if (currentPlayer === "black" && rowDiff === -1) {
      return { valid: true, isJump: false };
    }
    return { valid: false, isJump: false };
  }

  // Jump move (two squares)
  if (Math.abs(rowDiff) === 2 && colDiff === 2) {
    const jumpedRow = fromRow + rowDiff / 2;
    const jumpedCol = fromCol + (toCol - fromCol) / 2;
    const jumpedPiece = board[jumpedRow][jumpedCol];

    if (jumpedPiece && jumpedPiece.type !== currentPlayer) {
      if (piece.isKing) {
        return { valid: true, isJump: true, jumpedRow, jumpedCol };
      }
      // Red moves down, black moves up
      if (currentPlayer === "red" && rowDiff === 2) {
        return { valid: true, isJump: true, jumpedRow, jumpedCol };
      }
      if (currentPlayer === "black" && rowDiff === -2) {
        return { valid: true, isJump: true, jumpedRow, jumpedCol };
      }
    }
  }

  return { valid: false, isJump: false };
}

export default function CheckersPage() {
  const gameRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    import("phaser").then((Phaser) => {
      class CheckersScene extends Phaser.Scene {
        private board: Piece[][] = Array(8).fill(null).map(() => Array(8).fill(null));
        private currentPlayer: "red" | "black" = "red";
        private cells: any[][] = [];
        private pieces: any[][] = [];
        private statusText!: any;
        private resetButton!: any;
        private resetText!: any;
        private selectedPiece: { row: number; col: number } | null = null;
        private cellSize: number = 60;
        private boardStartX: number = 0;
        private boardStartY: number = 0;
        private gameOver: boolean = false;

        constructor() {
          super({ key: "CheckersScene" });
        }

        create() {
          const width = this.cameras.main.width;
          const height = this.cameras.main.height;

          // Calculate board position
          const boardSize = this.cellSize * 8;
          this.boardStartX = (width - boardSize) / 2;
          this.boardStartY = 80;

          // Initialize board with starting positions
          this.initializeBoard();

          // Create board cells
          for (let row = 0; row < 8; row++) {
            this.cells[row] = [];
            this.pieces[row] = [];
            for (let col = 0; col < 8; col++) {
              const x = this.boardStartX + col * this.cellSize + this.cellSize / 2;
              const y = this.boardStartY + row * this.cellSize + this.cellSize / 2;

              // Alternate colors for checkerboard
              const isDark = (row + col) % 2 === 1;
              const cellColor = isDark ? 0x8b4513 : 0xf5deb3;
              const cell = this.add.rectangle(x, y, this.cellSize, this.cellSize, cellColor, 1);
              cell.setStrokeStyle(1, 0x000000, 0.2);
              cell.setInteractive({ useHandCursor: true });
              cell.setData("row", row);
              cell.setData("col", col);
              cell.on("pointerdown", () => this.handleCellClick(row, col));
              this.cells[row][col] = cell;

              // Create piece (initially null)
              this.pieces[row][col] = null;
            }
          }

          // Draw pieces
          this.updatePieces();

          // Status text
          this.statusText = this.add.text(width / 2, 40, "Red's Turn", {
            fontSize: "18px",
            color: "#000000",
          });
          this.statusText.setOrigin(0.5);

          // Reset button
          const resetY = this.boardStartY + boardSize + 40;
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

        private initializeBoard() {
          // Clear board
          this.board = Array(8).fill(null).map(() => Array(8).fill(null));

          // Place red pieces (top 3 rows)
          for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 8; col++) {
              if ((row + col) % 2 === 1) {
                this.board[row][col] = { type: "red", isKing: false };
              }
            }
          }

          // Place black pieces (bottom 3 rows)
          for (let row = 5; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
              if ((row + col) % 2 === 1) {
                this.board[row][col] = { type: "black", isKing: false };
              }
            }
          }
        }

        private updatePieces() {
          // Remove all existing piece graphics
          for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
              if (this.pieces[row][col]) {
                this.pieces[row][col].destroy();
                this.pieces[row][col] = null;
              }
            }
          }

          // Draw pieces
          for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
              const piece = this.board[row][col];
              if (piece) {
                const x = this.boardStartX + col * this.cellSize + this.cellSize / 2;
                const y = this.boardStartY + row * this.cellSize + this.cellSize / 2;
                const color = piece.type === "red" ? 0xdc2626 : 0x1f2937;

                const pieceGraphic = this.add.circle(x, y, this.cellSize / 2 - 5, color, 1);
                pieceGraphic.setStrokeStyle(2, 0x000000, 0.3);

                // Draw king indicator
                if (piece.isKing) {
                  this.add.text(x, y, "♔", {
                    fontSize: "20px",
                    color: "#ffffff",
                  }).setOrigin(0.5);
                }

                this.pieces[row][col] = pieceGraphic;
              }
            }
          }

          // Highlight selected piece
          if (this.selectedPiece) {
            const { row, col } = this.selectedPiece;
            this.cells[row][col].setStrokeStyle(3, 0xffff00, 1);
          }
        }

        private handleCellClick(row: number, col: number) {
          if (this.gameOver) return;

          const piece = this.board[row][col];

          // If clicking on own piece, select it
          if (piece && piece.type === this.currentPlayer) {
            this.selectedPiece = { row, col };
            this.updatePieces();
            return;
          }

          // If a piece is selected, try to move
          if (this.selectedPiece) {
            const { row: fromRow, col: fromCol } = this.selectedPiece;
            const moveResult = isValidMove(this.board, fromRow, fromCol, row, col, this.currentPlayer);

            if (moveResult.valid) {
              // Move the piece
              this.board[row][col] = this.board[fromRow][fromCol];
              this.board[fromRow][fromCol] = null;

              // Remove jumped piece
              if (moveResult.isJump && moveResult.jumpedRow !== undefined && moveResult.jumpedCol !== undefined) {
                this.board[moveResult.jumpedRow][moveResult.jumpedCol] = null;
              }

              // Check for king promotion
              if (this.currentPlayer === "red" && row === 7) {
                if (this.board[row][col]) {
                  this.board[row][col]!.isKing = true;
                }
              } else if (this.currentPlayer === "black" && row === 0) {
                if (this.board[row][col]) {
                  this.board[row][col]!.isKing = true;
                }
              }

              this.selectedPiece = null;
              this.updatePieces();

              // Switch player
              this.currentPlayer = this.currentPlayer === "red" ? "black" : "red";
              this.statusText.setText(`${this.currentPlayer === "red" ? "Red" : "Black"}'s Turn`);

              // Check for game over (simple check - no pieces left)
              const redPieces = this.countPieces("red");
              const blackPieces = this.countPieces("black");
              if (redPieces === 0) {
                this.gameOver = true;
                this.statusText.setText("Black Wins!");
              } else if (blackPieces === 0) {
                this.gameOver = true;
                this.statusText.setText("Red Wins!");
              }
            } else {
              // Invalid move, deselect
              this.selectedPiece = null;
              this.updatePieces();
            }
          }
        }

        private countPieces(player: "red" | "black"): number {
          let count = 0;
          for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
              if (this.board[row][col]?.type === player) {
                count++;
              }
            }
          }
          return count;
        }

        private resetGame() {
          this.initializeBoard();
          this.currentPlayer = "red";
          this.selectedPiece = null;
          this.gameOver = false;
          this.statusText.setText("Red's Turn");
          this.updatePieces();
        }
      }

      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 800,
        height: 700,
        parent: containerRef.current,
        scene: CheckersScene,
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
        <h1 style={{ fontSize: 28, margin: 0 }}>Checkers</h1>
        <Link href="/" style={{ textDecoration: "none", opacity: 0.85 }}>
          ← Back to Lobby
        </Link>
      </div>
      <div ref={containerRef} style={{ marginTop: 16, display: "flex", justifyContent: "center" }} />
    </main>
  );
}

