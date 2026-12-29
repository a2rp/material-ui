# StayDesk | Hotel reservations and guest operations

StayDesk is a front-desk workspace demo for a small hotel. It brings reservation details, guest arrivals and departures, room assignments, and housekeeping readiness into one clear interface.

The app shows how a hotel team can coordinate a guest stay from booking through checkout. It is a frontend-only demo with fictional guest records. There is no login, payment flow, booking service, or database, and changes reset when the page is refreshed.

- **Live site URL:** [https://08-staydesk-hotel-reservations-and.vercel.app](https://08-staydesk-hotel-reservations-and.vercel.app)
- **Project folder URI:** [projects/08-staydesk-hotel-reservations-and-guest-operations/](./)
- **Project README URI:** [projects/08-staydesk-hotel-reservations-and-guest-operations/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/08-staydesk-hotel-reservations-and-guest-operations)

## What you can do

- Review today's arrivals, in-house guests, departures, and room readiness.
- Search reservations by guest, email, room, or booking ID and filter by status.
- Create a reservation with a guest, room, party size, and stay dates. The form checks that checkout is after check-in, the room has enough capacity, and dates do not overlap another active reservation for that room.
- Check a guest in or out, view stay details, or confirm a cancellation.
- Mark rooms ready or in cleaning and return a maintenance room to service.
- Open the in-app Project guide for a beginner-friendly explanation of the workflows, MUI components, React functions, and app structure.

## Screenshots

### Overview and reservation workflows

![StayDesk front-desk overview with arrivals and room readiness](screenshots/01-overview.png)

_The overview summarizes today's hotel operations._

![StayDesk reservation list with guest, stay, room, and status details](screenshots/02-reservations.png)

_The reservation table supports guest search and status filtering._

![StayDesk create reservation dialog](screenshots/03-create-reservation-dialog.png)

_The booking form gathers guest, room, party size, and stay dates._

![StayDesk cancellation confirmation dialog](screenshots/04-cancel-confirmation.png)

_A confirmation step prevents an accidental cancellation._

![StayDesk reservation action tooltip](screenshots/10-reservation-action-tooltip.png)

_Action labels appear on hover and keyboard focus so icon-only controls remain understandable._

### Rooms and project guide

![StayDesk room board](screenshots/05-rooms.png)

_Room cards show readiness, occupancy, and housekeeping actions._

![StayDesk project guide overview](screenshots/06-project-guide.png)

_The guide starts with the product purpose and the workflows it demonstrates._

![StayDesk project guide explaining React functions](screenshots/07-project-guide-functions.png)

_Focused guide sections explain the functions and state that connect the screens._

![StayDesk brand tooltip positioned beside the sidebar brand](screenshots/11-brand-tooltip.png)

_The brand tooltip opens beside the sidebar heading, where it stays visible._

### Mobile layout

![StayDesk mobile overview](screenshots/08-mobile-overview.png)

_The front-desk overview adapts to a narrow screen._

![StayDesk mobile navigation](screenshots/09-mobile-navigation.png)

_The mobile menu provides access to all four destinations._

## Routes

| Route           | Purpose                                                                          |
| --------------- | -------------------------------------------------------------------------------- |
| `/`             | Today's front-desk overview and room readiness                                   |
| `/reservations` | Searchable reservation list and booking actions                                  |
| `/rooms`        | Room statuses and housekeeping actions                                           |
| `/guide`        | Project description, workflows, MUI components, React functions, and demo limits |

## Technology and MUI components

- **React** builds the interface with arrow-style function components and hooks.
- **React Router** provides `NavLink` navigation, route loading, and a URL-backed reservation status filter.
- **Vite** runs the development server and creates the production build.
- **Material UI Core** supplies `CssBaseline`, `Button`, `IconButton`, `Card`, `CardContent`, `Paper`, `Typography`, `TextField`, `InputAdornment`, `FormControl`, `InputLabel`, `Select`, `MenuItem`, `Table` pieces, `Chip`, `Dialog` pieces, `Alert`, `LinearProgress`, and `CircularProgress`.
- **React Icons** supplies the interface symbols used for navigation, metrics, statuses, and actions.
- **Plain CSS** styles the app shell, responsive layouts, hover and focus tooltips, and custom component details.

Only free Material UI Core components are used. No paid MUI X components are included.

## React functions and state

- `App` owns the reservation and room arrays in `useState` and passes data and update functions to route pages.
- `addReservation` creates an ID and adds a booking to the top of the current session's reservation list.
- `updateReservation` changes a stay status and keeps the linked room status in sync during check-in, checkout, and cancellation.
- `updateRoom` applies housekeeping changes to a room.
- `filteredReservations` uses `useMemo` to match the search text and selected status without calculating the visible list on unrelated renders.
- `handleStatusChange` updates the status in the URL query string, so a filtered reservation view can be opened or shared as a route.
- `handleFormChange` updates booking fields and keeps the guest count within the chosen room's capacity.
- `submitBooking` checks the dates, room capacity, and date overlap before creating the reservation.
- `getRoomStatus` derives an occupied room from current checked-in reservations, keeping the room board consistent with the reservation table.
- `useEffect` scrolls to the top after route changes and controls when the back-to-top button appears.
- `formatDate`, `formatCurrency`, and `getNights` keep date, money, and stay-length display consistent.

## How the app is organized

- `src/App.jsx` contains the shared layout, navigation, footer, scroll behavior, and session state.
- `src/AppRoutes.jsx` defines the lazy-loaded page routes.
- `src/pages/OverviewPage.jsx` summarizes arrivals, departures, and room readiness.
- `src/pages/ReservationsPage.jsx` contains search, status filters, booking, stay details, check-in/out, and cancellation.
- `src/pages/RoomsPage.jsx` contains the room board and housekeeping controls.
- `src/pages/ProjectGuidePage.jsx` explains the app and its implementation for beginners.
- `src/pages/NotFoundPage.jsx` gives an unknown route a clear way back to the overview.
- `src/data.js` contains the sample rooms, reservations, and shared formatting helpers.
- `src/App.css` and `src/pages/pageStyles.css` contain readable, responsive styles.

`App` owns the temporary demo data. Route pages receive the parts of that state they need and send requested changes back through callback props. A page refresh restores the original sample records.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To check the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

## Brand assets

The favicon, header logo, and social preview image use the shared project assets copied unchanged from the approved React Router starter into `public/`.
