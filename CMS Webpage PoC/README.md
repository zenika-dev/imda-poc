# CMS Webpage PoC — Luminate Storefront

A proof-of-concept marketing/storefront site for a fictional furniture brand ("Luminate"),
built with **React 19 + TypeScript + Vite + Tailwind CSS v4**. All page content (hero copy,
collections, products, testimonials, team, etc.) is managed in a self-hosted **Directus**
headless CMS and fetched at runtime through the `@directus/sdk`.

- **Pages:** Home, Products, About (`src/pages/`)
- **Data hooks:** one per collection (`src/hooks/`)
- **Directus client:** `src/lib/directus.ts`
- **One-shot CMS provisioning script:** `scripts/setup-directus.mjs`

---

## Prerequisites

- **Node.js** 20+ and npm
- **Docker** (to run the Directus server)

---

## 1. Start the Directus server (Docker)

See the [root README](../README.md#start-the-directus-server-docker) for the shared Directus
server setup (Docker command, CORS env vars, and reference links).

---

## 2. Create a static access token

The provisioning script authenticates with a **static access token**:

1. Open <http://localhost:8055/admin> and log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
2. Click your **user avatar** (bottom-left) → open your admin user's profile.
3. Scroll to **Token**, generate a **Static Access Token**, and **save** the user.
4. Copy the token — you'll use it as `DIRECTUS_TOKEN` below.

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Provision the CMS (collections, relations, permissions, seed data)

Run the setup script with your token. It creates all collections
(`settings`, `home_page`, `about_page`, `categories`, `products`, `features`,
`testimonials`, `team_members`), their relations and file fields, grants **public read
permissions**, and seeds sample "Luminate" content.

```bash
DIRECTUS_TOKEN="your-static-token" npm run setup:directus
```

Supported environment variables:

| Variable                               | Default                          | Description                        |
| -------------------------------------- | -------------------------------- | ---------------------------------- |
| `DIRECTUS_TOKEN`                       | —                                | Static access token (recommended). |
| `DIRECTUS_URL`                         | `http://localhost:8055`          | Directus base URL.                 |

> Re-running is safe — existing collections are skipped. Images are not seeded; add them
> manually in the Admin App if desired.

---

## 5. Run the app

```bash
npm run dev
```

### Available scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server (HMR).     |
| `npm run build`   | Type-check and build for production. |
| `npm run preview` | Preview the production build.        |
| `npm run lint`    | Run ESLint.                          |

---

## Configuration

The Directus base URL is defined in [`src/lib/directus.ts`](src/lib/directus.ts):

```ts
export const DIRECTUS_URL = 'http://localhost:8055'
```

If your Directus instance runs elsewhere, update this value (and the `CORS_ORIGIN` /
`DIRECTUS_URL` used above) accordingly.

---

## Project structure

```
src/
  components/   Layout (Navbar, Footer) and reusable UI components
  hooks/        One data-fetching hook per Directus collection
  lib/          Directus client, asset URL helper, TypeScript types
  pages/        Home, Products, About
  sections/     Home-page sections (Hero, Collections, Features, …)
scripts/
  setup-directus.mjs   One-shot CMS provisioning + seed script
```
