# IMDA Directus PoCs

This workspace contains two proofs-of-concept that explore [Directus](https://directus.io)
as a headless backend, both sharing a single self-hosted Directus instance.

| Project | Description |
| ------- | ----------- |
| [CMS Webpage PoC](./CMS%20Webpage%20PoC/README.md) | A React + TypeScript + Vite + Tailwind storefront ("Luminate") whose content is managed in Directus. |
| [Directus POC](./Directus%20POC/README.md) | A minimal React + Vite app demonstrating Directus realtime (WebSocket) messaging. |

Start with the shared Directus setup below, then follow the README in each project folder.

---

## Start the Directus server (Docker)

Both apps connect to a Directus instance at **`http://localhost:8055`**. Because the apps run
on the Vite dev origin (`http://localhost:5173`), **CORS must be enabled**; the realtime PoC
also needs **WebSockets** enabled.

> Already running? Check with `docker ps` for a container publishing
> `0.0.0.0:8055->8055/tcp`.

```bash
docker run -d --name directus \
  -p 8055:8055 \
  -e WEBSOCKETS_ENABLED="true" \
  -e CORS_ENABLED="true" \
  -e CORS_ORIGIN="true" \
  directus/directus
```

Key environment variables:

| Variable             | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `CORS_ENABLED=true`  | Allows the browser app to call the API from another origin.             |
| `CORS_ORIGIN`        | The Vite dev origin (`http://localhost:5173`). Use `true` to allow all. |
| `WEBSOCKETS_ENABLED` | Enables realtime.                               |

### Environment variable reference

- CORS — <https://directus.com/docs/configuration/security-limits#cors>
- Realtime — <https://directus.com/docs/configuration/realtime>

Once it boots, the Admin App is available at <http://localhost:8055/admin>.
