# FieldOps - Service Dispatch and Asset Maintenance

FieldOps is a small operations workspace for a facilities service team. It puts a technician schedule, maintenance work orders, and site equipment in one place so a dispatcher can see what is planned, change a visit, and follow the job back to its asset.

This is a frontend demonstration. Work order changes are kept in React memory and reset when the page reloads. There is no server, sign-in, or database.

- **Live site URL:** [https://02-fieldops-service-dispatch-and-as.vercel.app](https://02-fieldops-service-dispatch-and-as.vercel.app)
- **Project folder URI:** [projects/02-fieldops-service-dispatch-and-asset-maintenance/](./)
- **Project README URI:** [projects/02-fieldops-service-dispatch-and-asset-maintenance/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/02-fieldops-service-dispatch-and-asset-maintenance)

## Start the project

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run lint` to check source files and `npm run build` to create the production bundle.

## Screens and workflows

| Route | What you can do |
| --- | --- |
| `/` | Review open work, urgent attention, completed jobs, and the next visits. |
| `/dispatch` | View technician bookings in day, week, month, and agenda views. Drag or resize a booking to change its time. Open a booking to edit its work-order details, or create one from a selected calendar slot. |
| `/work-orders` | Search jobs by title, site, equipment, or technician. Filter by status, create or edit a job, and confirm before deleting one. |
| `/assets` | Expand a site and its equipment, select a location, and inspect the current work-order history that matches it. |
| `/guide` | Read how the product works and where each major MUI feature is used. |

## Screenshots

The screenshots below show the app in its light theme. Each image is embedded here so the screens and important workflows can be reviewed in the README.

### Overview

![FieldOps overview with workload metrics and the next service visits](screenshots/overview.png)

The overview brings open work, urgent jobs, completed work, and upcoming visits together.

### Dispatch schedule

![Technician dispatch board with a weekly schedule and assigned visits](screenshots/dispatch-board.png)

The dispatch board places visits in technician lanes and supports day, week, month, and agenda views.

### Work orders

![Work order register with search, status, priority, schedule, and actions](screenshots/work-orders.png)

The register shows job details and the actions available for each work order.

![Work order register filtered by an equipment search](screenshots/filtered-work-orders.png)

Search narrows the table to matching jobs, sites, assets, or technicians.

![Work order creation dialog with the fields needed to schedule a job](screenshots/work-order-create-dialog.png)

The form collects the work-order name, site, asset, technician, priority, start time, and notes.

![Work order deletion confirmation dialog](screenshots/work-order-delete-confirmation.png)

Deleting a job requires a confirmation before the shared work-order list changes.

![Work orders displayed as labeled cards on a narrow mobile screen](screenshots/work-orders-mobile.png)

On small screens, each table row wraps into a labeled card and the navigation wraps to a second row.

### Sites and assets

![Expanded site and asset tree with the selected equipment and maintenance history](screenshots/sites-and-assets.png)

The selected equipment is visible in the expanded tree, beside its condition and matching work history.

### Project guide

![FieldOps project guide introduction and its page navigation](screenshots/project-guide.png)

The guide explains what the app is and links to its workflow and technology sections.

![Project guide workflow notes for each app route](screenshots/project-guide-workflows.png)

Each route has a purpose and a short suggestion for trying its main interaction.

![Material UI Core component notes with locations and explanations](screenshots/project-guide-mui-core.png)

The guide lists the MUI Core components used in the project and explains where each one appears.

![MUI X Scheduler and Tree View explanations in the project guide](screenshots/project-guide-mui-x.png)

The MUI X section explains the scheduler and asset tree, followed by the shared React state and routing notes.

![Project guide notes about React state, routing, icons, responsive layout, and package limits](screenshots/project-guide-app-structure.png)

The final guide section describes the app structure and confirms that only free MUI X Community packages are used.

## MUI features in the product

### Material UI Core

- `CssBaseline` in `src/main.jsx` provides consistent browser defaults for MUI components.
- `Box`, `Stack`, and `Grid` arrange the responsive app shell, headings, metrics, filters, and detail rows.
- `Card` and `CardContent` group the overview numbers, job list, site tree, asset details, and guide sections.
- `Typography`, `Button`, and `Chip` provide consistent text hierarchy, actions, and visible priority or status labels.
- `TextField` and `MenuItem` collect work order data. `Dialog`, `DialogTitle`, and `DialogActions` form the create/edit and delete-confirmation flows.
- `Table`, `TableHead`, `TableBody`, `TableRow`, and `TableCell` present the work-order register with clear columns and responsive wrapping at the page level.
- `Alert` confirms a save, and `CircularProgress` is the spinner-only fallback while a route loads.

### MUI X Community

- `EventCalendar` from `@mui/x-scheduler/event-calendar` is used on `/dispatch`. It displays visits assigned to technician resources and provides calendar views, event creation, drag-and-drop rescheduling, and duration resizing. The built-in editor is intercepted so FieldOps can use its own form. The view menu uses a scoped MUI setting to leave page scrolling alone while it is open.
- `RichTreeView` from `@mui/x-tree-view/RichTreeView` is used on `/assets`. Its nested items represent sites, work areas, and equipment. Selecting an item updates the detail panel.
- `@mui/icons-material` is installed as a peer dependency used by Scheduler's own toolbar controls. FieldOps' navigation, headings, and custom actions use React Icons.
- Only Community packages are installed. Scheduler is a beta package, so its public API can change in later releases. No Pro or Premium package is included.

## How a work order moves through the app

1. A dispatcher opens `/dispatch` or `/work-orders` and starts a new job.
2. The form records a job name, site, asset, technician, priority, date, and notes.
3. The shared state in `src/App.jsx` adds or updates the job. The schedule and register read the same state, so the new details appear in both views without storage or a server.
4. A dispatcher can move or resize the calendar event. Its new date and time are written back to the same work-order state.
5. A technician or manager can browse `/assets` to view matching maintenance records for a piece of equipment.

## Project structure

```text
public/
  fieldops-mark.svg          # Favicon and app mark
  fieldops-preview.svg       # Editable source for the social preview artwork
  fieldops-preview.png       # Social preview image used by page metadata
screenshots/                 # Screenshots embedded in this README
screenshot.png               # Representative project screenshot
src/
  components/
    app/                     # Shell, footer, and work-order dialog
    ui/                      # Shared page heading, status chip, and spinner
  data/fieldOpsSeed.js       # Fictional sites, equipment, technicians, and demo jobs
  pages/                     # Lazy-loaded workflow pages
  App.jsx                    # In-memory state owner
  AppRoutes.jsx              # Lazy routes with keyed Suspense fallback
  index.css                  # Shared responsive styles
  main.jsx                   # React and router entry point
```

## Licensing

This project is licensed under the MIT License. MUI X features are limited to the free Community offerings listed above. Scheduler is in beta.

Vercel's `vercel.json` rewrites application routes to `index.html`, allowing React Router pages to open directly from their URLs.

## Live deployment

- The Vercel CLI reported the production deployment as ready. It was deployed from this project folder; automatic deployments on Git pushes are not connected because the GitHub integration is not installed.

## Project files

- Project folder: [projects/02-fieldops-service-dispatch-and-asset-maintenance/](./)
- Project README: [projects/02-fieldops-service-dispatch-and-asset-maintenance/README.md](./README.md)

## Author and support

- [Ashish Ranjan's website](https://www.ashishranjan.net/)
- [GitHub profile](https://github.com/a2rp)
- [GitHub repositories](https://github.com/a2rp?tab=repositories)
- [LinkedIn](https://www.linkedin.com/in/aashishranjan)
- [Facebook](https://www.facebook.com/theash.ashish/)
- [YouTube](https://www.youtube.com/@ashishranjan-ashz)
- [CodePen](https://codepen.io/ash1198)
- [Email Ashish](mailto:ash.ranjan09@gmail.com)
- [Donation page](https://a2rp-donation-page.netlify.app/)
- [Buy Me a Coffee](https://buymeacoffee.com/a2rp)
- [Patreon](https://www.patreon.com/a2rp)
