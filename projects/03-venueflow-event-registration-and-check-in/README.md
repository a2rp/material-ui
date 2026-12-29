# VenueFlow - Event Registration and Check-in

VenueFlow is a small event operations workspace for community organizers. It puts event information, attendee sign-ups, and event-day check-ins together so a team can prepare an event and welcome people at the door.

This is a frontend demonstration. New registrations, check-ins, and ratings are kept in React memory and reset when the page reloads. There is no server, payment flow, email delivery, account system, or real ticket reservation. All event and attendee data is fictional.

- **Live site URL:** [https://03-venueflow-event-registration-and.vercel.app](https://03-venueflow-event-registration-and.vercel.app)
- **Project folder URI:** [projects/03-venueflow-event-registration-and-check-in/](./)
- **Project README URI:** [projects/03-venueflow-event-registration-and-check-in/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/03-venueflow-event-registration-and-check-in)

## Routes and workflows

| Route | What you can do |
| --- | --- |
| `/` | Review registration totals, check-in progress, and the next events. Start an attendee registration. |
| `/events` | Browse upcoming and past events, begin a registration, and rate a past event. Expand the arrival checklist. |
| `/registrations` | Search attendees by name or email, filter by check-in status, and check in or undo an arrival. |
| `/check-in` | Choose an event, search for a registered attendee, review their event details, and confirm or undo their check-in. |
| `/guide` | Learn the event workflows, MUI components, React state and functions, project structure, and demo limits. |

## Material UI used in the product

VenueFlow uses Material UI Core components only. No MUI X, Pro, or Premium package is installed.

- `CssBaseline` starts the app with consistent browser defaults. `Box`, `Paper`, `Stack`, `Typography`, and `Breadcrumbs` build the app shell and page sections.
- `Button`, `IconButton`, `Chip`, and `Avatar` handle common actions, status labels, guide links, footer links, and attendee initials.
- `TextField`, `Autocomplete`, `Checkbox`, `FormControlLabel`, and `MenuItem` provide attendee search, event selection, attendee details, and session choices.
- `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`, `Stepper`, `Step`, and `StepLabel` make the registration form a clear three-step flow.
- `Tabs` and `Tab` switch event and registration views. `Accordion`, `AccordionSummary`, and `AccordionDetails` reveal the optional arrival checklist. `Rating` collects feedback on past events.
- `LinearProgress` summarizes arrivals. `CircularProgress` is the spinner-only lazy-loading fallback. `Snackbar` and `Alert` confirm registrations, check-ins, undo actions, and ratings.

The in-app Project guide names the important components and functions, points to their source files, explains their roles in the event workflows, and describes the app's state and data flow in beginner-friendly language.

## Screenshots

The screenshots below were captured from the running app in a separate headless Edge process with a fresh temporary profile. They show the app in its light theme, including each route, useful interaction states, the registration flow, and a mobile layout.

### Main pages

![VenueFlow overview dashboard](screenshots/01-overview.png)
*Overview dashboard with registration totals, check-in progress, and upcoming events.*

![Upcoming events list](screenshots/02-events-upcoming.png)
*Upcoming event list and event actions.*

![Past events and feedback](screenshots/03-events-past-feedback.png)
*Past events with the event feedback controls.*

![Expanded event arrival checklist](screenshots/04-events-arrival-checklist.png)
*Expanded arrival checklist on the Events page.*

![Attendee registrations](screenshots/05-registrations.png)
*Registration directory with search and status filters.*

![Registrations filtered to attendees not checked in](screenshots/06-registrations-not-checked-in.png)
*Registration list filtered to attendees who have not arrived yet.*

![Event check-in desk](screenshots/07-check-in-desk.png)
*Check-in desk with event selection and attendee search.*

![Selected attendee at the check-in desk](screenshots/08-check-in-selected-attendee.png)
*Selected attendee details and the check-in action.*

### Project guide

![Project guide overview](screenshots/09-project-guide-overview.png)
*Guide introduction and page navigation.*

![Material UI components in the project guide](screenshots/10-project-guide-mui-components.png)
*Material UI components, their source locations, and their roles in the app.*

![React state and functions in the project guide](screenshots/11-project-guide-react-state.png)
*How React state and event handlers support the workflows.*

![Project structure in the project guide](screenshots/12-project-guide-structure.png)
*Folder and file organization for this project.*

![Technology stack in the project guide](screenshots/13-project-guide-tech-stack.png)
*Project tools, package limits, and demo data notes.*

### Registration flow

![Registration dialog event selection](screenshots/14-registration-step-one.png)
*Step one: choose an upcoming event.*

![Registration dialog attendee details](screenshots/15-registration-attendee-details.png)
*Step two: enter attendee details and choose sessions.*

![Registration dialog review](screenshots/16-registration-review.png)
*Step three: review the registration before submitting.*

![Registration complete confirmation](screenshots/17-registration-complete.png)
*Successful registration confirmation.*

### Responsive layout

![VenueFlow overview on a mobile viewport](screenshots/18-mobile-overview.png)
*Mobile navigation and the responsive overview layout.*

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local address. Use these commands for checks and a production build:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/
  venueflow-mark.svg       # App mark and browser favicon
  venueflow-preview.svg    # Social-sharing preview artwork
src/
  components/
    app/                   # Responsive shell, footer, and registration dialog
    ui/                    # Shared attendee search, panels, page intro, metrics, status, and spinner
  data/eventSeed.js        # Fictional events, sessions, and sample attendees
  hooks/useEventDeskState.js # Session-only registrations, ratings, and check-ins
  pages/                   # Lazy-loaded app routes and the Project guide
  App.jsx                  # Shared in-memory state and cross-page actions
  AppRoutes.jsx            # Lazy route definitions with a keyed Suspense fallback
  config.js                # Product name, routes, and footer links
  index.css                # Global and responsive app styles
  main.jsx                 # React entry point, router, and CssBaseline
```

`vercel.json` rewrites app routes to `index.html`, so React Router pages can open directly on Vercel.

## Deployment

## Project files

## License

This project uses the same MIT license as the parent Material UI projects repository. See [LICENSE](./LICENSE).
