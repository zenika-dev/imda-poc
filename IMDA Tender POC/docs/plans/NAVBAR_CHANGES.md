# Navbar Changes

Tracking all changes needed to match the IMDA website navbar. Each nav item is its own section so we can implement and check off one at a time.

---

## Status

- [x] 1. About IMDA
- [x] 2. Programmes & Grants
- [x] 3. Regulations & Licences
- [x] 4. Proposal Submission
- [x] 5. Activities
- [x] 6. Resources
- [x] 7. Layout / sizing

---

## 1. About IMDA

- Has dropdown: **Yes**
- Parent description: "Learn how we as the Infocomm Media Development Authority (IMDA) drive Singapore's digital transformation by building a vibrant digital economy and an inclusive digital society."
- Children (4 items, image display size **130px × 85px**):
  1. **Who We Are** — "Our Identity, Leadership and Accolades" → `/who-we-are` — image: `/images/nav-who-we-are.webp`
  2. **Research & Statistics** — "Singapore's Digital Economy and Society, in numbers" → `/research-statistics` — image: `/images/nav-research-statistics.webp`
  3. **Business Innovation** — "Discover innovation opportunities and the different programmes we offer" → `/business-innovation` — image: `/images/nav-business-innovation.webp`
  4. **Emerging Technologies & Research** — "Enabling businesses and academia with new technologies" → `/emerging-technologies` — image: `/images/nav-emerging-technologies.webp`

### Implementation steps
1. Upload 4 images (`nav-who-we-are.webp`, `nav-research-statistics.webp`, `nav-business-innovation.webp`, `nav-emerging-technologies.webp`) to Directus via `POST /files` (multipart) — collect the returned UUIDs
2. Find or create the "About IMDA" top-level item with its description
3. Create 4 child items under it, each referencing the matching file UUID as `image`
4. Update `setup-directus.mjs` seed to do the same on fresh installs (upload → UUID → child item)

---

## 2. Programmes & Grants

- Has dropdown: **No**
- Plain link item

### Implementation steps
1. Create or update the "Programmes & Grants" top-level nav item with the correct label and URL

---

## 3. Regulations & Licences

- Has dropdown: **Yes**
- Parent description: "As a regulator, we seek a vibrant business environment where businesses thrive and consumer interests are protected."
- Children (2 items, image display size **130px × 85px**):
  1. **Regulations** — "IMDA has put in place a number of guidelines, acts, and codes of practices to bring clarity to the industry as well as provide more informed choices for consumers." → `/regulations` — image: `/images/nav-regulations.webp`
  2. **Licences** — "IMDA administers various licences, creating a level playing field for the various industry players and licensees." → `/licences` — image: `/images/nav-licences.webp`

### Implementation steps
1. Upload 2 images (`nav-regulations.webp`, `nav-licences.webp`) to Directus via `POST /files` — collect UUIDs
2. Find or create the "Regulations & Licences" top-level item with its description
3. Create 2 child items referencing the matching file UUIDs as `image`
4. Update `setup-directus.mjs` seed accordingly

---

## 4. Proposal Submission

- Has dropdown: **No**
- Plain link item

### Implementation steps
1. Create or update the "Proposal Submission" top-level nav item with the correct label and URL

---

## 5. Activities

- Has dropdown: **No**
- Plain link item

### Implementation steps
1. Create or update the "Activities" top-level nav item with the correct label and URL

---

## 6. Resources

- Has dropdown: **Yes**
- Parent description: "Read shareworthy content and our latest news"
- Children (3 items, image display size **130px × 85px**):
  1. **Blog** — "Success stories and exclusive thought leadership content by IMDA" → `/blog` — image: `/images/nav-blog.webp`
  2. **Press Releases, Factsheets & Speeches** — "Stay up-to-date with our latest press announcements and speeches" → `/press-releases` — image: `/images/nav-press-releases.webp`
  3. **Innovative Tech Companies Directory** — "Read about the companies that have been enrolled under IMDA" → `/innovative-tech-companies` — image: `/images/nav-innovative-tech.webp`

### Implementation steps
1. Upload 3 images (`nav-blog.webp`, `nav-press-releases.webp`, `nav-innovative-tech.webp`) to Directus via `POST /files` — collect UUIDs
2. Find or create the "Resources" top-level item with its description
3. Create 3 child items referencing the matching file UUIDs as `image`
4. Update `setup-directus.mjs` seed accordingly

---

## 7. Layout / sizing

- Current height: `h-16` — IMDA bar appears taller; adjust to match
- Logo size, item spacing, and font size may need minor tweaks once items are in place

### Mega-menu spacing (from inspector)
- **Dropdown panel** (`div.site-nav__lvl2__nav`): padding `40px 0px 40px 48px` → `py-10` on flex container (Container provides horizontal padding)
- **Intro column**: ~297px wide → `w-72` (288px)
- **Card link** (`a`): padding `16px 20px` → `py-4 px-5`
- **List item wrapper** (`li`): padding `0px 16px` → `px-4` on each grid item
- Applied in `Navbar.tsx`: `py-8` → `py-10`, `w-64` → `w-72`, `p-3` → `py-4 px-5`, added `li` wrappers with `px-4`

### Implementation steps
1. Adjust navbar height, logo size, item spacing, and font size to match IMDA site
