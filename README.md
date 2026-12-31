
# Lowkee
https://unrivaled-phoenix-9f0ef0.netlify.app/ 
temporariy hosed in netify 
Vercel and Render hosting is in progress
will appreciate some UI changes

Lowkee is an AI business manager for D2C brands. It watches business numbers, identifies leaks, explains findings in plain language, drafts fixes, and executes only after owner approval.

## Repository map

```text
lowkee/
├── apps/
│   ├── web/                 Next.js 15 App Router marketing frontend
│   └── app/                 Reserved product application
├── services/
│   └── api/                 FastAPI service
├── packages/
│   ├── shared/              Brand tokens and shared TypeScript types
│   └── config/              Shared TypeScript configuration
├── supabase/
│   ├── migrations/          Versioned database migrations
│   ├── config.toml          Local/hosted Supabase configuration
│   └── README.md            Local Supabase workflow
├── docs/
│   ├── product/             PRD and vision documents
│   ├── architecture/        Architecture documentation
│   └── decisions/          Architecture decision records
├── infra/                   Infrastructure files
└── .github/workflows/        CI configuration
```

### Application folders

- `apps/web/src/app`: App Router pages, layouts, sitemap, robots, and favicon.
- `apps/web/src/components`: reusable UI components, including the waitlist form.
- `apps/web/src/lib`: browser-facing Supabase client.
- `apps/web/src/utils/supabase`: server-side Supabase utilities.
- `apps/web/public`: static logos and public assets.
- `apps/app`: placeholder for the authenticated product application.
- `services/api/app`: FastAPI application modules.
- `services/api/tests`: API tests.
- `packages/shared/src`: shared brand tokens and types.
- `packages/config`: shared TypeScript configuration.
- `supabase/migrations`: waitlist, tenancy, and test migrations.

## Architecture rules

1. **Code does the maths, AI explains.** No number shown to a user may come from the model.
2. **Nothing changes without approval.** Use an approval gateway and write every action to an audit log.
3. **Tenant isolation.** Every tenant table uses Row Level Security and membership-aware policies.
4. **Exceptions only.** Routine work remains silent.

## Prerequisites

- Node.js 20 or later
- pnpm 10
- Python 3.11 or later
- Docker Desktop for local Supabase
- Supabase CLI

## Install

```powershell
cd lowkee
pnpm install
```

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

The browser accepts only public Supabase values. Never put the service-role key in `NEXT_PUBLIC_*` variables or browser code.

## Run the web frontend

```powershell
pnpm dev:web
```

Open `http://localhost:3000`.

Run the full monorepo development command:

```powershell
pnpm dev
```

## Build and static export

The web app uses Next.js static export:

```powershell
pnpm --filter @lowkee/web build
```

The static frontend is generated in `apps/web/out`. It can be uploaded to Netlify or another static host.

The following remain backend-dependent:

- Authenticated/server Supabase operations
- Waitlist persistence when public Supabase configuration is absent
- Server-side API operations

## Run the API

```powershell
cd services/api
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
uvicorn app.main:app --reload
pytest
ruff check .
```

The API health endpoint is available at `http://localhost:8000/health`.

## Local Supabase

Docker must be running:

```powershell
npx supabase start
npx supabase status
npx supabase db reset
```

Stop local services:

```powershell
npx supabase stop
```

### Hosted Supabase

The repository can be linked to a hosted project:

```powershell
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push --dry-run --remote
npx supabase db push --yes --remote
```

Before applying database changes to a hosted project, review the preview and obtain approval.

## Environment variables

Browser-safe values:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

API-only values:

```text
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWKS_URL=
CORS_ORIGINS=http://localhost:3000
```

Never commit `.env`, `.env.local`, database passwords, or service-role keys.

## Validation

```powershell
pnpm typecheck
pnpm build
```

For the API:

```powershell
cd services/api
pytest
ruff check .
```

## CI

GitHub Actions runs web type checks, builds, API tests, and Ruff checks from `.github/workflows/ci.yml`.

## Deployment notes

- Static frontend: deploy `apps/web/out` only after running the web build.
- Full Next.js server features: deploy through a Node-capable host and configure public environment variables.
- Supabase: use the hosted project for production; keep service-role credentials on the server only.

## Health check

`GET /health` reports the status of the API and Supabase. It needs no login and returns no keys, internal URLs or error messages.

Example when Supabase is reachable:

```json
{
  "status": "ok",
  "service": "lowkee-api",
  "dependencies": { "supabase": "ok" }
}
```

If Supabase is unreachable or not configured, `status` is `degraded` and `dependencies.supabase` is `unavailable`.

### Liveness and readiness

- **Liveness** (is the API running?): `/health` returns `200`.
- **Readiness** (can it use what it depends on?): check that `dependencies.supabase` is `ok`. The HTTP status stays `200` even when it is not.

The Supabase check needs `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env`.