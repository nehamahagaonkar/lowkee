# ADR 0001: Monorepo

Lowkee uses pnpm workspaces and Turborepo so the web, product app, shared packages, and API can evolve together.

- Web: Next.js App Router
- API: FastAPI
- Shared UI and brand contracts: workspace packages
- Data: Supabase
