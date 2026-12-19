# Lowkee

Lowkee is an AI business manager for D2C brands. It watches business numbers, identifies leaks, explains findings in plain language, drafts fixes, and executes only after owner approval.

## Architecture rules

1. **Code does the maths, AI explains.** No number shown to a user may come from a model. Deterministic services and data-source connectors calculate findings; models only interpret and explain approved outputs.
2. **Owner approval is mandatory.** Nothing is sent or changed without the approval gateway. Every proposed and executed action is written to the audit log.
3. **Tenant isolation.** Row Level Security is required on every tenant table. API and browser access must use scoped identities and membership-aware policies.
4. **Exceptions only.** Routine work is silent. Notify owners only when Lowkee detects an actionable exception.

## Requirements

- Node.js 20+
- pnpm 10+
- Python 3.11+
- Supabase CLI

## Local setup

```powershell
pnpm install
Copy-Item .env.example .env
pnpm dev
```

Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into `.env` for the web. The API reads `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; never expose the service-role key to the browser.

## Commands

- `pnpm dev` - start all web development tasks
- `pnpm dev:web` - start the marketing site only
- `pnpm build` - build the monorepo
- `pnpm lint` - run linters
- `pnpm typecheck` - run TypeScript checks

## API

```powershell
cd services/api
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
uvicorn app.main:app --reload
pytest
ruff check .
```
