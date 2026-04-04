---
name: database
description: Database schema design and conventions. Note - Psychedelic Safari is currently a static site with no database. Use this skill if/when database support is added.
---

# Database & Models

## Current State

Psychedelic Safari is a fully static website with all content hardcoded in `frontend/src/data/`. There is no database.

If database support is added in the future, follow these conventions.

## Core Philosophy

**Don't reinvent database features.** Use PostgreSQL's built-in capabilities:
- Cascade deletes -> `ON DELETE CASCADE`, not application code
- UUID generation -> `gen_random_uuid()` default, not application code
- Timestamps -> `DEFAULT NOW()`, not application code

## Required Columns

Every table must have:

| Column        | Type           | Default                    |
| ------------- | -------------- | -------------------------- |
| `created_at`  | `TIMESTAMPTZ`  | `NOW()`                    |
| `modified_at` | `TIMESTAMPTZ`  | `NOW()`                    |
| `deleted_at`  | `TIMESTAMPTZ`  | `NULL` (for soft deletes)  |

## Primary Keys

| Scenario           | Key Type                     |
| ------------------ | ---------------------------- |
| Internal only      | Auto-increment `SERIAL`      |
| Public-facing      | `UUID` (gen_random_uuid())   |

**Never expose auto-increment IDs externally.**

## Anti-Patterns

- Generating UUIDs in application code
- Implementing cascades in application code
- Setting timestamps in application code
- Hard deletes on important data
- Exposing auto-increment IDs
- VARCHAR without length limits
- Missing foreign key constraints
