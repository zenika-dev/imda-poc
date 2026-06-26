---
name: import-content
description: Import content from an extracted JSON file (or a URL) into a Directus page with blocks. Handles ambiguous extracted output by proposing a block mapping, letting the user pick which elements to include, and confirming before writing anything. Use when asked to "import content", "turn this into a page", "create a page from this URL", or "populate from extracted JSON".
---

# Import content into the IMDA Tender POC

Takes extracted content (from `/url-element-extractor` or an existing JSON file in
`IMDA Tender POC/docs/extracted/`) and creates a Directus `pages` row with blocks.
**Nothing is written to Directus until the user confirms.**

## 1. Get the extracted content

Two paths:

**A — User supplies a JSON file path or filename.**
Read the file directly. It must follow the url-element-extractor schema
(`source_url`, `extracted_at`, `elements[]`).

**B — User supplies a URL.**
Run `/url-element-extractor` first with a broad extraction request
("headings, paragraphs, links, images") to produce the JSON, then continue
from step 2 with that result.

---

## 2. Show the raw elements and ask what to import

Before proposing any mapping, print a numbered summary of everything in
`elements[]`. Mark images clearly with their `alt` text and `src`:

```
Extracted elements from <source_url>:

  1. [text]  "About IMDA"  (nav header label)
  2. [text]  "Programmes & Grants"  (nav header label)
  3. [image] alt: "The IMDA logo…"  src: https://…
  4. [text]  "Digital Connectivity"  (section heading)
  5. [text]  "We connect people and businesses…"  (paragraph)
  …

Which of these do you want to import? (reply with numbers, ranges like 1-5, "all", or describe what you want)
```

Wait for the user's answer before continuing. This is the most important
clarification step — the extracted content is often a mix of nav chrome, hero
copy, body sections, and footer noise, and only the user knows which parts belong
on the page.

---

## 2.5. Handle selected images (only if images were selected)

If the user selected one or more `[image]` elements, **before proposing the block
mapping**, ask which blocks/fields those images should appear in.

Print each selected image by number and alt text, then ask:

```
You selected these images:

  3. [image] alt: "The IMDA logo…"  src: https://…
  9. [image] alt: "Fibre network diagram"  src: https://…

Which block or field should each image go into? For example:
  - "image 3 → hero background"
  - "image 9 → block 2 card thumbnails"

Images NOT assigned to a block will be skipped (not uploaded).
```

Wait for the user's response. Record which image maps to which block/field.
Only upload images the user explicitly assigns — do not upload extras.

**Upload each assigned image to Directus:**

```bash
curl -s -X POST "${DIRECTUS_URL:-http://localhost:8055}/files/import" \
  -H "Authorization: Bearer $DIRECTUS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "<image src from extracted element>",
    "data": {
      "title": "<alt text or a descriptive name>"
    }
  }'
```

Parse the response — the file UUID is at `.data.id`. Store each `(element number → file UUID)` mapping for use in step 4. A non-`2xx` status or `errors` key means failure — show the error and ask the user whether to skip that image or stop.

---

## 3. Propose a block mapping

Using only the selected elements (and the uploaded file UUIDs for images), read
the available block types and their fields:

| collection        | Best for                                                              | Key fields                                                                           |
| ----------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `block_hero`      | A dominant heading + subtext + optional CTA at the top of the page   | `eyebrow`, `headline`, `subheading`, `cta_label`, `cta_url`, `variant`, `image` (UUID) |
| `block_rich_text` | Body copy, standalone headings, or long-form paragraphs               | `heading`, `body` (HTML), `align`, `image` (UUID)                                    |
| `block_card_grid` | A set of 2–6 items each with a title, short text, and optional link   | `heading`, `subheading`, `columns`, `cards` (JSON array — each card may have `image` UUID) |
| `block_cta`       | A call-to-action band with a heading, short text, and one button      | `heading`, `text`, `button_label`, `button_url`, `variant`, `image` (UUID)           |

Image fields accept a Directus file UUID (the `.data.id` from the upload step).
Only include `image` in a block's payload if the user assigned an image to that block.

Produce a proposed page plan. For each block, state:
- The collection you chose
- Which extracted elements map to which fields
- Which uploaded image UUID (if any) fills the `image` field
- **Your confidence** (`confident` / `uncertain`) and why if uncertain

Example format:

```
Proposed page: "About IMDA"  slug: about-imda

  Block 1 — block_hero  [confident]
    headline   ← element 4: "Digital Connectivity"
    subheading ← element 5: "We connect people and businesses…"
    image      ← element 3 (uploaded → UUID: a1b2c3d4-…)
    variant: centered

  Block 2 — block_card_grid  [uncertain — could also be block_rich_text]
    heading ← element 8: "Our Programmes"
    cards   ← elements 9–12 (title + description pairs, each with image UUID from element 9)
    Reason for uncertainty: items have short descriptions but no explicit links.

  Block 3 — block_cta  [confident]
    heading      ← element 14: "Get started today"
    button_label ← element 15: "Apply now"
    button_url   ← element 16: href
    (no image assigned)

Does this look right? You can:
- Accept as-is ("yes" / "looks good")
- Swap a block type ("make block 2 a rich_text instead")
- Drop a block ("remove block 3")
- Adjust field assignments ("use element 6 as the hero eyebrow")
- Reassign an image ("put image 9 in block 3 instead")
- Change the page title or slug
```

Wait for the user's response. Apply any corrections, then re-show the affected
blocks and confirm again if they changed something structural (block type swap,
added/removed block, image reassignment). For minor tweaks (copy edits, variant
change) just proceed.

---

## 4. Build the Directus payload

Construct the full `POST /items/pages` payload following the same nested shape as
`/create-page`. For image fields, use the UUID obtained in step 2.5:

```json
{
  "status": "published",
  "title": "<page title>",
  "slug": "<slug>",
  "blocks": [
    {
      "collection": "block_hero",
      "sort": 1,
      "item": {
        "headline": "…",
        "subheading": "…",
        "variant": "centered",
        "image": "a1b2c3d4-0000-0000-0000-000000000000"
      }
    },
    {
      "collection": "block_card_grid",
      "sort": 2,
      "item": {
        "heading": "…",
        "columns": 3,
        "cards": [
          { "title": "…", "text": "…", "url": "…", "image": "b2c3d4e5-…" },
          { "title": "…", "text": "…" }
        ]
      }
    }
  ]
}
```

Rules:
- Omit fields the user didn't supply content for (don't send empty strings or null UUIDs).
- Only include `image` in a block or card if the user explicitly assigned one there.
- For `block_card_grid`, `cards` must be a JSON array:
  `[{ "title": "…", "text": "…", "url": "…", "image": "…" }]` — omit `url` and/or `image` if not assigned.
- Check for slug conflicts before creating:
  `GET /items/pages?filter[slug][_eq]=<slug>&fields=id,title`
  If a conflict exists, tell the user and ask for a different slug.

---

## 5. Create in Directus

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
  -d '{"email":"admin@example.com","password":"password"}' | jq -r '.data.access_token'
```

Parse the response. A non-`2xx` status or `errors` key means failure — show the
error and stop. Do not retry silently.

---

## 6. Report

Tell the user:
- Page title, slug, id, and URL (`http://localhost:5173/<slug>`)
- How many blocks were created and their types
- Which images were uploaded and their Directus file UUIDs (so the user can find them in the Media Library)
- Any uncertain mappings that were accepted as-is (so they can edit in Directus if needed)
- If the source was a URL, where the extracted JSON was saved
