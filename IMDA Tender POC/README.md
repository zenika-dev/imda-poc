# IMDA Tender POC

A proof-of-concept that recreates the **IMDA website** look-and-feel (main navbar
+ a few pages) with all content, **page composition**, and the **design language**
managed in Directus — so content managers can self-serve front-end changes that
normally require engineers.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4** + `@directus/sdk`.

> Directus is the same engine that powers GovTech's Optical, so this pattern is
> portable to it.

## What it demonstrates

- **Theming = data.** A `design_systems` row (colors, fonts, radius, shadow) is
  applied at runtime as CSS variables. Edit it → the whole site reskins, no deploy.
- **Composition = blocks.** Pages are an ordered many-to-any list of section
  blocks. Reorder/add/remove them in Directus → the layout changes, no deploy.
- **Navigation = data.** The navbar is driven by a `navigation` collection with
  self-referential parent/children — content managers add dropdown sub-sections
  (with descriptions and images) without touching code.
- **Kit extension via skills.** New blocks and design systems are scaffolded by
  the Claude Code skills in [`.claude/skills/`](../.claude/skills/).

See [`CLAUDE.md`](./CLAUDE.md) for the architecture and conventions.

## Prerequisites

- Node.js 20+ and npm
- Docker (for Directus)

## 1. Start Directus

See the [root README](../README.md#start-the-directus-server-docker) for the
Docker command (enable CORS + WebSockets). Then create a **static access token**
on your admin user (avatar → profile → Token).

## 2. Install + provision + run

```bash
npm install
DIRECTUS_TOKEN="your-static-token" npm run setup:directus
npm run dev
```

`setup:directus` creates `design_systems`, `globals`, `navigation` (with
`parent`/`description`/`image` dropdown fields + self-referential relation),
`pages` (with the `blocks` M2A), one collection per block, grants public read,
and seeds IMDA-style content + two design systems + nav sub-items. Re-running is
safe — existing collections, fields, and seed rows are skipped.

| Variable          | Default                   | Description                        |
| ----------------- | ------------------------- | ---------------------------------- |
| `DIRECTUS_TOKEN`  | —                         | Static access token (recommended). |
| `DIRECTUS_URL`    | `http://localhost:8055`   | Directus base URL.                 |

## The 3-act demo

> Presenting this? See **[DEMO.md](./DEMO.md)** for the full script — talking
> points, commands, and expected output for each step.

1. **Rebrand** — in Directus, edit the active **IMDA** `design_systems` row
   (e.g. `color_primary`, `radius`) → reload → the site reskins.
2. **Recompose** — open a **page**, reorder/add/remove **blocks** → reload →
   the layout changes. No code, no deploy.
3. **Switch design language** — set the **SGDS Clean** `design_systems` row
   `is_active` (or use the on-screen Design switcher) → the whole feel flips.

Then: run `/add-block` to add a new section type, or `/extract-theme` to generate
a new design system from a reference — kit extension in minutes.

## Scripts

| Command                  | Description                                               |
| ------------------------ | --------------------------------------------------------- |
| `npm run dev`            | Vite dev server (HMR).                                    |
| `npm run build`          | Type-check + build.                                       |
| `npm run lint`           | ESLint.                                                   |
| `npm run setup:directus` | Provision + seed Directus (idempotent).                   |
| `npm run reset:directus` | Wipe container + volumes, recreate, wait, then run setup. |
