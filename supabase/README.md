# Supabase

The local stack uses the repository migrations and configuration.

```powershell
npx supabase start
npx supabase db reset
```

To link a hosted project:

```powershell
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code or commit real environment values.
