---
name: url-element-extractor
description: Extract specific elements (text, links, images) from a web page given a URL and output the results as structured JSON. Use this whenever the user gives a URL and asks to pull out, scrape, extract, or list specific elements/content from that page — e.g. "get all product titles from this page", "extract the nav links", "pull the images from the article", or "grab the headings and their links". Supports requests phrased as CSS selectors (e.g. `.product-title`, `#main img`) or plain descriptions (e.g. "all blog post titles"), and supports extracting several different element types in a single combined JSON output. Always use this skill instead of just describing the page in prose — the deliverable is JSON.
---

# URL Element Extractor

Extracts user-specified elements from a single web page (given its URL) and returns them as a single structured JSON object containing text, links, and image references.

## Workflow

1. **Clarify the targets (only if genuinely ambiguous).** The user may specify elements as:
   - CSS-selector-style hints (`.card-title`, `#hero img`, `nav a`)
   - Plain descriptions ("the pricing table headers", "all images in the article body")
   - A mix of both, and possibly several target types in one request

   Don't ask a clarifying question if the request is reasonably interpretable — just proceed and note your interpretation in the `notes` field of the output (see schema below).

2. **Fetch the page.** Use `web_fetch` on the given URL. This returns the page content (converted to markdown), which preserves:
   - Headings, paragraphs, and other text content
   - Links as `[text](href)`
   - Images as `![alt](src)`

   **Limitation to keep in mind:** `web_fetch` does not return raw HTML, so exact CSS class/id matching isn't always literally possible — there's no DOM to query. When the user supplies a selector, use it as a strong hint about *where* on the page to look (e.g. `.product-title` → look for the prominent title-like text near each product listing; `nav a` → look for links in what is clearly the navigation/menu area) rather than expecting a literal selector match. Note this interpretation approach in the `notes` field so the user knows how the targeting was done.

3. **Extract each requested element type** from the fetched content:
   - **Text**: pull the matching text content, trimmed and cleaned of stray markdown syntax
   - **Links**: pull link text and href for matches (`[text](href)` patterns)
   - **Images**: pull `src` (URL) and `alt` text for matches — per user preference, only URL + alt text are needed, not the actual image bytes. Do not download image files.

4. **Assemble one combined JSON object** following the schema below — even if the user only asked for one element type, still use this schema (with the other arrays empty) for consistency.

5. **Output.** Always write the JSON to a file in `IMDA Tender POC/docs/extracted/` (relative to the project root). Name the file using the hostname and a compact datetime stamp derived from `extracted_at`, formatted as `YYYYMMDD-HHmm` — e.g. `imda.gov.sg_20260626-1427.json`. This preserves multiple extractions per site. After writing, also show the JSON in the chat response in a code block for immediate reference.

## Output JSON Schema

```json
{
  "source_url": "https://example.com/page",
  "extracted_at": "2026-06-26T00:00:00Z",
  "elements": [
    {
      "request": "the original selector or description the user gave, verbatim",
      "type": "text",
      "matches": [
        { "value": "extracted text content" }
      ]
    },
    {
      "request": "nav a",
      "type": "link",
      "matches": [
        { "text": "Home", "href": "https://example.com/" },
        { "text": "About", "href": "https://example.com/about" }
      ]
    },
    {
      "request": "images in the hero section",
      "type": "image",
      "matches": [
        { "alt": "Hero banner showing product lineup", "src": "https://example.com/img/hero.jpg" }
      ]
    }
  ],
  "notes": "Any caveats — e.g. selector treated as a heuristic since no raw DOM was available, or elements that couldn't be confidently located."
}
```

Notes on fields:
- `type` is one of `"text"`, `"link"`, or `"image"`.
- If a requested element type yields no matches, still include the entry with an empty `matches` array, rather than silently dropping it — the user should be able to see what wasn't found.
- If the user's request spans multiple elements (e.g. "get the titles, links, and images for each product card"), prefer one `elements` entry per *type* requested, each with all matches of that type — don't fragment into one entry per individual instance unless the user wants grouped/structured output (e.g. "one JSON object per product" — in that case, adapt the schema to a `"items"` array of grouped objects instead, and explain the adapted shape in `notes`).

## Multi-page note

This skill is designed for a single page per run. If the user wants the same extraction across multiple URLs, repeat the fetch+extract step per URL and either return an array of these JSON objects (one per URL) or merge as appropriate — confirm which they'd prefer if it's a non-trivial number of pages.