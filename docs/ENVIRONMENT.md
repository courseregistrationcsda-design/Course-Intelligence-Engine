# Environment Variables

Copy `.env.example` to `.env.local` for local development, and configure the same variables in your **Vercel Project Settings** for production/preview deployments.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anonymous/public key (subject to RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server Only** | Admin key for trusted server operations. Never prefix with `NEXT_PUBLIC_`. |
| `AI_PROVIDER` | **Server Only** | Adapter selector: `mock`, `openai`, `anthropic`, or `google` |
| `AI_MODEL` | **Server Only** | Target model identifier for the configured provider |
| `AI_API_KEY` | **Server Only** | Provider API key. Never expose to browser code. |
| `STUDIO_TARGET_SCHEMA_VERSION` | Server Only | Target schema version for CSDA 3-Scroll Ad Studio handoff |

## Security Rules
- Never commit `.env` or `.env.local` to Git.
- Verify live environment readiness via `GET /api/health` (returns boolean flags only, never secret values).
