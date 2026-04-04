# Example: Production Error Triage

This is a realistic example of investigating and fixing production errors. Use this as a reference when the root cause is not immediately obvious and requires deep diagnosis.

---

## Human's Task

> The site is crashing on mobile — users see a blank screen after the background loads. Please investigate and fix.

---

## The Plan

### Phase 0: Investigation (Complete)

#### Problem Analysis

- **Error**: `TypeError: Cannot read properties of undefined (reading 'width')` in `Window.tsx`
- **Source**: User report (mobile devices)
- **Root Cause**: `react-rnd` reads `window.innerWidth` during SSR/hydration before it is available, and mobile viewports trigger a code path that assumes the window dimensions are already set in the store
- **Why This Happens**: The Zustand store initializes window positions using hardcoded pixel values that exceed mobile viewport width

#### Prior Art Research

- No previous PRs addressed mobile viewport handling
- react-rnd requires explicit bounds or viewport-aware positioning

---

### Phase 1: Setup and Tracking

#### 1. Create Linear Ticket

- **Title**: `Desktop windows crash on mobile due to viewport-dependent positioning`
- **Priority**: High
- **Labels**: Bug

#### 2. Create Feature Branch

```bash
git fetch origin && git checkout main && git pull origin main
git checkout -b ps-XXX-mobile-window-crash
```

---

### Phase 2: Implementation

#### 3. RED: Write Failing Test

Test that window positions are clamped to viewport bounds.

#### 4. GREEN: Fix the Store

Clamp initial window positions to `window.innerWidth` / `window.innerHeight` with safe fallbacks. Use a `useEffect` to set positions after mount rather than during SSR.

#### 5. VERIFY: Confirm Test Can Fail

---

### Phase 3: Local Verification

```bash
cd frontend
bun run format:fix && bun run lint && bun run typecheck && bun test
```

Browser test on mobile viewport sizes.

---

### Phase 4: Pull Request

Follow Pull Request Skill. Include root cause analysis in PR description.

---

## Completion Criteria

- [ ] Linear ticket created
- [ ] Failing test written and passing
- [ ] All local checks pass
- [ ] Browser testing on mobile viewport
- [ ] PR created with root cause analysis
- [ ] All CI checks green
- [ ] No unresolved bug bot comments
