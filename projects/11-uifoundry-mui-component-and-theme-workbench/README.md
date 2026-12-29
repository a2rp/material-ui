# UI Foundry | MUI Component and Theme Workbench

UI Foundry is a fictional design-system workbench for small product teams. It gives designers and developers one place to look up Material UI building blocks, try common states, compare reusable patterns, and adjust the shared theme before implementing screens in their own apps.

The project addresses a common design-system problem: teams can use the same component library but still drift in how they name, style, and combine controls. A searchable catalog makes components easier to find, the pattern page shows how several parts work together, and the theme page lets the team test token choices against a live preview.

This is a frontend learning demo with sample data. It has no accounts, backend, design-token publishing service, external design-system connection, or permanent storage. Preview state and theme edits reset when the page is refreshed.

- **Live site URL:** [https://11-uifoundry-mui-component-and-them.vercel.app](https://11-uifoundry-mui-component-and-them.vercel.app)
- **Project folder URI:** [projects/11-uifoundry-mui-component-and-theme-workbench/](./)
- **Project README URI:** [projects/11-uifoundry-mui-component-and-theme-workbench/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/11-uifoundry-mui-component-and-theme-workbench)

## Routes and workflows

| Route | What it does |
| --- | --- |
| `/` | Summarizes catalog coverage, flagged items needing review, and links to the component catalog, pattern review, theme workbench, and related MUI projects. |
| `/catalog` | Searches and filters the official component families. Choosing an entry updates `?item=`, restores and highlights the choice on reload, and shows its purpose, important props, working preview, usage snippet, and separate official documentation link. |
| `/patterns` | Tries a validated form, a compact data surface, an overlay review flow, and a navigation pattern. The controls update each preview. |
| `/theme` | Changes the primary palette, spacing base, and corner radius in memory. MUI components update through the shared theme provider. |
| `/guide` | Explains the product, MUI component families, the package boundaries, theme APIs, workflows, and source files. This guide also serves as the About page. |

## MUI coverage and package boundaries

The component data uses the current official Material UI family catalog as its checklist. The workbench has examples for inputs, data display, feedback, surfaces, navigation, layout, and utilities. It uses Material UI Core and the Material icon package. Current versions checked for this project are Material UI 9.6.0 and MUI X 9.20.0.

Some entries are documented as a recipe or a framework-specific note instead of being presented as a regular component export:

- Transfer List is a pattern assembled from `List`, `Checkbox`, and `Button`.
- Number Field and Menubar are Material-styled recipes built with Base UI. They are not regular exports from `@mui/material`. The current Base UI package version checked for the separate project is `@base-ui/react` 1.10.0.
- `InitColorSchemeScript` and `NoSsr` are explained as server-rendering tools. They are not needed in this Vite client-rendered demo.
- MUI X Community and MUI Lab components link to working examples in the project collection. MUI X Pro and Premium features are not used. Lab entries are marked as Lab because they are in the incubator package.

The in-app guide includes the MUI X Community examples for Data Grid, Date and Time Pickers, Charts, Tree View, and the Community Event Calendar. It also points to Masonry and Timeline examples in MUI Lab.

## Important interactions

- Catalog selection lives in the URL query string, so a chosen component can be reloaded or shared. Search and family filters narrow the same data used by the overview counts.
- Route changes reset the document scroll position to the top. Selecting an item scrolls only the catalog list, so it does not move the page around.
- Small examples use controlled React state for values such as switches, ratings, pages, selected tabs, and open overlays. They are meant to show a component's useful states, not every possible prop.
- The pattern form checks for a title before showing success feedback. The dialog and MUI popup examples pass `disableScrollLock` directly so opening them does not add body padding or shift the page.
- Theme controls update a theme created with `createTheme`. The theme is shared through `ThemeProvider` and includes CSS variables, palette, typography, spacing, breakpoints, shape, z-index, transitions, component defaults, variants, and overrides.
- `sx` applies one-off theme-aware styles. A `styled()` chip demonstrates a reusable theme-aware style. `useTheme` reads values and `useMediaQuery` checks a breakpoint only where JavaScript needs the answer.
- The shared Back to top button appears after scrolling and respects reduced-motion preferences.

## Main packages and source map

| Package or file | How it is used |
| --- | --- |
| `@mui/material` | Core components, layout primitives, overlays, feedback, CSS Baseline, and the theme API. |
| `@mui/icons-material` | One purposeful Material icon example. |
| `@emotion/react`, `@emotion/styled` | Material UI's styling engine and the `styled()` API. |
| `react-icons` | App navigation, headings, and footer icons. |
| `react-router-dom` | Five routes, internal `NavLink` navigation, and the URL-backed catalog choice. |
| `src/App.jsx` | Owns the in-memory theme settings and wraps the shell with `ThemeProvider` and `CssBaseline`. |
| `src/AppRoutes.jsx` | Declares the route pages and the keyed, spinner-only Suspense fallback. |
| `src/theme.js` | Builds the active Material UI theme from the editable workbench values. |
| `src/data/componentCatalog.js` | Stores component families, explanations, props, examples, docs links, and existing project references. |
| `src/components/catalog/ComponentPreview.jsx` | Renders a working preview for the selected catalog entry. |
| `src/components/app/` | Contains the shared app shell and two-row footer. |
| `src/components/ui/` | Contains the page intro, coverage metric card, and Back to top control. |
| `src/pages/` | Contains the overview, catalog, pattern review, theme workbench, guide, and not-found pages. |

## Screenshots

The captures below show the reviewed app at a normal desktop viewport, plus a focused dialog state and a narrow mobile viewport.

![UI Foundry overview dashboard](screenshots/01-overview.png)

*Overview: component coverage and the main workbench tasks.*

![Searchable Material UI component catalog](screenshots/02-component-catalog.png)

*Catalog: search, family filters, a selected component, and its working preview.*

![Pattern review workflow](screenshots/03-pattern-review.png)

*Patterns: form validation, data review, dialog flow, and navigation examples.*

![Theme workbench](screenshots/04-theme-workbench.png)

*Theme workbench: live palette and theme token controls.*

![Beginner-friendly project guide](screenshots/05-project-guide.png)

*Project guide: what the app does and how its MUI examples are organized.*

![Dialog component preview](screenshots/06-dialog-component-preview.png)

*Catalog detail: the Dialog entry, its relevant props, and an interactive preview.*

![Responsive overview on a narrow screen](screenshots/07-responsive-overview.png)

*Responsive overview at 390 by 844 pixels, with no horizontal page overflow.*

![Open review dialog](screenshots/08-dialog-open.png)

*Dialog open: the page remains in place without a scrollbar gutter shift.*

## Run locally

From this project folder:

```bash
npm install
npm run dev
```

Check the source and production bundle:

```bash
npm run lint
npm run build
```

## Deployment

**Live production site:** [https://11-uifoundry-mui-component-and-them.vercel.app/](https://11-uifoundry-mui-component-and-them.vercel.app/)

The stable production URL returned HTTP 200 without authentication. The project uses Vercel Standard Protection, so preview and unique deployment URLs remain protected while visitors can open the stable production URL.

The Vite app is deployed from this folder with the Vercel CLI. `vercel.json` rewrites app routes to `index.html`. The Open Graph and Twitter preview metadata use the shared repository image at [https://11-uifoundry-mui-component-and-them.vercel.app/preview.png](https://11-uifoundry-mui-component-and-them.vercel.app/preview.png).

## Repository paths

- Project folder: [projects/11-uifoundry-mui-component-and-theme-workbench/](.)
- Project README: [projects/11-uifoundry-mui-component-and-theme-workbench/README.md](README.md)
- Material UI project collection: [parent README](../../README.md)
