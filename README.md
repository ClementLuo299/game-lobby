# Game Lobby

A Next.js-based game lobby application that serves as a hub for playing various games. Features three local 2-player games: Tic-Tac-Toe, Connect 4, and Checkers. All games are built with Phaser.js for smooth gameplay and animations.

## Project Structure

### Root Directory Files

#### Configuration Files

- **`package.json`** - Defines project metadata, dependencies, and npm scripts. Includes Next.js 16.1.6, React 19.2.3, TypeScript, Tailwind CSS, and ESLint. Scripts: `dev` (development server), `build` (production build), `start` (production server), and `lint` (code linting).

- **`package-lock.json`** - Automatically generated lock file that pins exact versions of all dependencies and their sub-dependencies for reproducible installs.

- **`tsconfig.json`** - TypeScript configuration file. Sets compiler options including strict mode, ES2017 target, React JSX support, and path aliases (`@/*` maps to `./src/*`). Configured for Next.js with incremental compilation.

- **`next.config.ts`** - Next.js configuration file. Currently contains default settings. Can be extended to customize build behavior, environment variables, and other Next.js features.

- **`next-env.d.ts`** - Auto-generated TypeScript declaration file for Next.js types. Should not be edited manually. Provides type definitions for Next.js-specific features.

- **`eslint.config.mjs`** - ESLint configuration using the flat config format. Extends Next.js ESLint presets for core web vitals and TypeScript. Ignores build directories (`.next/`, `out/`, `build/`) and the `next-env.d.ts` file.

- **`postcss.config.mjs`** - PostCSS configuration for processing CSS. Configured to use the Tailwind CSS PostCSS plugin for CSS transformation.

### Source Code Directory (`src/`)

Contains the application source code. See `src/app/README.md` for detailed explanations of the source files.

### Public Assets Directory (`public/`)

Contains static assets served at the root URL path. These files are accessible directly via their filenames (e.g., `/file.svg`).

- **`file.svg`** - SVG icon file
- **`globe.svg`** - SVG icon file
- **`next.svg`** - Next.js logo SVG
- **`vercel.svg`** - Vercel logo SVG
- **`window.svg`** - SVG icon file

### Other Directories

- **`node_modules/`** - Contains all installed npm packages and dependencies. This directory is generated when you run `npm install` and should not be edited manually. Typically excluded from version control.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Technology Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **UI Library**: React 19.2.3
- **Game Engine**: Phaser.js 3.90.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Linting**: ESLint with Next.js config

## Available Games

All games are local 2-player games played on the same device:

1. **Tic-Tac-Toe** - Classic 3x3 grid game where players take turns placing X and O markers
2. **Connect 4** - Drop colored pieces into columns to get 4 in a row (horizontal, vertical, or diagonal)
3. **Checkers** - Traditional checkerboard game with diagonal moves and jumps

## Project Status

This is an MVP (Minimum Viable Product) version of the game lobby. All games are implemented using Phaser.js for rendering and game logic. The architecture is set up to easily add more games in the future.
