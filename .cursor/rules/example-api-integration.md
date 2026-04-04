# Example: API Integration

This is a realistic example of integrating a new API endpoint. Use this as a reference if the Psychedelic Safari app ever adds form submission APIs, contact endpoints, or other backend integrations.

---

## Human's Task

> Add a contact form API so visitors can send inquiries about the project.

---

## The Plan

### Phase 0: Investigation (Complete)

#### Problem Analysis

- **Request**: New API - contact form submission
- **Source**: Feature request
- **Scope**: API route, Zod validation, form integration

#### Research

- **Current state**: Psychedelic Safari is fully static with no API routes
- **Pattern to follow**: Standard Next.js App Router API route in `frontend/src/app/api/`

#### Technical Design

**Approach**: Create an API route that receives POST, validates with Zod, and processes the inquiry.

---

### Phase 1: Setup and Tracking

#### 1. Create Linear Ticket
#### 2. Create Feature Branch

```bash
git checkout -b ps-XXX-contact-form-api
```

---

### Phase 2: Implementation

#### Step 1: Define Zod Schema

**RED**: Write tests for the contact form schema.

**GREEN**: Create `frontend/src/lib/contact-schema.ts` with Zod schema.

#### Step 2: Create API Route

Create `frontend/src/app/api/contact/route.ts` with validation and error handling.

#### Step 3: Create Form Component

A new window app or overlay that submits to `/api/contact`.

---

### Phase 3: Local Verification

```bash
cd frontend
bun run format:fix && bun run lint && bun run typecheck && bun test
```

---

### Phase 4: Pull Request

Follow Pull Request Skill. Wait for CI.

---

## Completion Criteria

- [ ] Linear ticket created and linked
- [ ] Zod schema with tests
- [ ] API route with validation
- [ ] Form component integrated
- [ ] All CI checks green
- [ ] PR linked to Linear ticket
