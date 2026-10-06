# TMS Prototype Review — Amendments

This archive contains the reviewed source only. `node_modules` and generated `dist` output are intentionally excluded so dependencies can be installed for the target operating system.

## Functional and build fixes

- Exported `ROLE_PERMISSIONS` correctly so `Settings.jsx` can import it.
- Added the missing `EmptyState` import in Tasks.
- Fixed the reusable `Card` component so `cardFlush` actually applies the existing `card-flush` CSS class, and normalised invalid `card-flush` JSX usages.
- Fixed `Switch` accessibility handling so `ariaLabel` is emitted as `aria-label`.
- Changed breadcrumbs to React Router `Link` navigation instead of full-page `<a href>` reloads.
- Fixed the 404 page to use the real dashboard route (`/`), a valid icon, and no nested button-inside-link markup.
- Removed misleading sign-in routing copy from the demo logout flow; this prototype has no connected authentication screen.
- Made Settings profile edits update the shared session user, recalculating initials and role permissions.
- Made “Reset demonstration data” actually restore seeded users, notifications, audit data and the session user, and route back to `/`.
- Fixed the Settings session summary, which previously passed an unsupported `items` prop to `KeyValue`.
- Settings export now downloads JSON instead of only showing a notification.
- Preference toggles are stored in local storage; unsupported language/density choices are explicitly marked unavailable.
- Fixed trainee-profile permitted-field editing so saved changes are reflected in the open profile.

## Workflow and data-behavior fixes

- Fixed Tasks status progression so `Completed` cannot advance to `Overdue`; overdue work returns to `In Progress` when advanced.
- Completed tasks no longer show an “Advance status” action.
- Fixed Tasks empty-board logic so a true empty result shows the empty state instead of five empty columns.
- Fixed Tasks pagination so filters/page-size changes reset to page 1.
- Fixed Tasks and Trainees sorting to sort the full filtered result before pagination; date columns use date-aware sorting.
- Task assignees now come from the trainee directory, not only trainees who already have tasks.
- New task/trainee/program/user IDs now avoid length-based duplicate/skipped-ID behavior.
- Dates entered through date inputs are formatted consistently with the existing mock records.
- Wired the Training Programs Category filter, which was previously visible but non-functional.
- Changed programme completion to an enrolment-weighted calculation where the UI says it is weighted.
- Fixed Departments’ “weighted by headcount” attendance calculation so it is actually weighted.
- Fixed the Supervisors average-caseload helper and replaced a missing icon.
- User Management now prevents duplicate LDAP usernames, stages scope edits until “Save Scope”, uses the current review date, and confirms destructive access removal.
- Onboarding document instructions no longer claim previewing is enforced when only preparation is enforced.

## Navigation, display and consistency fixes

- Corrected stale `/dashboard` references to `/`.
- Removed a non-functional top-bar language switch; Settings now states which display options are implemented.
- Updated the “My profile” menu label to “My access” because it routes to User Management.
- Attendance “today” highlighting now derives from the actual date instead of hard-coded day numbers.
- Corrected a future-due mock task that was already marked Overdue in the 6 October 2026 snapshot.
- Dashboard total/active trainee values now use the 42-person aggregate dataset consistently with its status and division charts.
- Dashboard attendance is headcount-weighted, and training completion is enrolment-weighted.
- Removed the `total + 30` donut-chart workaround and use the actual aggregate total.
- Dashboard copy now identifies the data as a mock snapshot rather than calling it live.
- Updated README and architecture notes so their navigation groups match the implemented application shell.

## Validation performed

- Parsed every JS/JSX source module successfully with the Babel parser.
- Checked relative module imports against local exports.
- Checked uppercase JSX component references for missing bindings.
- Checked literal icon names against the icon registry.
- Checked hard-coded internal route references against the route map.

A Vite production build could not be regenerated in this environment because the original ZIP bundled Windows-only Rollup/esbuild native packages and the environment has no package-network access. Install dependencies on the target machine and run `npm run build`.
