# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also generates route types)
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a **Next.js 16 (App Router)** project with **TypeScript**, **Tailwind CSS v4**, and **React 19**.

### Structure

```
src/
  app/           # App Router — each folder is a route segment
    layout.tsx   # Root layout (wraps all pages)
    page.tsx     # Home page (/)
    globals.css  # Global styles + Tailwind imports
```

### Key conventions

- **Routing**: File-based via App Router. Add `page.tsx` inside `src/app/<route>/` to create a new route. Use `layout.tsx` for shared UI within a segment.
- **Path alias**: `@/*` maps to `src/*` (e.g. `import Foo from "@/components/Foo"`).
- **Styling**: Tailwind CSS v4 — configured via CSS (`@import "tailwindcss"` in `globals.css`), not `tailwind.config.js`.
- **Server vs Client components**: Components are Server Components by default. Add `"use client"` at the top of a file only when you need browser APIs, event listeners, or React hooks.
- **TypeScript**: Strict mode is on. Route types are auto-generated on `build`.
