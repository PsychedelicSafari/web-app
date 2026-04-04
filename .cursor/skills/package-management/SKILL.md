---
name: package-management
description: Dependency management for Psychedelic Safari. Use when adding, removing, or updating packages.
---

# Dependencies

## Package Manager

Use **Bun** for all dependency management. Do NOT use `npm`, `pnpm`, or `yarn`.

## Commands

Run from the `frontend/` directory:

```zsh
bun add package@1.2.3        # Production dependency (exact version)
bun add -D package@1.2.3     # Dev dependency (exact version)
bun remove package            # Remove a dependency
bun install                   # Install all dependencies from lockfile
```

## Rules

- **Do not edit `package.json` manually** - use Bun CLI commands
- **Lock file** (`bun.lock`) must be committed to version control
- **Check for existing packages** before adding new ones that overlap in functionality
