---
name: error-handling-logging
description: Error handling and logging best practices. Use when writing try/catch blocks, logging statements, or handling exceptions.
---

# Error Handling & Logging

## Error Handling Philosophy

**Let frameworks handle errors.** Next.js automatically catches errors and renders error boundaries.

**Don't catch exceptions unless you can recover from them.** If you can't recover, let it propagate to the framework.

### The Danger of Catching

Catching and "swallowing" errors is the worst outcome:
- Not logged
- No one knows something went wrong

**A silent failure is far worse than a loud crash.**

### If You Must Catch

1. Log with context: `console.error("message", { context })`
2. Re-throw or return appropriate error response

### Catch Specific Errors Only

```typescript
// BAD - catches everything
try {
  await doSomething();
} catch (error) {
  console.log("Error");
}

// GOOD - catch specific, re-throw unknown
try {
  await doSomething();
} catch (error) {
  if (error instanceof SpecificError) {
    return handleGracefully(error);
  }
  throw error;
}
```

## Next.js Error Handling

### Error Boundaries

| File               | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `error.tsx`        | Catches errors in a route segment          |
| `global-error.tsx` | Catches errors in the root layout          |
| `not-found.tsx`    | Handles 404 responses                     |

**Don't wrap your own try/catch around component rendering.** Let these boundaries do their job.

## Logging

### Guidelines

- **Include context** - component name, state, what was happening
- **Be specific** - avoid "Error occurred" or "Something went wrong"
- Don't flood logs with routine messages

```typescript
// BAD - no context
console.error("Something broke");

// GOOD - actionable context
console.error("Window position out of bounds", {
  windowId,
  position: { x, y },
  viewport: { width: window.innerWidth, height: window.innerHeight },
});
```

### Verify Your Logs (CRITICAL)

**If you write a log line, you MUST execute the code and observe the output.**

## Anti-Patterns

- Catching exceptions just to log them
- Bare `catch {}` blocks that swallow everything
- Logging without ever seeing the output
- Vague messages without identifiers
- Using logging as a substitute for error handling
