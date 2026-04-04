---
name: browsing-app
description: Guide for browsing and testing the Psychedelic Safari website during development. Use when testing UI changes, verifying features in the browser, or debugging user-facing issues.
---

# Browsing the Psychedelic Safari Website

Use this skill when you need to test UI changes or verify features in the browser.

## Starting the Development Environment

```zsh
cd frontend && bun dev
```

The app runs at `http://localhost:3000` with Turbopack enabled for fast hot module replacement.

**Important**: No multi-service setup required. The Next.js dev server handles everything.

## Routes Reference

| Route           | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| `/`             | Landing page                                         |

## Testing in the Browser

### What to Verify

When testing UI changes:

1. **Visual correctness** - Layout, typography, colors match design intent
2. **Responsive design** - Works on mobile, tablet, and desktop viewports
3. **Links and navigation** - All anchor links and buttons work correctly
4. **Content accuracy** - Text is correct, no placeholder content

### Monitoring for Errors

Watch the terminal running `bun dev` for:

- Server-side errors and stack traces
- Compilation warnings

Also check the browser console (DevTools) for:

- Client-side JavaScript errors
- React hydration warnings
