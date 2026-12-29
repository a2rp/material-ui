# CrewCircle - Volunteer Shift and Event Planner

CrewCircle is a volunteer planning workspace for community organizers. It brings event details, volunteer availability, shift requirements, and assignment coverage into one place so organizers can see who is helping and which roles still need people. This project is a frontend demo with fictional data. Records are held in React state and reset when the page refreshes.

- **Live site URL:** [https://09-crewcircle-volunteer-shift-and-e.vercel.app](https://09-crewcircle-volunteer-shift-and-e.vercel.app)
- **Project folder URI:** [projects/09-crewcircle-volunteer-shift-and-event-planner/](./)
- **Project README URI:** [projects/09-crewcircle-volunteer-shift-and-event-planner/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/09-crewcircle-volunteer-shift-and-event-planner)

## Screens and workflows

- **Overview (`/`)** shows upcoming events, volunteer count, filled places, open places, event coverage, and shifts that need people. Actions open the related planning screen.
- **Events and shifts (`/events`)** supports event create, edit, and confirmed removal; upcoming, past, and all-event views; search; compact or comfortable density; and shift create, edit, assignment, and confirmed removal.
- **Volunteers (`/volunteers`)** searches by name, email, or role; filters people who do not yet have a shift; and supports adding, editing, and confirmed removal. Volunteer cards show fictional portraits, preferred roles, availability, weekly hours, contact details, and assignments.
- **Assignments (`/assignments`)** selects a shift, searches available or assigned people, and moves selected volunteers between lists. The capacity check prevents an assignment from exceeding the shift's required headcount. The selected shift is stored in the URL.
- **Project guide (`/guide`)** explains the app, its workflows, the Material UI components and functions used, where they live in the source, and the demo limits. It is also the About page.

All visible form, search, filter, route, menu, and action controls have working behavior. Destructive actions ask for confirmation. Dialogs and menus preserve the page scrollbar and do not add body padding or shift the layout.

## Material UI and related packages

- **Material UI Core** provides the app shell and navigation, cards, accordions, tabs, buttons, menus, form controls, slider, list and checkbox transfer pattern, badges, chips, progress, dialogs, popover, tooltip, feedback, avatar, and responsive behavior. The in-app guide groups each component by purpose and names the source files that use it.
- **MUI X Date Pickers Community** provides the event `DatePicker` and shift `DateTimePicker`. Both use the shared Day.js localization adapter. No Pro or Premium picker is used.
- **Base UI NumberField recipe** is built with the separate `@base-ui/react` package. Its root, group, stepper, and input parts form the shift-capacity control in `CapacityField.jsx`; it is not imported from `@mui/material`.
- **React Router** provides the five routes and record-specific query parameters. Route pages are lazy-loaded behind a pathname-keyed Suspense boundary.
- **DiceBear** creates local, fictional volunteer portraits. The avatar component displays initials if a portrait fails to load.
- **React Icons** supplies navigation, section, action, and footer icons.

There is no asynchronous data fetch in this demo, so it does not show a fake loading Skeleton. The MUI Dialog components provide the modal backdrop for edit and confirmation flows; no separate blocking Backdrop is needed. A Menubar and SpeedDial would add commands outside the actual workflow, so they are not included.

## Source map

- `src/main.jsx` mounts the app and registers the theme, router, CSS baseline, and Day.js picker adapter.
- `src/App.jsx` owns event and volunteer state. Its `saveEvent`, `saveShift`, and `saveVolunteer` handlers add or update records; delete handlers remove records; `updateShiftAssignments` checks the shift capacity before saving.
- `src/AppRoutes.jsx` defines the page routes and lazy loading boundary.
- `src/data/crewData.js` contains fictional demo records and portrait generation.
- `src/utils/crewUtils.js` contains shared coverage and date-format calculations.
- `src/pages/OverviewPage.jsx` derives the overview metrics and coverage gaps.
- `src/pages/EventsPage.jsx` manages event and shift views and opens their dialogs.
- `src/pages/VolunteersPage.jsx` filters the roster and opens volunteer edits.
- `src/pages/AssignmentsPage.jsx` implements the accessible two-list transfer pattern.
- `src/pages/ProjectGuidePage.jsx` is the beginner-friendly in-app guide.
- `src/components/app/` contains the shared shell, footer, and workflow dialogs.
- `src/components/ui/` contains reusable metrics, status, avatar, confirmation, and capacity controls.
- `src/theme.js` defines shared typography, brand colors, and card defaults. `src/index.css` contains responsive layout and the custom CSS `::after` tooltip styles.

## Run locally

```bash
npm install
npm run dev
```

To check the production build and lint the source:

```bash
npm run lint
npm run build
```

## Screenshots and deployment

### Overview

![CrewCircle overview dashboard with event coverage and open shifts](screenshots/01-overview.png)

### Events and shifts

![Event and shift planning list](screenshots/02-events-and-shifts.png)

![Event list in compact density](screenshots/14-compact-event-list.png)

![Past events filter](screenshots/03-past-events-filter.png)

![Event planning form](screenshots/04-event-form-dialog.png)

![Shift creation form](screenshots/05-shift-form-dialog.png)

### Volunteers and assignments

![Volunteer roster with portraits, roles, and availability](screenshots/06-volunteer-roster.png)

![Volunteer action tooltip visible below the remove icon](screenshots/13-volunteer-action-tooltip.png)

![Volunteer creation form](screenshots/07-volunteer-form-dialog.png)

![Assignment transfer list with a selected volunteer](screenshots/08-assignments-transfer-list.png)

![Event removal confirmation dialog](screenshots/09-removal-confirmation.png)

### Project guide and responsive layout

![Project guide introduction](screenshots/10-project-guide-overview.png)

![Project guide section explaining Material UI components](screenshots/11-project-guide-mui-components.png)

![CrewCircle navigation on a mobile viewport](screenshots/12-mobile-navigation.png)
