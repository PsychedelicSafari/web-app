---
name: api-design
description: Guide for creating and modifying Next.js API routes following project conventions. Use when creating new API routes or implementing request validation with Zod.
---

# Next.js API Route Design

**Note**: Psychedelic Safari is currently a fully static site with no API routes. Use this skill if/when API endpoints are added.

## Core Principles

- **Zod** for request validation
- Consistent response envelope
- Proper HTTP status codes and error responses

## Route Handler Pattern

API routes live in `frontend/src/app/api/*/route.ts` and export named functions for HTTP methods:

```typescript
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  // Handle POST request
}
```

## Response Envelope

### Success

```json
{
  "success": true,
  "data": { "..." }
}
```

### Error

```json
{
  "success": false,
  "error": "Error Type",
  "message": "Human-readable description"
}
```

## Request Validation with Zod

```typescript
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, error: "Invalid Request", message: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, error: "Validation Error", message: parsed.error.message },
      { status: 400 }
    );
  }

  const { name, email, message } = parsed.data;
  // ... process
}
```

## HTTP Status Codes

| Code | Meaning                | Use When                                |
| ---- | ---------------------- | --------------------------------------- |
| 200  | OK                     | Successful GET, PATCH                   |
| 201  | Created                | Successful POST that creates a resource |
| 400  | Bad Request            | Validation error                        |
| 404  | Not Found              | Resource doesn't exist                 |
| 502  | Bad Gateway            | External API error                      |
| 504  | Gateway Timeout        | External API timeout                    |

## Anti-Patterns

- **Don't wrap in try/catch unless you handle specific errors**
- **Don't use `any` for request/response types** - use Zod schemas
- **Don't hardcode API URLs** - use environment variables
- **Don't forget timeouts** - external APIs can hang indefinitely
