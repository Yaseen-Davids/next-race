# next-race

Plan, track and record races between cars.

- `ui/` – React + Vite + Tailwind frontend
- `api/` – Express + Knex API backed by Postgres
- `vercel.json` – Vercel config that deploys both

## Local development

1. Install dependencies in each package:

   ```bash
   npm install
   cd api && npm install
   cd ../ui && npm install
   ```

2. Create a `.env` in the repo root (see [Environment variables](#environment-variables)).

3. Run the database migrations:

   ```bash
   cd api && npx knex migrate:latest --knexfile knexfile.ts
   ```

4. Start both apps from the repo root:

   ```bash
   npm run dev
   ```

   - UI: http://localhost:5173
   - API: http://localhost:5000 (the Vite dev server proxies `/api` to it)

## Environment variables

All env vars live in a single `.env` at the repo root. It is gitignored.

| Variable | Used for |
| --- | --- |
| `DB_CONN` | Postgres connection string used by the API at runtime |
| `JWT_SECRET` | Signing login tokens |
| `PGHOST`, `PGUSER`, `PGDATABASE`, `PGPASSWORD`, `PGPORT` | Postgres connection used by Knex migrations (`api/knexfile.ts`) |

`SESSION_SECRET`, `CRYPTO_API` and `FRONTEND_URL` are also in `.env` but nothing reads them right now.

On Vercel, set `DB_CONN` and `JWT_SECRET` under **Project → Settings → Environment Variables**.

## Deploying (Vercel)

The app is deployed to Vercel from this repo using `vercel.json`:

- `api/src/app.ts` is deployed as a serverless function and handles every `/api/*` request.
- `ui/dist` is served as static files. All other routes fall back to `ui/dist/index.html` so client-side routing works.

**Vercel does not build the UI.** It serves the `ui/dist` folder that is committed to git, so you must build it locally before you push.

### Steps

1. Run any new migrations against the production database (point the `PG*` vars at production first):

   ```bash
   cd api && npx knex migrate:latest --knexfile knexfile.ts
   ```

2. Build the UI:

   ```bash
   cd ui && npm run build
   ```

3. Commit the code changes **and** the updated `ui/dist`, then push:

   ```bash
   git add .
   git commit -m "Your message"
   git push origin main
   ```

4. Vercel deploys the push automatically. Check the deployment in the Vercel dashboard.

To deploy without pushing, use the Vercel CLI from the repo root: `npx vercel --prod`. You still need to build `ui/dist` first.

### Gotchas

- If your UI changes don't show up after a deploy, you probably forgot to rebuild and commit `ui/dist`.
- `npm run build` runs `tsc` first, so a TypeScript error in the UI stops the build.
- Migrations don't run on deploy. Run them yourself before pushing code that depends on them.
