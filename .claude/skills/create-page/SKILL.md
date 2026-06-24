---
name: create-page
description: Create a new page in Directus for the IMDA Tender POC — sets the slug, title, status, and optional blocks in a single API call. Use when asked to "create a page", "add a page", "new page called X", or "make a /slug page".
---

# Create a page in the IMDA Tender POC

Creates a `pages` row (with optional pre-populated blocks) via the Directus REST
API. The page is immediately available at its slug (e.g. `/about` → `http://localhost:5173/about`).

## 1. Gather inputs

Ask the user (or infer from the request):

| Input     | Required | Notes                                                                      |
| --------- | -------- | -------------------------------------------------------------------------- |
| `title`   | yes      | Human-readable, e.g. `About Us`                                            |
| `slug`    | yes      | URL path without leading slash, e.g. `about-us`. `home` maps to `/`.      |
| `status`  | no       | `published` (default) or `draft` (hides from frontend)                     |
| `blocks`  | no       | List of block types + content to pre-populate (see step 2)                |

Derive the slug from the title if the user didn't supply one (lowercase, hyphens).
Warn if the slug conflicts with an existing page (check via `GET /items/pages?filter[slug][_eq]=<slug>`).

## 2. Build the payload

A page with no blocks:
```json
{
  "status": "published",
  "title": "About Us",
  "slug": "about-us"
}
```

A page with blocks (nesting creates block rows and junction rows in one call):
```json
{
  "status": "published",
  "title": "About Us",
  "slug": "about-us",
  "blocks": [
    {
      "collection": "block_hero",
      "sort": 1,
      "item": {
        "eyebrow": "About Us",
        "headline": "Who we are",
        "subheading": "...",
        "variant": "centered"
      }
    },
    {
      "collection": "block_rich_text",
      "sort": 2,
      "item": {
        "heading": "Our story",
        "body": "<p>...</p>",
        "align": "left"
      }
    }
  ]
}
```

Available block types and their fields (from `src/lib/types.ts` and `src/blocks/blocks.config.js`):

| collection         | Key fields                                                              |
| ------------------ | ----------------------------------------------------------------------- |
| `block_hero`       | `eyebrow`, `headline`, `subheading`, `cta_label`, `cta_url`, `variant` (`centered`/`split`/`full`) |
| `block_rich_text`  | `heading`, `body` (HTML), `align` (`left`/`center`)                    |
| `block_card_grid`  | `heading`, `subheading`, `columns`, `cards` (JSON array of `{title, text, icon, url}`) |
| `block_cta`        | `heading`, `text`, `button_label`, `button_url`, `variant` (`banner`/`boxed`) |

If the user describes blocks loosely ("a hero then some cards"), fill in sensible
copy that matches the page's topic. Keep copy concise and on-brand (government,
authoritative, Singapore-centric).

## 3. Check for slug conflicts before creating

```bash
curl -s "${DIRECTUS_URL:-http://localhost:8055}/items/pages?filter[slug][_eq]=<slug>&fields=id,title" \
  -H "Authorization: Bearer $DIRECTUS_TOKEN"
```

If `data` is non-empty, tell the user a page with that slug already exists and ask
whether to pick a different slug or abort.

## 4. Create the page

```bash
curl -s -X POST "${DIRECTUS_URL:-http://localhost:8055}/items/pages" \
  -H "Authorization: Bearer $DIRECTUS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '<payload>'
```

If `DIRECTUS_TOKEN` is not set, obtain one first:
```bash
curl -s -X POST "${DIRECTUS_URL:-http://localhost:8055}/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}' \
  | jq -r '.data.access_token'
```

Parse the response to confirm the new page `id` was returned. A non-`2xx` status
or a response containing `errors` means the create failed — show the error to the
user and stop.

## 5. Verify

Open the page in the browser:
- `slug = home` → `http://localhost:5173/`
- any other slug → `http://localhost:5173/<slug>`

If `npm run dev` is not already running, tell the user to start it first
(`cd "IMDA Tender POC" && npm run dev`).

## 6. Report

Tell the user:
- The page `title`, `slug`, and `id`
- Its URL (`http://localhost:5173/<slug>`, or `/` for `home`)
- How many blocks were created and their types
- Whether status is `published` (live) or `draft` (hidden)
