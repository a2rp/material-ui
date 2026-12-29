# Shelfwise

Shelfwise is a responsive frontend demo of a small library's catalog and lending desk. It brings book availability, patron loans, due dates, renewals, and returns into one workflow, showing how a library team can coordinate those tasks without checking separate lists. The fictional sample data changes in memory and resets when the page is refreshed.

- **Live site URL:** [https://04-shelfwise-library-catalog-and-le.vercel.app](https://04-shelfwise-library-catalog-and-le.vercel.app)
- **Project folder URI:** [projects/04-shelfwise-library-catalog-and-lending-desk/](./)
- **Project README URI:** [projects/04-shelfwise-library-catalog-and-lending-desk/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/04-shelfwise-library-catalog-and-lending-desk)

## Screens

| Route | What it demonstrates |
| --- | --- |
| `/` | Library totals, upcoming due dates, and common desk shortcuts |
| `/catalog` | Book search, category and availability filters, grid/list layouts, book details, and checkout |
| `/loans` | Active, past-due, and returned loans, with renewal and return confirmation |
| `/guide` | Beginner-friendly notes about the workflows, MUI components, React functions, and source structure |

## Main workflows

- Search fictional titles by title, author, or subject, then narrow them by category and availability.
- Open a title's details or start a checkout for an available copy.
- Select a patron and a 7, 14, or 21 day loan period.
- Search loans, use the status filter, renew an active loan for seven days, or confirm that a book was returned.
- Open a past-due loan view directly at `/loans?status=overdue`.

## Material UI used

The app uses free MUI Core components: `CssBaseline`, `Box`, `Paper`, `Typography`, `Button`, `TextField`, `InputAdornment`, `MenuItem`, `ToggleButtonGroup`, `ToggleButton`, `Tabs`, `Tab`, `Chip`, `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`, `Snackbar`, `Alert`, `CircularProgress`, and `Fab`. React Icons supplies the small icons. No MUI X Pro or Premium components are used.

Open the in-app **Project guide** route for a detailed beginner-friendly explanation of these components, the lazy route setup, the state hook, each lending action, and where the code lives.

## Run locally

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
public/                 Shared favicon, app logo, and social preview
src/components/app/     App shell, footer, dialogs, and app styles
src/components/ui/      Reusable page and status pieces
src/data/               Fictional starter catalog, patrons, and loans
src/hooks/              Shared in-memory library state
src/pages/              Overview, catalog, loans, guide, and not-found pages
src/App.jsx             Shared state and app layout
src/AppRoutes.jsx       Lazy route definitions
src/main.jsx            React entry point, router, and MUI baseline
```

## Demo data and storage

This is a frontend-only demonstration. It does not use an API, database, sign-in, or browser storage. Loan actions update React state for the current session, and a refresh restores the starter records.

## Deployment

The stable production domain is public under Vercel Standard Protection. Preview and unique deployment URLs stay protected. The `vercel.json` rewrite sends direct route visits back to the React app so paths such as `/catalog` and `/loans?status=overdue` load correctly.

## Screenshots

These screenshots were freshly captured from the live app at desktop and mobile viewport sizes. Longer guide content is split into focused views so its text stays readable.

### Overview

![Shelfwise overview with circulation totals, due-date watch, and desk shortcuts](screenshots/01-overview.png)

### Catalog

![Library catalog with search, category and availability filters, and book cards](screenshots/02-catalog.png)

![Book details dialog with availability, author, publication year, and ISBN](screenshots/03-book-details.png)

![Checkout dialog with a selected title, patron picker, and loan-period choices](screenshots/04-checkout-dialog.png)

![Responsive catalog layout at a mobile viewport](screenshots/10-catalog-mobile.png)

### Loans and returns

![Loan list with due dates, statuses, renewal, and return actions](screenshots/05-loans.png)

![Past-due loans selected through the status filter](screenshots/06-past-due-loans.png)

![Return confirmation dialog before a loan is marked as returned](screenshots/07-return-confirmation.png)

### Project guide

![Project guide explaining the app workflows and technology](screenshots/08-project-guide.png)

![Focused guide section listing MUI components and where they are used](screenshots/09-guide-mui-components.png)

## Project links

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net/).
