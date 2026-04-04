---
name: pull-request
description: Creating comprehensive pull request descriptions with proper cross-linking. Use when creating or updating PRs.
---

# Pull Request Descriptions

## Title Format

```
<type>: <description> [<ticket-id>]
```

**Types:**
- `fix:` - Bug fixes
- `feat:` - New features
- `docs:` - Documentation only
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

**Examples:**
- `fix: clamp window positions on mobile viewports [PS-41]`
- `feat: add gallery window with artist filtering [PS-123]`

## Branch Naming

Include the ticket ID in lowercase:

```
<ticket-id>-<brief-description>
```

Example: `ps-41-mobile-window-crash`

## Required Sections

Every PR description must have these sections:

### 1. Problem

What issue are you fixing? Be specific.

### 2. Linear Issue

```markdown
**Linear Issue**: [PS-41](https://linear.app/...)
```

### 3. Root Cause (for bugs)

Explain why the problem occurred.

### 4. Solution

Describe how you fixed it.

### 5. Changes

List files and functionality changed.

### 6. To Test

How reviewers can verify the fix:

```markdown
# To test

1. Run `cd frontend && bun test` - all tests should pass
2. Start dev server: `cd frontend && bun dev`
3. Navigate to `/` and verify desktop works
```

## Cross-Linking Checklist

After creating the PR:

1. **Update Linear ticket** with PR link
2. **Verify branch name** includes ticket ID
3. **Verify commit messages** reference ticket ID
4. **Verify PR title** includes ticket ID in brackets
