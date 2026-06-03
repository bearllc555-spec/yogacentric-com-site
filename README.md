# YogaCentric Studio (yogadesign)

Standalone site for [YogaCentric](https://yogacentricstudio.com) — extracted from the 998 web designs template library and deployed to **Cloudflare Pages**.

## Stack

- Next.js 16 (App Router, static export)
- React 19, Tailwind CSS 4
- Cloudflare Pages + GitHub Actions

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & preview

```bash
npm run build
npm run preview
```

Static output is written to `out/`.

## Deploy

### GitHub Actions (recommended)

1. Push this repo to GitHub.
2. Add repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
3. Optional repository variable: `NEXT_PUBLIC_SITE_URL` (e.g. `https://yogacentricstudio.com`).
4. Push to `main` or `dev` — workflow deploys to Pages project **yogacentric-com-site**.

**GitHub:** https://github.com/bearllc555-spec/yogacentric-com-site

### Manual

```bash
npx wrangler login
npm run deploy
```

## Project layout

| Path | Purpose |
|------|---------|
| `src/app/` | Routes at site root (`/`, `/services`, `/trainers`, …) |
| `src/templates/yogacentric/` | Blocks, content, theme |
| `public/mockups/yogacentric-studio/` | Images and hero video |

## Version label

`SITE_VERSION` in `src/lib/version.ts` — shown in the header during preview builds.
