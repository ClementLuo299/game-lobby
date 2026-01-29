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
  - A game card for Tic-Tac-Toe with a "Play" button that links to `/play/tic-tac-toe`
  - Inline styles for layout and styling

- **`globals.css`** - Global stylesheet that imports Tailwind CSS. This file is imported in `layout.tsx` and applies Tailwind utility classes throughout the application.

- **`favicon.ico`** - Website favicon displayed in browser tabs and bookmarks.

### Game Routes (`play/`)

- **`play/tic-tac-toe/page.tsx`** - Tic-Tac-Toe game page (`/play/tic-tac-toe` route). A client component (`"use client"`) that implements:
  - A 3x3 game board with interactive cells
  - Turn-based gameplay for two players (X and O)
  - Win detection (checks all 8 winning combinations)
  - Draw detection
  - Visual highlighting of winning cells
  - Reset functionality
  - Navigation link back to the lobby
  - Game state management using React hooks (`useState`)

## Next.js App Router

This project uses Next.js App Router, which means:
- Files in this directory automatically become routes
- `page.tsx` files define the UI for a route
- `layout.tsx` files wrap routes with shared UI
- Folders create URL path segments

For example:
- `page.tsx` → `/` (home page)
- `play/tic-tac-toe/page.tsx` → `/play/tic-tac-toe` (Tic-Tac-Toe game)

