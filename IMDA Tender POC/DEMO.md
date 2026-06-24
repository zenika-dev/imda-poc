# IMDA Tender POC — Demo Guide

A presenter's script. Each step has **Do**, **Say** (points worth making),
**Command**, and **Expected output**.

The one-sentence pitch to land by the end:

> Today content managers can only edit words. This shows them self-serving the
> **front-end** too — rebranding, recomposing pages, and switching design
> language — with no engineers and no deploy. And when the toolkit needs
> extending, that's done by AI skills in minutes, not an engineering sprint.

**The mental model to repeat throughout — the two-speed model:**
- **Lane 1 (content managers):** operate the kit in Directus. Fast, self-serve.
- **Lane 2 (us, AI-accelerated):** extend the kit — new blocks, new design
  languages. Minutes, not sprints.

> Context worth dropping in once: Optical (the GovTech platform IMDA uses) is
> built on Directus. So this isn't a hypothetical — it's the same engine, and
> this pattern is portable to it.

---

## 0. Pre-flight (before the audience is watching)

Do this ~5 minutes early so the demo starts on a live site.

**Command — start Directus** (skip if `docker ps` already shows it on `:8055`):

```bash
docker run -d --name directus \
  -p 8055:8055 \
  -v directus-database:/directus/database \
  -v directus-uploads:/directus/uploads \
  -e KEY="poc-key-0123456789" \
  -e SECRET="poc-secret-0123456789" \
  -e ADMIN_EMAIL="admin@example.com" \
  -e ADMIN_PASSWORD="password" \
  -e WEBSOCKETS_ENABLED="true" \
  -e CORS_ENABLED="true" \
  -e CORS_ORIGIN="true" \
  directus/directus
```

**Command — provision + seed** (only needed the first time, or after wiping volumes):

```bash
cd "IMDA Tender POC"
npm install
npm run setup:directus
```

**Expected output (tail):**

```
🧱 Creating block collections...
  ✅ block_hero
  ✅ block_rich_text
  ✅ block_card_grid
  ✅ block_cta

🔗 Adding navigation dropdown fields...
  ✅ navigation.parent
  ✅ navigation.description
  ✅ navigation.image
  ✅ navigation.parent → navigation (self-ref)
  ✅ navigation.image → directus_files

🔗 Creating pages.blocks many-to-any...
  ✅ pages.blocks (M2A field)
  ✅ pages_blocks (junction)
  ✅ pages_blocks.pages_id → pages
  ✅ pages_blocks.item → [block_hero, block_rich_text, block_card_grid, block_cta]
...
✨ Setup complete!
```

**Command — start the site:**

```bash
npm run dev
```

**Expected output:**

```
  VITE v8.0.16  ready in 339 ms
  ➜  Local:   http://localhost:5173/
```

**Open two browser tabs:**
- Site: <http://localhost:5173>
- Directus admin: <http://localhost:8055/admin> (`admin@example.com` / `password`)

> ⚠️ Note for yourself: editing values in Directus admin requires a **browser
> reload** of the site tab to see them (the app fetches the design system on
> load). The on-screen **Design switcher** is the only thing that's instant.

---

## 1. Set the scene (30 seconds, on the site)

**Do:** Show the running IMDA site — navbar (hover a dropdown item), hero, the "What we do" cards, the CTA.

**Say:**
- "Everything on this page — the nav, the dropdowns, the sections, the copy, and
  the entire visual style — comes from Directus. Nothing here is hardcoded."
- "A content manager built this page by stacking **blocks** and wiring up the
  nav sub-sections. Let me show you what they can change without ever calling us."

---

## 2. Act 1 — Rebrand (Theming = data)

**Goal:** prove a brand change is a content edit, not a code change.

**Do:**
1. In Directus admin → **Design Systems → IMDA**.
2. Change `color_primary` (e.g. to a strong green) and `radius` (e.g. `12px` → `2px`).
3. Save → switch to the site tab → **reload**.

**Say:**
- "There's a `Design Systems` collection. One row = one complete look: colours,
  fonts, corner radius, shadows."
- "I'm changing the primary colour and the corner radius — that's it. No code,
  no deploy."
- (After reload) "Every button, heading, card and accent updated, site-wide,
  because components only ever reference **semantic tokens** that point back to
  this row."

