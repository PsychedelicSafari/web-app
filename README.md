# Psychedelic Safari

Curated psychedelic wellness tourism in South Africa. Small-group retreats with professional facilitation, safety screening, and integration support.

Live at: https://psychedelicsafari.guide (point DNS at the ALB after Terraform + ACM validation)

## Where this repo lives

This repo is public on purpose. Vercel only checks the commit author on private
repos, so a private repo here would block every push from anyone who is not the
Vercel account owner. Public means both of us can push and it just deploys, with
previews, at no cost.

The app code is public. The research, context and notes are not. Those live in
the private `PsychedelicSafari/geothrive` repo, which clones this one into
`apps/safari`. Work on the app here. Nothing sensitive belongs in this repo.

## Repo layout

- **`frontend/`** - Next.js app (install and run commands from here)
- **`terraform/`** - AWS: ALB, ECS Fargate (ARM64), ECR, S3 + CloudFront, IAM (GitHub OIDC)
- **`.devcontainer/`** - Optional dev environment (Bun, tooling)
- **`.github/workflows/`** - CI (lint, format, knip, typecheck, test, build) and deploy (ECR + S3 sync + ECS)

## Tech stack

- **Next.js 16** (App Router), **React 19**
- **Tailwind CSS v4** (`@theme inline` in `frontend/src/app/globals.css`, no `tailwind.config.ts`)
- **Bun** - package manager, tests
- **oxlint / oxfmt / knip / tsgo** - lint, format, dead-code, typecheck in CI

## Running locally

```bash
cd frontend
bun install
bun run dev
```

Open http://localhost:3000

### Checks (match CI)

```bash
cd frontend
bun run lint
bun run format
bun run knip
bun run typecheck
bun test
bun run build
```

## Deployment

This app deploys to **Vercel**, project `web-app` in the `psychedelic-safari` team. Push to `main` triggers a production deploy, and every PR gets a preview URL. No GitHub Actions deploy step is needed — Vercel reads from GitHub directly.

DNS for `psychedelicsafari.guide` (apex + www) is managed in [`psychadelics-ai/aws-shared-config`](https://github.com/psychadelics-ai/aws-shared-config) via Terraform's `cloudflare-zone-dns` module. Apex points at Vercel (`A 76.76.21.21`); cert is auto-provisioned by Vercel.

### Migration history

Originally deployed on AWS (ECS Fargate ARM64 + ALB + CloudFront + ECR). Migrated to Vercel 2026-04-25. Old infra torn down by `terraform destroy` on the `feat/aws-teardown` branch; the `terraform/` directory was deleted post-cutover.

## Observability

Three Vercel-native features are enabled at the project level:

- **Vercel Toolbar** (Pro tier, free) — floating dev panel visible only when you're logged into the team. Shows Speed Insights summary, Web Analytics, and a preview-vs-production diff. Doesn't appear for public visitors.
- **Web Analytics** (Pro tier, 25k events/mo included) — cookieless page-view tracking, no GDPR banner needed. Dashboard: Vercel project → Analytics tab. Watch for traffic spikes from unusual countries (off-hours) and top-referrer changes.
- **Speed Insights** (Pro tier, 25k data points/mo included) — Real User Monitoring of Core Web Vitals (LCP, FID, CLS, INP, TTFB) per page, p50/p75/p95. Dashboard: Vercel project → Speed Insights tab. Investigate when LCP > 2.5s on a real page or CLS > 0.1.

Both Web Analytics and Speed Insights are wired up via React components in `frontend/src/app/layout.tsx` (`<Analytics />` and `<SpeedInsights />` from `@vercel/analytics` and `@vercel/speed-insights`).
