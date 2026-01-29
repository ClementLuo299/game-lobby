# Source Code Documentation

This directory contains the application source code using Next.js App Router, where each file and folder represents a route in the application.

## Application Directory Structure

### Root Application Files

- **`layout.tsx`** - Root layout component that wraps all pages. Sets up:
  - HTML document structure with `<html>` and `<body>` tags
  - Google Fonts (Geist Sans and Geist Mono) via Next.js font optimization
  - Global CSS imports
  - Page metadata (title and description)
  - Font CSS variables applied to the body element

- **`page.tsx`** - Home page component (`/` route). Displays the game lobby interface with:
  - A welcome heading and description
  - Game cards for Tic-Tac-Toe, Connect 4, and Checkers, each with a "Play" button
  - Links to `/play/tic-tac-toe`, `/play/connect4`, and `/play/checkers`
  - Inline styles for layout and styling

- **`globals.css`** - Global stylesheet that imports Tailwind CSS. This file is imported in `layout.tsx` and applies Tailwind utility classes throughout the application.

- **`favicon.ico`** - Website favicon displayed in browser tabs and bookmarks.

### Game Routes (`play/`)

All games are implemented using Phaser.js and are client components (`"use client"`). Phaser is dynamically imported to avoid server-side rendering issues.

- **`play/tic-tac-toe/page.tsx`** - Tic-Tac-Toe game page (`/play/tic-tac-toe` route). Implements:
  - A 3x3 game board with interactive cells using Phaser rectangles
  - Turn-based gameplay for two players (X and O)
  - Win detection (checks all 8 winning combinations)
  - Draw detection
  - Visual highlighting of winning cells in green
  - Hover effects on interactive cells
  - Reset functionality
  - Navigation link back to the lobby
  - Game state management within Phaser scene class

- **`play/connect4/page.tsx`** - Connect 4 game page (`/play/connect4` route). Implements:
  - A 6x7 game board with circular cells
  - Turn-based gameplay for two players (Red and Yellow)
  - Column buttons at the top to drop pieces
  - Piece drop animation with bounce effect
  - Win detection (4 in a row: horizontal, vertical, or diagonal)
  - Draw detection when board is full
  - Visual feedback on column buttons
  - Reset functionality
  - Navigation link back to the lobby
  - Game state management within Phaser scene class

- **`play/checkers/page.tsx`** - Checkers game page (`/play/checkers` route). Implements:
  - An 8x8 checkerboard with alternating dark and light squares
  - Turn-based gameplay for two players (Red and Black)
  - Click to select pieces, click destination to move
  - Basic move validation (diagonal moves, jumps)
  - King promotion when pieces reach the opposite end
  - Win detection (no pieces remaining)
  - Visual highlighting of selected pieces
  - Reset functionality
  - Navigation link back to the lobby
  - Game state management within Phaser scene class

## Next.js App Router

This project uses Next.js App Router, which means:
- Files in this directory automatically become routes
- `page.tsx` files define the UI for a route
- `layout.tsx` files wrap routes with shared UI
- Folders create URL path segments

For example:
- `page.tsx` → `/` (home page)
- `play/tic-tac-toe/page.tsx` → `/play/tic-tac-toe` (Tic-Tac-Toe game)
- `play/connect4/page.tsx` → `/play/connect4` (Connect 4 game)
- `play/checkers/page.tsx` → `/play/checkers` (Checkers game)

