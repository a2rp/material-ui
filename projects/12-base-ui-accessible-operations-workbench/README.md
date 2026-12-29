# QueuePoint | Base UI Operations Workbench

QueuePoint is a fictional internal request desk for a small workplace operations team. It brings request intake, assignment, status review, and team preferences into one place. The project also includes a component pattern library that shows how accessible interactions can be assembled with Base UI and styled with ordinary CSS.

This is a frontend demonstration. It does not have accounts, a backend, external integrations, or permanent storage. Request and preference changes stay in browser memory and reset after refresh.

- **Live site URL:** [https://12-base-ui-accessible-operations-wo.vercel.app](https://12-base-ui-accessible-operations-wo.vercel.app)
- **Project folder URI:** [projects/12-base-ui-accessible-operations-workbench/](./)
- **Project README URI:** [projects/12-base-ui-accessible-operations-workbench/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/12-base-ui-accessible-operations-workbench)

## Screenshots

### Overview

![QueuePoint overview with request totals, recent requests, and the intake workflow](screenshots/01-overview.png)

*The overview summarizes request status and gives the team quick paths into the queue and intake form.*

### Request queue

![Request queue with search, status filtering, owners, and review actions](screenshots/02-request-queue.png)

*The queue supports searching, filtering, owner visibility, and request review.*

### Request review dialog

![Request review dialog opened from the QP-2048 URL](screenshots/03-request-review-dialog.png)

*A direct request URL opens its details, where an owner can be changed or the request marked complete.*

### Intake and preferences

![Request intake form alongside desk preference controls](screenshots/04-intake-preferences.png)

*The form validates a new request while the preference panel updates the local demo settings.*

### Base UI Autocomplete

![Pattern library showing the Autocomplete component example](screenshots/05-pattern-library-autocomplete.png)

*A component query parameter restores the selected Autocomplete example in the catalog.*

### Base UI Dialog

![Pattern library showing the Dialog component example](screenshots/06-pattern-library-dialog.png)

*The pattern entry explains the Dialog parts and offers a working review dialog trigger.*

### Project guide

![Project guide describing QueuePoint workflows and Base UI usage](screenshots/07-project-guide.png)

*The guide explains the product, the component model, accessibility, routes, utilities, and demo limits.*

### Mobile overview

![QueuePoint overview at a 390 pixel mobile viewport](screenshots/08-mobile-overview.png)

*The 390 pixel view stacks the metrics and keeps the navigation available in a horizontal strip.*

## Features

- Overview cards for open, needs-review, in-progress, and completed requests.
- Search and status filters for a fictional request queue.
- URL-backed request details, owner assignment, and status actions.
- Request intake with field labels, descriptions, validation, team suggestions, and priority choices.
- Live preference controls for notices, compact rows, workday start, row spacing, and reading direction.
- Searchable Base UI component library with a live example, API note, and official documentation link for each catalog entry.
- Direct component links such as `/patterns?item=autocomplete` restore the selected example and bring it into view inside the component list.
- Beginner-friendly Project Guide that explains the product, Base UI composition, accessibility choices, component coverage, utilities, routes, and source structure.
- Responsive layout, visible keyboard focus, reduced-motion support, route-level lazy loading, and scroll-to-top behavior.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Summarizes the request queue and links to matching work. |
| `/requests` | Searches requests, filters by status, assigns an owner, and reviews details. |
| `/preferences` | Submits a demo request and adjusts in-memory settings. |
| `/patterns` | Searches and tries Base UI components. |
| `/patterns?item=autocomplete` | Opens the Autocomplete example directly. The `item` value can be any catalog ID. |
| `/guide` | Explains what the app is, what it solves, and how its technologies are used. |

## Base UI component coverage

The app uses `@base-ui/react` 1.10.0. Base UI provides interaction behavior and accessible structure. QueuePoint supplies its own layout and CSS. Base UI is separate from `@mui/material`, and this project does not use Material UI components.

| Group | Stable component examples |
| --- | --- |
| Forms and input | Button, Checkbox, Checkbox Group, Autocomplete, Combobox, Field, Fieldset, Form, Input, Number Field, Radio Group, Select, Slider, Switch, Toggle, Toggle Group |
| Navigation | Context Menu, Menu, Menubar, Navigation Menu, Tabs, Toolbar |
| Overlays | Alert Dialog, Dialog, Drawer, Popover, Preview Card, Tooltip |
| Disclosure and layout | Accordion, Collapsible, Scroll Area, Separator |
| Feedback and data | Avatar, Meter, Progress, Toast |

Listbox, OTP Field, and Password Field are marked Preview in the catalog and are not dependencies of the request workflow. The catalog status follows the official [Base UI component list](https://base-ui.com/react/components).

## Accessibility and interaction notes

- Inputs have visible labels and helper text. Required request fields have validation messages.
- Icon-only controls have accessible names. Disabled actions use native disabled behavior.
- Base UI manages the keyboard pattern appropriate to each widget. Menus, tabs, and selection controls are not wired to a single generic keyboard handler.
- Dialogs and drawers trap focus and restore focus after closing.
- Menus, Select, and Popover use non-modal behavior. Opening them does not lock document scrolling or add body padding.
- Popup content is portaled and positioned above cards and panels so it is not clipped by the app layout.
- The app exposes focus-visible styling and honors reduced-motion preferences.

## Technology

- React 19
- Vite 8
- React Router 7
- Base UI 1.10.0
- React Icons
- Plain CSS
- ESLint

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Run ESLint on the project. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |

## Source map

```text
src/
  components/
    app/       App shell and footer
    patterns/  Live Base UI examples grouped by use
    ui/        Shared page heading, metric, route loader, and top button
  data/        Fictional request state and component catalog metadata
  pages/       Overview, Requests, Preferences, Pattern Library, and Guide
  App.jsx      In-memory request and preference state
  AppRoutes.jsx Lazy route definitions and route scroll reset
  index.css   Layout, responsive rules, and Base UI styles
```

## License and author

This project uses the MIT License. Built by [Ashish Ranjan](https://www.ashishranjan.net/).

## Live deployment and repository paths