**Worth mentioning:**
- "This is the difference from a normal theme picker — it's not a fixed set of
  presets, it's editable design *data*."
- Honesty point if asked: "We reload to re-fetch; wiring it to live-update is a
  small addition — Directus already supports realtime."

---

## 3. Act 2 — Recompose a page (Composition = blocks)

**Goal:** prove page layout is self-serve.

**Do:**
1. In Directus admin → **Pages → Home**.
2. In the **Blocks** field, drag to reorder (e.g. move the CTA above the cards),
   or add a new block, or delete one.
3. Save → site tab → **reload**.

**Say:**
- "A page isn't a fixed template — it's an ordered list of blocks. The content
  manager owns this list."
- "I'll reorder these / add a section… save… and the page layout changes."
- "Adding, removing, reordering sections — all things that today would be a
  ticket to an engineering team."

**Worth mentioning:**
- "Under the hood this is a Directus *many-to-any* relationship — the same page
  can hold a hero, a card grid, a call-to-action, in any order."
- "Each block also has safe options — e.g. the Hero has Centered / Split / Full
  variants — so there's flexibility *within* guardrails."

---

## 4. Act 3 — Switch the design language (the showstopper)

**Goal:** prove the whole *feel* can flip, not just colours.

**Do (instant version):** On the site, use the floating **Design** switcher
(bottom-right) — toggle **IMDA** ↔ **SGDS Clean**.

**Do (the "real" version):** In Directus → **Design Systems** → set
**SGDS Clean** `is_active = true` and **IMDA** `is_active = false` → reload site.

**Say:**
- "This isn't just recolouring. Watch the radius, the shadows, the type, the
  whole personality change — purple-and-rounded to government-blue-and-flat."
- "For a multi-agency platform, this is how one codebase serves many brands."

**Worth mentioning:**
- "Building a *brand-new* design language is Lane 2 work — that's us. But once we
  build it, switching to it is a dropdown for the content manager."
- Tie-back: "SGDS is the Singapore Government Design System — the point is we can
  adopt a recognised design language as a swappable option."

---

## 5. Act 4 — Extend the kit with AI (Lane 2, live)

**Goal:** show that even the engineering lane is fast — done by custom skills.

**Do:** In Claude Code, run:

```
/add-block a "stats band" with three number + label stats
```

**Say while it runs:**
- "When the kit needs a new section type, we don't open a sprint. We run a skill."
- "It's editing one source-of-truth file, generating the React component,
  registering it, and re-provisioning Directus — following our conventions."

**Expected result:**
- A new `block_stat_band` collection appears in Directus.
- New file `src/blocks/components/StatBand.tsx` + a registry line.
- Re-provision runs (`✅ block_stat_band`), and the block is now selectable when
  editing a page's Blocks.

**Then (optional):**

```
/extract-theme make a design system from https://www.tech.gov.sg
```

- "Same idea for look-and-feel: point it at a reference and it creates a new
  design system row — a new design language in minutes."

---

## 6. The reveal (close strong)

**Do:** Open the [`.claude/skills/`](../.claude/skills/) folder and the plan/
artifacts in the repo.

**Say:**
- "Everything you just saw — the site, the data model, and these skills — was
  built with AI agents working to a reviewed plan."
- "So future changes don't depend on tribal knowledge. They run through these
  skills, consistently, every time."

**Land the close:**
> "Two speeds. Content managers self-serve the front-end in Directus. And the
> deeper changes are AI-accelerated by us. That's how IMDA moves faster on every
> change — not just the words."

---

## Reset between rehearsals

- **Re-seed / repair data:** `npm run setup:directus` (idempotent).
- **Reset the active design system:** in Directus set **IMDA** `is_active = true`,
  others `false`.
- **Full wipe (start clean):**
  ```bash
  npm run reset:directus
  ```
  Removes the container + volumes, starts a fresh one, waits for it to be ready,
  then runs setup automatically. Takes ~30 s.

## If something breaks mid-demo

- **Site shows default styling / no content:** Directus isn't reachable. Check
  `docker ps` shows it on `:8055`; the app falls back to baked-in IMDA defaults
  when it can't connect.
- **Login fails in admin:** the container was started without
  `ADMIN_EMAIL`/`ADMIN_PASSWORD` — recreate it with the Pre-flight command.
- **Edits don't show:** you didn't reload the site tab (only the Design switcher
  is instant).
