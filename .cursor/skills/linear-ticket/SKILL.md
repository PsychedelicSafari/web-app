---
name: linear-ticket
description: Creating well-structured Linear tickets for tracking work. Use when starting new features or investigating bugs.
---

# Linear Tickets

## Before Creating a Ticket

**CRITICAL**: Before creating a new Linear ticket, ask the user:

> "Is there an existing Linear ticket for this work?"

- **If YES**: Get the ticket ID and reference it in your plan and PR
- **If NO**: Create a ticket following this skill before proceeding
- **If UNSURE**: Ask the user to clarify before creating a duplicate

## Ticket Structure

| Field        | Value                                        |
| ------------ | -------------------------------------------- |
| **Title**    | Follow the title format below                |
| **Priority** | Based on severity (Urgent/High/Medium/Low)   |
| **Labels**   | Bug, Feature, Enhancement, etc.              |

## Title Format

### For Bugs

```
<component/area> <brief description>
```

Examples:
- `Window positioning crashes on mobile viewports`
- `TransmissionApp typing animation stutters on slow devices`

### For Features

```
<brief description of the work>
```

Examples:
- `Add art gallery window with artist filtering`
- `Add contact form API`

## Required Sections

### 1. Problem Summary

1-2 sentences describing what's happening.

### 2. Error Details (for bugs)

- **Error**: The exact error message
- **Location**: File path where error occurs
- **Environment**: Production, staging, etc.

### 3. Root Cause (if known)

Analysis of why the error is occurring.

### 4. Impact

Who/what is affected by this issue.

## After PR is Created

Add a comment to the Linear ticket linking to the PR:

```markdown
**Pull Request**: https://github.com/PsychedelicSafari/web-app/pull/XXX

Fix submitted - <brief description of what the PR does>.
```

## Cross-Reference Traceability

| From           | Links To                              |
| -------------- | ------------------------------------- |
| Linear ticket  | PR (for code changes)                 |
| PR             | Linear ticket (for tracking)          |
| Branch name    | Ticket ID (e.g., `ps-41-...`)        |
| Commit message | Ticket ID (e.g., `Fixes PS-41`)      |
