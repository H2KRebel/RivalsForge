# Changelog

All notable changes to RivalsForge are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Phase 1: Setup (2026-12-12)

#### Added

- Next.js 16 (App Router) project with TypeScript and Tailwind CSS 4 (#1)
- Prettier with Tailwind class sorting, plus `lint`, `typecheck`, `format` and `format:check` scripts (#2)
- App shell: dark theme, header, footer with fan-project disclaimer, original site icon (#3)
- Hero domain constants: roles, attack types, ability types, palettes, emblems, Team-Up heroes and character limits (#4)
- Hero concept Zod schema shared by Simple and Complex modes, with per-mode required fields and a `createEmptyHero()` factory (#4)
- Vitest and React Testing Library setup, with unit tests for the hero schema (#5)

#### Notes

- TypeScript is pinned to `~6.0.3` because `typescript-eslint` supports versions below 6.1.
- jsdom is pinned to `^29` because jsdom 30+ needs Node 22.22 or later.
