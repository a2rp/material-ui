# Stockwise - Inventory Management Desk

Stockwise is an inventory desk demo for a small stockroom or local supply business. It brings product details, quantities, reorder points, storage locations, and estimated stock value into one view so a team member can find items and notice low stock before it interrupts daily work.

This frontend-only project uses fictional inventory records. Add, edit, restock, and remove changes stay in React memory and reset when the page is refreshed. It is a learning demo, not a connected stock service.

- **Live site URL:** [https://06-stockwise-inventory-management-d.vercel.app](https://06-stockwise-inventory-management-d.vercel.app)
- **Project folder URI:** [projects/06-stockwise-inventory-management-desk/](./)
- **Project README URI:** [projects/06-stockwise-inventory-management-desk/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/06-stockwise-inventory-management-desk)

## Pages and workflows

| Route | What it does |
| --- | --- |
| `/` | Shows catalog size, units on hand, reorder needs, estimated stock value, and an attention list. |
| `/inventory` | Searches and filters products, adds and edits records, receives stock, and asks for confirmation before removing an item. |
| `/guide` | Explains the app purpose, inventory workflow, Material UI components, React functions, source files, and demo limits. |

The attention card links to `/inventory?status=low`. The inventory page reads that URL filter, so the filtered view can be refreshed or shared. Search checks item name, SKU, category, and storage location.

## What the app demonstrates

- Stock status is calculated from quantity and reorder point: in stock, low stock, or out of stock.
- Summary totals update when an item is added, edited, restocked, or removed.
- Search, status, and category controls narrow the inventory table.
- The restock action adds received units without replacing the existing count.
- The remove action opens a confirmation dialog with explicit Cancel and Remove item choices.
- MUI select menus and dialogs keep the page scrollbar and layout in place.
- The desktop navigation stays fixed. On smaller screens the navigation opens as a compact menu and the wide inventory table scrolls within its own surface.

## Technology used

- **React 19** builds the pages as arrow-function components. `useState` owns inventory and form state, `useMemo` derives summary and filtered rows, and `useEffect` handles the shared Back to top scroll listener.
- **React Router 7** provides `BrowserRouter`, `Routes`, `Route`, and `NavLink`. `lazy` and `Suspense` load route pages when visited. `useLocation` keys the loading boundary by pathname, and `useSearchParams` keeps the attention filter in the URL.
- **Material UI Core** provides `CssBaseline`, `Box`, `Typography`, `Paper`, `Card`, `Button`, `IconButton`, `TextField`, `MenuItem`, `Table`, `TableBody`, `TableCell`, `TableContainer`, `TableHead`, `TableRow`, `Chip`, `LinearProgress`, `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`, `Snackbar`, `Alert`, and `CircularProgress`.
- **React Icons** adds clear symbols to navigation, page headings, summaries, links, and item actions.
- **Vite** runs the development server and production build. **ESLint** checks the source files.

This project uses Material UI Core only. It does not use MUI X, Pro, or Premium components.

## Project guide

The in-app Project guide also serves as the About page. It explains who Stockwise is for, how each workflow works, what each important MUI component and React function does, where the implementation lives, and what the demo does not store.

## Screenshots

### Overview

The overview summarizes catalog size, units, stock alerts, and estimated value.

![Stockwise inventory overview](screenshots/01-overview.png)

### Inventory catalog

Search, category and status filters, item details, stock levels, and row actions.

![Stockwise inventory catalog](screenshots/02-inventory.png)

### Low-stock filter

The attention link opens the catalog with its filter stored in the URL.

![Inventory filtered to low-stock items](screenshots/03-low-stock-filter.png)

### Project guide

The guide explains the purpose, audience, and day-to-day workflow of the demo.

![Stockwise project guide](screenshots/04-project-guide.png)

### Material UI components

A focused guide section maps the MUI components to their use in the app.

![Material UI components explained in the project guide](screenshots/05-guide-mui-components.png)

### Remove item tooltip

The CSS tooltip stays visible to the left of the last-row action icon.

![Remove item tooltip aligned beside the inventory action](screenshots/06-remove-item-tooltip.png)

### Remove confirmation

The confirmation dialog names the selected item and offers explicit Cancel and Remove item actions.

![Remove inventory item confirmation dialog](screenshots/07-remove-confirmation.png)

### Mobile inventory

At a narrow viewport, navigation and filters adapt while the wide table scrolls within its own surface.

![Stockwise inventory on a mobile viewport](screenshots/08-mobile-inventory.png)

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

## Deployment

- The stable production URL is public under Vercel Standard Protection. Preview and unique deployment URLs remain protected. The stable URL and shared social preview image were verified with unauthenticated HTTP requests.

## Project paths

## License

MIT. See [LICENSE](./LICENSE).
