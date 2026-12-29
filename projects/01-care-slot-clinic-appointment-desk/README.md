# CareSlot Clinic Appointment Desk

CareSlot is a small clinic operations workspace for keeping appointments, patient records, and provider schedules easy to follow. It is a realistic multi-page React app that demonstrates Material UI and free MUI X Community components inside a working product flow.

- **Live site URL:** [https://01-care-slot-clinic-appointment-des.vercel.app](https://01-care-slot-clinic-appointment-des.vercel.app)
- **Project folder URI:** [projects/01-care-slot-clinic-appointment-desk/](./)
- **Project README URI:** [projects/01-care-slot-clinic-appointment-desk/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/01-care-slot-clinic-appointment-desk)

## What you can do

- Review the clinic day, weekly appointment counts, and visit status summary.
- Search and filter appointments by patient, provider, visit type, date, and status.
- Book or edit an appointment with a patient, provider, visit type, date, time, and optional note.
- Prevent two active visits from being booked for the same provider at the same time.
- Cancel a booking and see the status update in the schedule and overview.
- Search patient contact and visit records.
- Review provider specialties and their upcoming workload.
- Open the project guide to see what the app does and where MUI is used.

The demo records live in React memory. Reloading the page resets appointment changes. The app has no backend and does not store or transmit patient information.

Patient portraits are fictional demo images from the free [Faker.js person portrait assets](https://fakerjs.dev/api/image). The initials remain as a fallback if a portrait cannot load.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Clinic overview, charts, daily schedule, and key counts |
| `/appointments` | Search, filter, book, edit, and cancel appointments |
| `/patients` | Search patient contact details and visit counts |
| `/care-team` | Review provider specialties and upcoming workload |
| `/guide` | Understand the project and its MUI usage |

## Screenshots

The root `screenshot.png` is the representative project image. Each screenshot below is embedded directly so the page shows the screen instead of asking you to open a file link. All captures use the same light theme.

### Overview

![CareSlot overview dashboard](./screenshots/overview.png)

### Appointments

Daily schedule, appointment filters, and available actions.

![Appointments schedule](./screenshots/appointments.png)

The schedule filtered to one clinician's appointments.

![Appointments filtered by provider](./screenshots/appointments-provider-filtered.png)

### Booking and cancellation

The complete appointment form with patient, provider, visit, date, and time fields.

![Appointment booking dialog](./screenshots/appointment-booking-dialog.png)

Confirmation before cancelling a booking.

![Appointment cancellation confirmation](./screenshots/appointment-cancel-confirmation.png)

### Patients

Patient directory with contact details and visit counts.

![Patient directory](./screenshots/patients.png)

Search results narrowed to a matching patient.

![Patient search results](./screenshots/patient-search.png)

### Care team and project guide

Provider specialties and upcoming appointment counts.

![Care team](./screenshots/care-team.png)

The in-app explanation of the project and its MUI usage.

![Project guide](./screenshots/project-guide.png)

## MUI used in the product

- **Material UI Core:** responsive app shell, navigation, forms, buttons, dialogs, cards, chips, alerts, and feedback.
- **MUI X Data Grid Community:** appointment and patient directories with sorting, pagination, and searchable results.
- **MUI X Date and Time Pickers Community:** choose the visit date and start time in the booking form.
- **MUI X Charts Community:** appointment volume and status summaries on the overview page.

Only the free Community packages are used. No Pro or Premium components are included.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local address. Use these commands for a production build and a local build preview:

```bash
npm run lint
npm run build
npm run preview
```

## Project files

- `src/App.jsx` owns shared clinic state and MUI X date localization.
- `src/AppRoutes.jsx` defines the lazy-loaded page routes.
- `src/components/app/` contains the app shell, footer, and appointment dialog.
- `src/components/ui/` contains small reusable page and status components.
- `src/data/clinicSeed.js` contains the example patients, clinicians, services, and bookings.
- `src/hooks/useClinicState.js` manages in-memory appointment changes.
- `public/logo.svg` is the project mark and browser favicon.
- `public/preview.svg` is the social-sharing preview artwork.

`vercel.json` sends application routes to `index.html` so React Router can load a page directly.

## Live deployment

CareSlot is deployed at [https://01-care-slot-clinic-appointment-des.vercel.app/](https://01-care-slot-clinic-appointment-des.vercel.app/). The stable production URL is public; preview and unique deployment URLs stay protected.

## License

This project uses the same MIT license as the parent Material UI projects repository. See [LICENSE](./LICENSE).
