# Psychedelic Safari Dev Container

This directory contains the development container configuration for [psychedelicsafari.guide](https://psychedelicsafari.guide): the Next.js web app for Psychedelic Safari.

## Overview

The dev container setup includes:

- **Bun runtime** - JavaScript/TypeScript runtime for this repo
- **Next.js** - Application server (`frontend/`)
- **oxlint** - Linting and formatting
- **Playwright** - End-to-end testing
- **GitHub CLI**, **AWS CLI**, **Sentry CLI** - Tooling used in workflows and agents

## Prerequisites

- Docker Desktop or Docker Engine
- VS Code or Cursor with the Dev Containers extension
- Git

## Getting Started

1. **Open in VS Code or Cursor**
   - Open this repository root (the Psychedelic Safari app folder)
   - When prompted, choose **Reopen in Container**, or use the Command Palette: `Dev Containers: Reopen in Container`

2. **Wait for initial setup**
   - The image builds on first open (can take several minutes)
   - Dependencies install via `updateContentCommand` (`bun install` in `frontend/`)

3. **Verify installation**
   - `bun --version`
   - `cd frontend && bunx oxlint --version`
   - `bunx tsc --version` (from `frontend/`)

## Services

- **devcontainer** - Main dev environment; Next.js dev server uses port **3000**

## Environment variables

Optional: copy `.devcontainer/.env.example` to `.devcontainer/.env` for CLI tooling (never commit secrets).

## Next steps

Start the dev server:

```zsh
cd frontend && bun dev
```

The site is served at `http://localhost:3000`.

## Troubleshooting

### oxlint not found

```zsh
cd frontend && bun install
```

### Port conflicts

If port 3000 is in use, change the host mapping in `compose.yml` or stop the other process.

## File structure

```
.devcontainer/
├── Dockerfile       # Dev container image
├── compose.yml      # Docker Compose (devcontainer service only)
├── devcontainer.json
├── .env.example     # Optional tooling env (not app secrets)
└── README.md        # This file
```

## Notes

- Workspace is mounted for live editing
- Base image tracks Debian Trixie; Playwright browsers are copied from the official Playwright image (see `Dockerfile` `ARG PLAYWRIGHT_VERSION`)
