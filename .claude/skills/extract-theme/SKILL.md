---
name: extract-theme
description: Create a new design system (design language) for the IMDA Tender POC by extracting design tokens — colors, fonts, radius, shadow — from a reference (a website URL, brand guideline, screenshot, or Figma file) and writing a new `design_systems` row in Directus. Use when asked to "add a theme", "create a design system", "extract a theme", "rebrand from <reference>", or "make it look like <X>".
---

# Extract a design system for the IMDA Tender POC

Turns a visual reference into a new `design_systems` row so the site can adopt a
new design language at runtime (no code). The token model is defined in
`IMDA Tender POC/src/lib/theme.ts` and `src/index.css`.

## 1. Get the reference + tokens

Source of the reference:
- **URL** → fetch it (WebFetch) and read its palette/type, or inspect its CSS.
- **Figma** → use the Figma MCP (`get_variable_defs` / `get_design_context`) to
  pull real design tokens.
- **Screenshot / brand doc** → read the image and infer the palette.

Derive values for every field below. Pick accessible color roles (ensure text on
primary meets contrast). Keep one cohesive look.

| Field                    | Meaning                              | Example              |
| ------------------------ | ------------------------------------ | -------------------- |
| `name`                   | Label shown in the switcher          | `GovTech Blue`       |
| `color_background`       | Page background                      | `#ffffff`            |
| `color_surface`          | Subtle section background            | `#f0f4f8`            |
| `color_surface_alt`      | Stronger surface / footer            | `#e1e8f0`            |
| `color_primary`          | Brand / primary actions              | `#1357c9`            |
| `color_primary_contrast` | Text/icon on primary                 | `#ffffff`            |
| `color_secondary`        | Secondary accent                     | `#00a3a3`            |
| `color_accent`           | Highlight (eyebrows etc.)            | `#f79009`            |
| `color_text`             | Body text                            | `#1a1a1a`            |
| `color_text_muted`       | Secondary text                       | `#5b6b7b`            |
| `color_border`           | Borders/dividers                     | `#d0d9e3`            |
| `font_heading`           | CSS font-family stack                | `'Inter', sans-serif`|
| `font_body`              | CSS font-family stack                | `'Inter', sans-serif`|
| `font_url`               | Google Fonts stylesheet URL (or "")  | `https://fonts...`   |
| `radius`                 | Base corner radius                   | `4px`                |
| `shadow`                 | CSS box-shadow for cards             | `0 1px 2px rgba(...)`|
| `border_width`           | Border width                         | `1px`                |

A bigger `radius` + softer `shadow` reads "friendly/modern"; small `radius` +
flat `shadow` reads "official/government". Vary these — not just colors — so the
new design language is clearly distinct.

## 2. Create the row in Directus

Use the Directus REST API with a token (same as provisioning). Set `is_active`
to `false` unless the user wants it live immediately (only one row should be
active). Example:

```bash
curl -s -X POST "${DIRECTUS_URL:-http://localhost:8055}/items/design_systems" \
  -H "Authorization: Bearer $DIRECTUS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "name": "...", "is_active": false, "color_primary": "#...", ... }'
```

## 3. Verify

- Run the app (`npm run dev` in `IMDA Tender POC/`), open the on-screen Design
  switcher (bottom-right), and select the new design system — the whole site
  should adopt it.
- To make it the default, set its `is_active` true and the others false.

Report the new design system's `name` and `id`, and a one-line summary of the
look (palette + shape).
