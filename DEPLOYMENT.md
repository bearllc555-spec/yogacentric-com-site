# YogaCentric — deployment

**GitHub:** https://github.com/bearllc555-spec/yogacentric-com-site

## Cloudflare Pages

| Environment | Git branch | Preview URL |
|-------------|------------|-------------|
| **Dev (sandbox)** | `dev` | https://dev.yogacentric-com-site.pages.dev |
| **Production** | `main` | https://yogacentric-com-site.pages.dev |

- **Pages project:** `yogacentric-com-site`
- **Account ID:** `e0f6f68f26f8a26a75eaa793385019ef`
- **Dashboard:** https://dash.cloudflare.com/e0f6f68f26f8a26a75eaa793385019ef/pages/view/yogacentric-com-site

Workflow: `.github/workflows/deploy.yml` — builds static export to `./out`, deploys with `wrangler pages deploy`.

### Branch workflow

1. Do day-to-day work on **`dev`** — pushes auto-deploy to the dev preview URL.
2. Merge or cherry-pick to **`main`** when ready for production preview / custom domain.

### GitHub Actions secrets

Add once under **Settings → Secrets and variables → Actions**:

| Secret | Example / source |
|--------|------------------|
| `CLOUDFLARE_API_TOKEN` | API token with Cloudflare Pages edit permission |
| `CLOUDFLARE_ACCOUNT_ID` | `e0f6f68f26f8a26a75eaa793385019ef` |

GitHub Actions secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) are configured on this repo.

### Manual deploy (local)

```powershell
cd c:\Users\thede\OneDrive\Documents\001-cloudflare\yogadesign
npm run build
$env:CLOUDFLARE_ACCOUNT_ID = "e0f6f68f26f8a26a75eaa793385019ef"
# Set CLOUDFLARE_API_TOKEN from your token store
npx wrangler pages deploy ./out --project-name=yogacentric-com-site --branch=dev
```

## Local development

```bash
npm run dev
```

Open http://localhost:3000
