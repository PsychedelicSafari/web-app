# Psychedelic Safari

Curated psychedelic wellness tourism in South Africa. Small-group retreats with professional facilitation, safety screening, and integration support.

Live at: https://psychedelicsafari.guide (point DNS at the ALB after Terraform + ACM validation)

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

## Deployment (summary)

1. Create the Terraform state S3 bucket (see `terraform/main.tf` comments), then `terraform init` / `apply` with `production.tfvars`.
2. Add GitHub secret **`AWS_ROLE_ARN`** from Terraform output `github_actions_deploy_role_arn`.
3. Complete ACM DNS validation and point **psychedelicsafari.guide** at the ALB (see Terraform outputs).
4. Set **`ASSET_PREFIX`** in `.github/workflows/deploy.yml` to the `asset_prefix` output (CloudFront URL), then push or run **Deploy** workflow again so static assets load from the CDN.
