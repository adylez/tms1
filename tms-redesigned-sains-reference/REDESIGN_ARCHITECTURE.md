# TMS Redesign Architecture

## 1. Design basis

The redesign follows the supplied SAINS Desktop Web Design Reference as an implementation brief rather than claiming exact reproduction of the inaccessible SAINS SDS. Visual values remain tokenized so exact SAINS values can replace the fallback palette, radii, typography and spacing later.

## 2. Information architecture

The module list is organized into the groups implemented by the application shell:

- **Workspace** — Dashboard, Trainees, Departments, Supervisors, Attendance, Tasks & Assignments, Assessments, Training Programs, Reports, Documents
- **Workflows** — Onboarding, Training Changes, Leave Records, Claims, Allowance, Offboarding, Performance, Quiz Assessment
- **Administration** — User Management, Audit Log
- **System utility** — Notifications remains in the top application bar

This keeps primary navigation shorter, makes module ownership clearer and avoids using the top bar for page-specific workflow actions.

## 3. Desktop application shell

- Expanded sidebar: 256px
- Collapsed sidebar: 72px
- Top application bar: 64px
- General content maximum: 1280px
- Breadcrumbs above page content
- Page-specific actions remain beside page headings or inside the relevant table/detail panel
- Sidebar becomes an off-canvas drawer below 1024px

## 4. Document viewing architecture

### Document Centre

The document module is now a master/detail workspace on a single route:

1. **Library pane** — search, process filter, document list, status and version
2. **Viewer pane** — selected document title/status and tabbed content
3. **Preview tab** — document canvas in the current page
4. **Details tab** — metadata and access scope
5. **Activity tab** — document-view/update context

Selecting a document does not navigate to another page. It updates the viewer pane in place and records the access in the audit log.

### Workflow documents

Supporting documents are also embedded directly in workflow detail panels:

- Claims → supporting receipts open below claim details
- Training Period Changes → supporting letter opens below HR processing details

This keeps evidence and decision controls in the same working context.

## 5. Component architecture

Existing reusable components remain in `src/components/UI.jsx`, with `DocumentPreview` added as a reusable in-page viewer. The shell remains centralized in `src/components/Layout.jsx`, while workflow pages retain their existing domain logic.

The design system is expressed through semantic CSS variables for page/surface backgrounds, text, borders, actions, statuses, focus, spacing-related dimensions and application-shell dimensions.

## 6. Accessibility and interaction

- Skip-to-content link
- Visible `:focus-visible` treatment
- Accessible names for icon-only controls
- Breadcrumb landmark
- Primary navigation landmark
- Responsive off-canvas navigation
- Reduced-motion handling
- Statuses retain visible text rather than relying on colour alone
- Document preview close controls and tab selection are keyboard-focusable

## 7. Responsive behavior

- Desktop: persistent expanded/collapsible navigation and side-by-side document workspace
- Tablet: off-canvas primary navigation; document workspace stacks when needed
- Mobile: one-column layout, horizontally scrollable tables, compact document list, full-width document preview

## 8. Reviewed implementation

The reviewed build also corrects shared component behavior, task status progression, full-result sorting before pagination, settings/session state, route/icon mismatches, filter wiring, current-day attendance highlighting, ID/date formatting, aggregate calculations and access-management safeguards. See `FIXES.md` for the detailed amendment list.
