# Directus POC — Realtime Messages Demo

A minimal **React 19 + Vite** app that demonstrates **Directus realtime (WebSocket)**
features using `@directus/sdk`. After logging in with Directus credentials, the app opens a
WebSocket connection, loads the latest messages from a `messages` collection, and streams new
messages live as they are created.

Core logic lives in [`src/App.jsx`](src/App.jsx):

```js
const client = createDirectus(url)
  .with(authentication())
  .with(realtime());
```

---

## Prerequisites

- **Node.js** 20+ and npm
- **Docker** (to run the Directus server)
- A **`messages`** collection in Directus with at least a `text` field
  (a system `user_created` relation is used to show the author's first name)

---

## 1. Start the Directus server (Docker)

See the [root README](../README.md#start-the-directus-server-docker) for the shared Directus
server setup. Make sure **`WEBSOCKETS_ENABLED=true`** — it is required for this realtime demo.

---

## 2. Create the `messages` collection and a new user with RBAC 

Follow this [tutorial](https://directus.com/docs/tutorials/projects/build-a-multi-user-chat-with-react-and-directus-realtime) for the collection and permission setup. 

1. **Settings → Data Model → Create Collection** → name it `messages`.
2. Add a **`text`** field (type: String/Text).
3. Grant **read** and **create** permissions on `messages` to the user/role you'll log in with
   (the demo logs in as a regular Directus user).

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Run the app

```bash
npm run dev
```
---

## How to use it

1. **Log in** — enter a valid Directus user's email and password in the login form and submit.
   The app calls `client.login(...)` and then opens the WebSocket with `client.connect()`.
2. **Connection status** — the badge at the top shows `connected` / `disconnected` / `error`.
3. **History** — on successful auth, the latest 10 messages load (newest pulled via a
   `read` request, sorted by `-date_created`).
4. **Live updates** — the app subscribes to `create` events on `messages`; any new message
   (from this app or elsewhere) appears in the list in real time.
5. **Send a message** — type into the message box and submit; it is created via the WebSocket
   and echoed back through the live subscription.

> The Directus URL is hard-coded in [`src/App.jsx`](src/App.jsx) as
> `const url = 'http://localhost:8055'`. Update it there if your instance runs elsewhere.
