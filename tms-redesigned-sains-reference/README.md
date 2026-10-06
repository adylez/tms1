# TMS HR Management React Prototype — SAINS-aligned Redesign

This version restructures the TMS HR prototype around the supplied **SAINS Desktop Web Design Reference** while preserving the existing React/Vite stack, mock workflows and HR ownership rules.

## Redesign goals

- Enterprise/government desktop shell with a persistent sidebar, top application bar, breadcrumbs and clear page hierarchy.
- Task-based navigation instead of one long flat module list.
- Dense, information-first layouts with restrained borders, shadows and colour.
- Reusable semantic design tokens so the fallback visual values can be replaced by exact SAINS SDS tokens later.
- Desktop-first 12/8/4 responsive behavior with the sidebar becoming an off-canvas drawer below desktop width.
- Keyboard-visible focus states, semantic navigation and accessible icon/button labels.
- **In-page document viewing**: documents no longer require a separate route/page to review their contents.

## Information architecture

### Workspace
- Dashboard
- Trainees
- Departments
- Supervisors
- Attendance
- Tasks & Assignments
- Assessments
- Training Programs
- Reports
- Documents

### Workflows
- Onboarding
- Training Changes
- Leave Records
- Claims
- Allowance
- Offboarding
- Performance
- Quiz Assessment

### Administration
- User Management
- Audit Log

Notifications remain a utility entry in the top application bar rather than competing with primary task navigation.

## Document architecture

The redesigned **Document Centre** uses a master/detail workspace:

- searchable/filterable document list on the left
- selected document preview on the right
- Preview / Details / Activity tabs within the same page
- document access remains audit logged
- responsive layouts stack the library and viewer rather than routing to another page

Supporting evidence in **Claims** and **Training Period Changes** also opens inline inside the selected record panel, keeping the workflow decision and its document together.

## Key files

- `src/App.jsx` — route map
- `src/components/Layout.jsx` — grouped application navigation, top bar and breadcrumbs
- `src/components/UI.jsx` — reusable UI components including the in-page document preview
- `src/context/AppContext.jsx` — shared audit log, access and notification state
- `src/flows.js` — BPMN flow summaries
- `src/mockData.js` — prototype records
- `src/styles.css` — tokenized responsive design system and application styles
- `src/pages/` — page modules

## Run

The amended archive intentionally excludes `node_modules` and generated `dist` output. Install dependencies for your own operating system before running or building:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

This is a front-end prototype using mock data only; no SAINS backend, SUMS/LDAP service or external document store is connected.

## Amendment note

See `FIXES.md` for the functional, consistency and packaging issues corrected in this reviewed version.
