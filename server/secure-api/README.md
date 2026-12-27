# Secure API Worker

The frontend must not contain the Gemini API key or GitHub Actions token. This
Cloudflare Worker stores both credentials as Worker secrets, checks Firebase
ID tokens for resume/admin actions, and rate-limits API calls.

## GitHub Actions setup

The workflow `.github/workflows/deploy-secure-api.yml` deploys this Worker and
uploads its secrets when this directory changes or when you run it manually.
Add these under **GitHub repository → Settings → Secrets and variables →
Actions → Secrets**:

| Secret | Value to enter |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with Workers Scripts edit permission |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `VITE_GEMINI_API_KEY` | Newly rotated Gemini API key; the workflow uploads it to the Worker only |
| `VITE_GITHUB_DISPATCH_TOKEN` | Fine-grained GitHub token for this repository with Actions read/write; the workflow uploads it to the Worker only |
| `VITE_FIREBASE_API_KEY` | Existing Firebase web API key; the workflow reuses this to verify sign-ins |

Never paste the actual values into source files or commit them. Enter them only
in the GitHub Secrets form. The Firebase web API key is public app configuration;
it is listed here because the Worker needs the same Firebase project key to
verify user ID tokens.

Add these under **Actions → Variables**:

| Variable | Value |
|---|---|
| `VITE_ADMIN_JOBS_GEMINI_MODELS` | Comma-separated allowed Gemini model IDs for the admin jobs feature |
| `VITE_RESUME_BUILDER_GEMINI_MODELS` | Comma-separated allowed Gemini model IDs for resume features |
| `VITE_SECURE_API_URL` | Worker origin printed after the first deployment, e.g. `https://bskcoding-secure-api.<account>.workers.dev` |

The workflow uses the two model variables both for the frontend’s fallback
lists and the Worker-side allowlists. Set `ALLOWED_ORIGINS` in `wrangler.toml`
to the exact production origin and any local development origin you use. Keep
rate-limit namespace IDs unique within your Cloudflare account.

Keep the `VITE_GEMINI_API_KEY` and `VITE_GITHUB_DISPATCH_TOKEN` values only as
GitHub Actions secrets; the deployment workflow sends them directly to the
Worker and does not put them in the frontend build. Rotate both values because
previous site builds may have exposed them. Remove the obsolete
`VITE_CASHFREE_PROXY_TOKEN` secret: Cashfree payment requests now authenticate
with Firebase ID tokens.

The GitHub token is used only for an authenticated admin's manual jobs-workflow
dispatch. The automatic daily schedule is unchanged.

## Routes

- `POST /api/gemini/portfolio`: public portfolio chat, restricted to two
  configured models; all Gemini routes are limited to 15 requests per minute
  per client IP.
- `POST /api/gemini/resume`: resume AI, rate-limited and model-restricted.
- `POST /api/gemini/jobs`: requires a valid Firebase sign-in for the configured
  admin email.
- `POST /api/jobs/dispatch`: requires the configured admin email and dispatches
  only the configured workflow/ref.

All routes enforce the configured Origin allowlist. Origin checks are an
additional browser control, not a substitute for Firebase authentication or
rate limits.
