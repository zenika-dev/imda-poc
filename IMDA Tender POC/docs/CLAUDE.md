# IMDA Tender POC — conventions

React 19 + TS + Vite + Tailwind v4 + Directus. Content, page composition, and the
**design language** all live in Directus so content managers self-serve the FE
with no deploy. Read this before changing code so every change stays consistent.

## The three ideas everything hangs off

1. **Theming = data.** A `design_systems` row (colors, fonts, radius, shadow) is
   applied at runtime as CSS variables by `src/components/ThemeProvider.tsx`.
   Switching the active row reskins the whole site.
2. **Composition = blocks.** A `pages` row has a `blocks` many-to-any field. Each
   block type is its own Directus collection + a React component.
3. **Navigation = data.** The `navigation` collection is self-referential
   (`parent` M2O → `children` O2M alias). Top-level items with children render a
   desktop mega-menu panel and a mobile accordion. Each item has an optional
   `description` and `image`. `useNavigation` fetches the flat list and builds the
   tree client-side; `Navbar.tsx` renders it with click-outside close.

## Hard rules

- **Use semantic tokens only.** Components use `bg-primary`, `text-text-muted`,
  `rounded-base`, `shadow-card`, `font-heading`, etc. **Never** hardcode hex
  colors, raw radii, or `rounded-lg`/`shadow-md`-style fixed utilities — they
  won't respond to design-system switching. The token set is declared in
  `src/index.css` (`@theme`) and mapped in `src/lib/theme.ts`.
- **Variants via CVA.** Component variants use `class-variance-authority`, with
  the `cva()` config kept local (not exported) so Fast Refresh stays happy.
- **Blocks have one signature.** Every block component is
  `({ item }: BlockComponentProps)` and narrows once: `const data = item as XBlock`.

## Block schema = single source of truth

`src/blocks/blocks.config.js` defines every block's Directus collection + fields.
It is imported by BOTH `scripts/setup-directus.mjs` (to create collections + the
M2A `allowed_collections`) and `src/blocks/manifest.ts` (to map collection →
component). Keep `blocks.config.js`, its `blocks.config.d.ts`, the `*Block` type
in `src/lib/types.ts`, and the component in sync.

## Adding a block (what the `/add-block` skill automates)

1. Append an entry to `src/blocks/blocks.config.js`.
2. Add a `*Block` interface to `src/lib/types.ts` and to the `Schema` type.
3. Create `src/blocks/components/<Name>.tsx` (semantic tokens + CVA).
4. Register it in `src/blocks/manifest.ts` (`blockRegistry`).
5. Re-run `npm run setup:directus` (idempotent — existing collections are skipped).

## Layout

```
src/
  blocks/         blocks.config.js (SSOT) · manifest.ts · BlockRenderer.tsx · components/
  components/     ThemeProvider · DesignSwitcher · ui/ (Button, Container, Section) · layout/
                  layout/Navbar.tsx — NavLink helper · ChildCard (mega-menu card) · desktop
                  mega-menu panel · mobile accordion; click-outside via headerRef
  hooks/          useGlobals · useNavigation (flat→tree) · usePage
  lib/            directus · assets · theme · themeContext · types
                  types.ts NavItem: id, label, url, sort, description?, image?, parent?, children?
  pages/          Page.tsx (renders blocks for a slug; "home" = /)
scripts/          setup-directus.mjs (provisioning + seed; idempotent — checks existing data)
```
