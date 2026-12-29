# ClearCents

ClearCents is a personal budget and expense tracker demo for people who want a simple monthly view of money coming in, money going out, and category limits. It brings those details together so someone can quickly see how much they have spent, where it went, and how much of the plan remains.

The app demonstrates a clear finance workflow with fictional sample data. It is a frontend-only project, not a real finance service or a source of financial advice.

- **Live site URL:** [https://05-clearcents-personal-budget-and-e.vercel.app](https://05-clearcents-personal-budget-and-e.vercel.app)
- **Project folder URI:** [projects/05-clearcents-personal-budget-and-expense-tracker/](./)
- **Project README URI:** [projects/05-clearcents-personal-budget-and-expense-tracker/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/05-clearcents-personal-budget-and-expense-tracker)

## Pages and workflows

| Route | What it does |
| --- | --- |
| `/` | Summarizes income, expenses, the monthly budget, remaining money, category spending, and recent transactions. |
| `/transactions` | Searches and filters entries, adds or edits a transaction, and asks for confirmation before removing one. |
| `/budgets` | Compares spending with each category limit and lets the user edit a limit. |
| `/guide` | Explains the project purpose, workflows, MUI components, React functions, source layout, and demo limits. |

The month selector changes the month used by the Overview and Transactions pages. New transactions and budget edits stay in browser memory and reset when the page is refreshed.

## Technology and how it is used

- **React 19** builds the pages as small arrow-function components. `useState` keeps the demo records and form values in memory. `useEffect` listens for scrolling so the shared Back to top button appears only when needed.
- **React Router 7** provides `BrowserRouter`, `Routes`, and `NavLink` for direct links and active navigation. `lazy` and `Suspense` load route pages when visited. `useLocation` keys the loading boundary to the current route.
- **Material UI Core** provides `CssBaseline` for the browser reset, `Box` and `Typography` for layout and text, `Paper` for panels, and `Button` and `IconButton` for actions. `TextField` and `MenuItem` power the month selector, search, filters, and forms. Select menus pass `disableScrollLock` through `slotProps.select` so opening a menu does not hide the page scrollbar. `Table` shows transactions, `Chip` labels types, and `LinearProgress` shows budget usage. `Dialog` handles add/edit forms and delete confirmation. `Snackbar` and `Alert` confirm changes, while `CircularProgress` is the route loading spinner.
- **React Icons** adds compact icons to navigation, headings, summaries, and actions.
- **Vite** runs the local development server and creates the production build. **ESLint** checks source code quality.

This project uses Material UI Core only. It does not need MUI X, Pro, or Premium components.

## Run locally

From this project folder, run:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run build
```

## Demo limits

ClearCents does not connect to a bank, send payments, sign users in, or save changes to a server. The sample entries are fictional. Do not enter real financial information.

## Screenshots

### Overview

![ClearCents overview with monthly totals, spending by category, and recent transactions](screenshots/01-overview.png)

*The Overview brings the selected month's key totals and recent activity into one place.*

### Transactions

![Transaction list with search, type and category filters, and row actions](screenshots/02-transactions.png)

*The Transactions page supports search, filtering, editing, and removal.*

![Add transaction dialog with date, type, category, and amount fields](screenshots/07-add-transaction-dialog.png)

*The add form collects the information needed for a new entry.*

![Confirmation dialog before removing a transaction](screenshots/08-remove-transaction-confirmation.png)

*Removing a transaction requires a clear confirmation.*

### Budgets

![Budget page with monthly totals and category spending progress](screenshots/03-budgets.png)

*The Budgets page compares recorded expenses with each category limit.*

![Edit budget dialog for the Housing category](screenshots/09-edit-budget-dialog.png)

*A small dialog updates one category's monthly limit.*

### Month selector

![Month dropdown open while the page scrollbar remains visible](screenshots/10-month-dropdown-open.png)

*Opening the month selector keeps the page scrollbar and layout in place.*

### Project guide

![Project guide introduction and workflow sections](screenshots/04-project-guide-about.png)

*The guide starts with the app's purpose, intended users, and core workflows.*

![Material UI components used in ClearCents and where they appear](screenshots/05-project-guide-mui.png)

*The MUI section explains the components used in the actual interface.*

![React functions and source map explained in the project guide](screenshots/06-project-guide-react.png)

*The React section connects functions and files to their jobs in the app.*

## Deployment

- The stable production URL is public under Vercel Standard Protection. Preview and unique deployment URLs remain protected. The stable URL and social preview image were verified with unauthenticated HTTP requests.

## Project files

- Project folder URI: [projects/05-clearcents-personal-budget-and-expense-tracker/](./)
- Project README URI: [projects/05-clearcents-personal-budget-and-expense-tracker/README.md](README.md)

## License

MIT. See [LICENSE](LICENSE).
