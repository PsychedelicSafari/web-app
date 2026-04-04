# Example: UI Feature Implementation

This is a realistic example of building a new user-facing feature from scratch. Use this as a reference when adding new pages, components, or interactive features.

---

## Human's Task

> Add a new "app" window to the desktop that displays a psychedelic art gallery with filtering by artist.

---

## The Plan

### Phase 0: Investigation (Complete)

#### Problem Analysis

- **Request**: New feature - art gallery window with artist filtering
- **Source**: Feature request
- **Scope**: New app component, Zustand window registration, data filtering

#### Research

- **Existing patterns**: Other app components live in `frontend/src/components/apps/` (TransmissionApp, SignalApp, EntitiesApp)
- **Window management**: `frontend/src/stores/windowStore.ts` handles open/close, z-index, position
- **Data**: Feed data already exists in `frontend/src/data/feed.ts`

#### Technical Design

**Approach**: Follow the existing app component pattern — create a new component in `apps/`, register it in the window store, add a taskbar button.

---

### Phase 1: Setup and Tracking

#### 1. Create Linear Ticket

- **Title**: `Add art gallery window with artist filtering`
- **Priority**: Medium
- **Labels**: Feature

#### 2. Create Feature Branch

```bash
git fetch origin && git checkout main && git pull origin main
git checkout -b ps-XXX-art-gallery-window
```

---

### Phase 2: Implementation

#### Step 1: Create Gallery Component

**RED**: Write test for artist filtering logic.

**GREEN**: Create `frontend/src/components/apps/GalleryApp.tsx` with artist filter tabs and grid display.

**VERIFY**: Run `bun test` and confirm tests pass.

#### Step 2: Register Window in Store

Update `windowStore.ts` to include the new window definition. Add taskbar button in `Taskbar.tsx`.

**VERIFY**: Browser testing — click taskbar button, window opens with gallery content.

---

### Phase 3: Local Verification

```bash
cd frontend
bun run format:fix && bun run lint && bun run typecheck && bun test
```

Browser test in both maximized and windowed states.

---

### Phase 4: Pull Request

Follow Pull Request Skill. Wait for CI. Handle bug bot comments.

---

## Completion Criteria

- [ ] Linear ticket created and linked
- [ ] New app component with tests
- [ ] Window registered in store
- [ ] All CI checks green
- [ ] Browser testing confirms window behavior
- [ ] No unresolved bug bot comments
- [ ] PR linked to Linear ticket
