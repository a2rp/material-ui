# Frameboard | Creative Assets and Campaign Desk

Frameboard is a fictional creative operations desk for small brand, design, and marketing teams. It brings campaign planning, asset browsing, review feedback, and lightweight performance reporting into one workspace. The demo helps a team answer what is being made, who owns it, what needs review, and how a launch is progressing.

This is a frontend learning demo. Campaigns, assets, people, and metrics are sample data. Changes live in React state and reset on refresh. The app has no sign-in, backend, database, asset upload, or social publishing connection.

- **Live site URL:** [https://10-frameboard-creative-assets-and-c.vercel.app](https://10-frameboard-creative-assets-and-c.vercel.app)
- **Project folder URI:** [projects/10-frameboard-creative-assets-and-campaign-desk/](./)
- **Project README URI:** [projects/10-frameboard-creative-assets-and-campaign-desk/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/10-frameboard-creative-assets-and-campaign-desk)

## Workspace

| Route        | What you can do                                                                                                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`          | Review workspace metrics, campaign progress, and recently touched creative assets. Open a campaign or asset from the overview to reach its matching detail.                                    |
| `/campaigns` | Search and filter the campaign queue, sort and paginate rows, select campaigns, edit cells, create a campaign, and review its team, linked assets, status, and change timeline.                |
| `/assets`    | Browse the folder tree, search by file or person, filter by file type, switch between a regular image list and Masonry, and open an asset preview to leave a review note or change its status. |
| `/insights`  | Filter by campaign and spend or reach. The trend line, budget-to-reach scatter plot, and campaign table update from the same filtered data.                                                    |
| `/guide`     | Read the product description, workflows, MUI component explanations, source map, and demo boundaries.                                                                                          |

## Material UI and related packages

The app uses free Material UI and MUI X Community components. It does not import Pro or Premium packages or features.

| Package or component      | Role in Frameboard                                                                                                                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MUI Core                  | `ThemeProvider` shares the theme and `CssBaseline` applies the browser reset. Cards, buttons, fields, chips, alerts, accordions, dialogs, `Modal`, `Fade`, `Tooltip`, typography, and layout pieces build the screens. |
| MUI X Data Grid Community | Campaign and insight tables with sorting, checkbox selection, pagination, column menus, column filters, and inline campaign edits.                                                                                     |
| MUI X Charts Community    | `LineChart` for weekly spend or reach and `ScatterChart` for planned budget and estimated audience reach.                                                                                                              |
| MUI X Tree View Community | `SimpleTreeView` and `TreeItem` for the asset folders. A chosen folder filters its assets.                                                                                                                             |
| MUI Lab                   | `Masonry` for the variable-height gallery and `Timeline` for campaign activity.                                                                                                                                        |
| MUI `ImageList`           | The regular, evenly sized asset gallery.                                                                                                                                                                               |
| MUI System and `styled()` | `Container` keeps content readable, `sx` responds to the Insights filter width, and `styled()` makes the reusable status chip use theme colors.                                                                        |
| MUI icons                 | `PaletteOutlined` sits beside the creative review summary; React Icons handle the rest of the app controls.                                                                                                            |
| React Icons               | Consistent icons in navigation, controls, page headings, summaries, and links.                                                                                                                                         |
| React Router              | Five client-side routes, route-level lazy loading, and URL-backed campaign and asset selection.                                                                                                                        |

### How the important interactions work

- `src/App.jsx` owns the campaign and asset arrays in memory. Page components receive only the data and update callbacks they need.
- `src/data/frameboardData.js` provides the fictional seed records and generates original abstract SVG artwork as data URLs. There are no remote image dependencies.
- `CampaignsPage` filters rows before rendering the Data Grid. Editable columns commit through `processRowUpdate`, which updates the shared state and records a small activity entry. The grid's header menus handle sorting, filtering, and column visibility.
- `CampaignReviewDialog` edits campaign owner and status, lists linked creative files, and uses the MUI Lab `Timeline` to show campaign activity. Creating a campaign adds a new in-memory record.
- `AssetsPage` uses `collectFolderIds` to include a folder's child folders, then combines folder, file-type, and search filters. The gallery switch uses MUI `ImageList` or MUI Lab `Masonry`.
- `AssetPreviewModal` uses MUI `Modal` with `disableScrollLock`, a `Fade` transition, asset metadata, and MUI `TextareaAutosize` for a real review note field. Approve and request-review buttons update the asset in app state.
- `InsightsPage` derives `lineSeries` and `scatterSeries` from the selected campaign and measurement. The controls change both charts and the rows beneath them.
- MUI select menus pass `MenuProps.disableScrollLock` through `slotProps.select`. Dialogs and the asset modal also opt out of scroll locking so opening them does not add a blank gutter or move the page.
- `src/theme.js` sets the shared palette, 16px reading baseline, typography, spacing, breakpoints, z-index, transitions, a Button variant, and component defaults and overrides. `styled()` builds the themed status chip. `sx` adjusts the Insights filters at responsive breakpoints. CSS handles other layout changes because they do not need JavaScript-only breakpoint behavior.
- `AppRoutes.jsx` lazy-loads each route behind a pathname-keyed, spinner-only Suspense fallback.
- `ScrollToTopButton` appears after a modest scroll and uses smooth scrolling unless the visitor prefers reduced motion.

### Source map

| File or folder               | Responsibility                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `src/main.jsx`               | React mount, router, theme provider, and global MUI reset.                        |
| `src/App.jsx`                | Shared in-memory state, update handlers, shell, and feedback snackbar.            |
| `src/AppRoutes.jsx`          | Route definitions, lazy imports, and loading fallback.                            |
| `src/theme.js`               | Material UI theme configuration.                                                  |
| `src/data/frameboardData.js` | Demo campaigns, files, folders, and artwork helper.                               |
| `src/pages/`                 | Overview, campaigns, asset library, insights, project guide, and not-found views. |
| `src/components/app/`        | Navigation shell, footer, campaign dialogs, and asset preview modal.              |
| `src/components/ui/`         | Shared page heading, metric card, status chip, and return-to-top button.          |

## Screenshots

These normal viewport captures show the main routes and the most useful review states. The project guide uses two focused views so its text remains readable, and the final image shows the asset library at a mobile width.

### Overview

![Frameboard overview with campaign workload, review progress, and recent assets](screenshots/01-overview.png)

*The overview brings campaign activity, review workload, and recent creative files together.*

### Campaigns

![Frameboard campaign queue](screenshots/02-campaigns.png)

*Search, sort, select, and edit campaign records in the Community Data Grid.*

![Frameboard campaign review with linked assets and activity](screenshots/03-campaign-review.png)

*The campaign review shows linked content, ownership, approval status, and its activity timeline.*

### Asset library

![Frameboard asset library using the folder tree and image grid](screenshots/04-asset-library.png)

*Choose a folder and browse the regular ImageList gallery.*

![Frameboard asset library using the Masonry gallery](screenshots/05-asset-masonry.png)

*Switch to Masonry to browse artwork with different proportions.*

![Frameboard asset preview with review note and approval actions](screenshots/06-asset-preview.png)

*The asset preview keeps artwork, metadata, feedback, and review actions in one place.*

### Insights and project guide

![Frameboard insights charts and campaign data](screenshots/07-insights.png)

*The campaign and metric controls update the line chart, scatter chart, and data rows.*

![Frameboard project guide introduction and workflows](screenshots/08-project-guide.png)

*The guide explains the product, its intended users, and its main workflows.*

![Frameboard project guide MUI components and source details](screenshots/09-project-guide-components.png)

*A focused guide section maps the MUI packages and components to their use in the app.*

![Frameboard asset library at a mobile viewport](screenshots/10-assets-mobile.png)

*The folder tree and asset filters adapt to a narrow screen.*

## Deployment

The stable production domain is publicly accessible under Vercel Standard Protection. Preview deployments and unique deployment URLs remain protected.

## Run locally

From this project folder:

```bash
npm install
npm run dev
```

Check the source and production bundle with:

```bash
npm run lint
npm run build
```

## Repository paths

- Project folder: [projects/10-frameboard-creative-assets-and-campaign-desk/](.)
- Project README: [projects/10-frameboard-creative-assets-and-campaign-desk/README.md](README.md)
- Material UI project collection: [parent README](../../README.md)
