# Changelog

All notable changes to RivalsForge are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Simpler code and tooling (2026-12-18)

#### Removed

- Prettier, its Tailwind plugin, `.prettierrc.json`, `.prettierignore` and `.gitattributes`
- The `format`, `format:check`, `typecheck` and `test:watch` scripts (`npm run build` already checks types)
- Code comments
- All tests, the Vitest config and setup, the `test` script, and the test-only packages (Vitest, Testing Library, jsdom, `@vitejs/plugin-react`)
- Exports that only the tests used

#### Changed

- Each form section keeps its editor in the same file (attacks, abilities, stats)
- The card is three files: `HeroCard` (both layouts), `cardParts` (sections) and `MoveRow` (one move, its key badge and stats)
- Option groups take a plain list plus optional labels, so the `toOptions` helper and hand-built option lists are gone
- Unused exported types and schemas removed

### Card layouts, cost and stats (2026-12-18)

#### Added

- Wide card layout (1000px, landscape): the hero in a panel on the left, then two columns of moves. It's the default; the 600px card is still there as "Tall". Pick one under "Card style"
- Cost for each ability and the ultimate in Complex mode (free text, e.g. "65/s" or "3400"), shown on the card after Cooldown
- Mouse icons in place of "Left Click", "Right Click" and "Middle Click" on the card (screen readers still hear the text). Controller buttons are always spelled out
- Tests for the layouts, cost, mouse icons and opening older saves

#### Changed

- Health, speed and difficulty are now in Simple mode too, on the form and the card
- The "Colour" section is now "Card style" and holds the layout and colour
- Saved drafts and share links made before a new field existed still open: missing fields get their defaults instead of the whole hero being rejected

### Secondary attack, Team-Up and shared keys (2026-12-17)

#### Added

- Optional secondary attack (Right Click / LT by default), switched on with a checkbox. It needs a name when it's on, and the card shows it under "Attacks"
- Two Team-Up slots in both modes, each with a partner hero, name, key and description, plus a cooldown in Complex mode. Each needs a name once its partner is picked, and the card lists every Team-Up that has a partner
- Stance for each ability (e.g. "In flight"), so two abilities can share a key; the card shows the stance next to the name
- Passives section in both modes, with an optional second passive (switched on with a checkbox; it needs a name when it's on)

#### Changed

- The attack fields are now labelled "Primary attack …" and sit in an "Attacks" section
- Passive and Team-Up are separate sections, and both are now in Simple mode too
- A Team-Up now needs a name instead of a description

### Phase 5: Drafts and share links (2026-12-17)

#### Added

- Auto-saved draft: the hero is saved in the browser as you type and comes back after a reload. A saved draft is checked against the hero schema before it's used
- Copy link: puts the hero in the link (compressed with lz-string, after `#hero=`). Opening the link loads that hero; uploaded images aren't included
- New hero button: asks first, then clears the hero but keeps the mode and controls
- Tests for drafts, share links and New hero

#### Changed

- The live preview sits beside the form from 1024px wide (was 1280px), scaled to fit; the Edit/Preview toggle is now only for narrower screens
- The builder renders only in the browser (`use(browser())`), because it starts from the saved draft

### Mobile layout and controls (2026-12-17)

#### Added

- Controls choice (Mouse & keyboard or Controller): each move gets one key field, and the card shows only that binding. Both sets are kept, so switching loses nothing
- Edit/Preview toggle on phones and tablets; exporting with missing fields switches back to the form and focuses the first one

#### Changed

- Simple mode now has the primary attack's name, key and description; its type and stats stay in Complex mode. The card shows the attack once it has a name
- Restyled card: hexagon icon frames with the key under the icon, bold uppercase move names, and underlined section headings
- The card scales down to fit narrow screens; the exported PNG keeps its full size

#### Fixed

- The page no longer scrolls sideways on phones
- The "fill in the fields" message clears once the fields are filled in

### Phase 4: Hero card and PNG export (2026-12-17)

#### Added

- Hero card laid out as an ability sheet: hero image, name, alias, role, moves with mouse & keyboard and controller chips, and stat chips; Complex mode adds stats, primary attack, passive and Team-Up (#17)
- Live preview next to the form that updates as you type (#17)
- Export PNG: checks the required fields first, then downloads the card at 2x size, named after the hero (#18)
- Tests for the card, the preview and the export (#18)

#### Changed

- Key bindings and the hero image are now in Simple mode too; ability images, types and stats stay in Complex mode (#16)

#### Fixed

- The builder renders inside a Suspense boundary, so Next.js no longer reports a prerender error for the ability list's random React keys

### Phase 3: Complex mode (2026-12-17)

#### Added

- Primary attack: name, key, type (Hitscan, Projectile, Melee or Beam), description, damage, range and ammo (#12)
- Ability details: uploaded image, key, type, damage, cooldown, range and duration for both abilities and the ultimate (#12)
- Hero artwork upload, health, movement speed and a 1–5 star difficulty (#12)
- Passive and a Team-Up with an existing hero (name only, as plain text) (#12)
- Number, dropdown, image upload and star rating fields (#11)
- Uploaded images are shrunk in the browser (256px icons, 1024px artwork) so drafts stay small (#11)
- Tests for Complex mode numbers, images, pickers and Team-Up (#13)
- Mouse & keyboard and controller bindings for each ability, the ultimate and the primary attack, with a list of common keys and buttons (#14)
- Add and remove abilities, from 1 up to 10, plus the ultimate (#15)

#### Changed

- Primary attack type moved from Simple mode into the Complex primary attack (#10)
- A passive is optional; Complex mode only requires a combo description once a Team-Up partner is chosen (#10)

#### Removed

- Lore (backstory, affiliation and voice lines) (#10)

### Phase 2: Builder state and Simple mode (2026-12-17)

#### Added

- Zustand store that holds the hero being edited, so the preview and autosave can read it later (#6)
- Accessible form pieces: text field with error message and character count, and button-style radio groups (#7)
- Simple mode form: hero name, alias, role, primary attack, two abilities and an ultimate, validated with React Hook Form and the Zod schema (#7)
- Colour theme picker with six palettes and a custom accent colour (#8)
- Simple/Complex mode toggle; switching hides or shows fields without losing values (#9)
- Component tests for typing, pickers, required errors and mode switching (#7)

#### Changed

- Vitest now uses Vite's built-in tsconfig path resolution instead of the `vite-tsconfig-paths` plugin

#### Removed

- Emblems: the emblem picker and the `emblem` field on the hero concept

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
