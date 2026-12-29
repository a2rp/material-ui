Frameboard - Creative Assets and Campaign Desk
===============================================

Project purpose
---------------
Frameboard is a small workspace for a creative team to organize visual assets, plan campaigns, review content, and understand campaign performance. It solves the problem of keeping files, campaign status, review history, and results in separate places by connecting them in one clear desk.

This will be a realistic frontend demo using fictional campaigns and locally bundled or otherwise permitted sample visuals. It will not connect to cloud storage, publish content to social networks, have accounts, or save changes permanently. App edits reset after refresh. The UI and guide must state these limits clearly.

Planned pages and workflows
---------------------------
1. Overview: show active campaigns, assets awaiting review, upcoming publishing dates, and a few useful performance indicators. Links should lead to the matching work area.
2. Campaigns: browse and search campaigns, update their status, inspect the team and content summary, and review a campaign's change history.
3. Asset library: browse assets by a simple folder tree, view a compact image grid and a masonry layout, search and filter the collection, and open a larger preview with useful metadata.
4. Insights: compare campaign results with a small set of interactive charts and a data table. Make filtering and chart selection change the displayed data, not only the visual highlight.
5. Project guide: explain the product, intended users, workflows, demo limits, MUI technologies, and the source files where their implementation can be found. This page also serves as the About page.

Suggested routes are `/`, `/campaigns`, `/assets`, `/insights`, and `/guide`. Add a separate review route only if the campaign workflow genuinely needs it.

MUI coverage to include
----------------------
- Core data display and layout: use ImageList for a regular asset grid, Container for readable page width, and MUI Tooltip for useful asset details. Do not use MUI Tooltip for compact action icons or primary navigation where the shared CSS `::after` title pattern applies.
- MUI Modal: use it for a focused, accessible large asset preview if that is better than a standard Dialog. Keep the page from shifting or gaining body-scroll padding when it opens. Use Popover or Popper only for a real contextual filter or preview.
- MUI Lab: use Masonry for assets with different image proportions and Timeline for campaign review or change history. The Timeline here is MUI Lab Timeline, not the MUI X Scheduler's event timeline.
- MUI X Data Grid Community: provide a useful campaign or performance table with working row editing, a built-in quick filter or column filters, row selection, column visibility, sorting, and pagination where appropriate. Do not add Pro/Premium-only multi-filtering, pinning, grouping, or export features.
- MUI X Charts Community: use line or area for results over time, scatter for a meaningful relationship, and a compact sparkline or gauge only where it helps compare a campaign metric. Reuse axes, legends, labels, tooltips, and styling consistently. Check each chart against the current Community license before implementation. Exclude explicitly paid chart types and features.
- MUI X Tree View Community: use SimpleTreeView for a small, fixed asset-folder hierarchy and demonstrate accessible selection and expansion. RichTreeView is already used by FieldOps, so avoid repeating that exact example.
- MUI System and theming: demonstrate `sx` for one-off and responsive styling, `styled()` for a reusable themed status or metric component, and a concise `createTheme` configuration for palette, typography, spacing, breakpoints, z-index, transitions, component defaults, variants, and style overrides. Use CSS theme variables and light/dark schemes only if the appearance setting has a clear purpose for a creative workspace. Keep the preference in memory unless persistence is explicitly requested.
- Responsive behavior: use `useMediaQuery` only for a behavior that cannot be handled with CSS or responsive `sx`. Use React Icons for the normal app interface, and show a small, purposeful use of the MUI icon package so its installation and import pattern are covered.
- Other utilities: use `TextareaAutosize` for an actual caption or review note, and a MUI transition where it improves the asset preview. `Portal` is already used internally by MUI overlay components, so do not create an extra portal feature without a real need.

Do not add a server, cloud uploads, real publishing integrations, payment flows, unrelated calendar scheduling, or paid MUI X features. Do not add `NoSsr` or `InitColorSchemeScript` just to tick a catalog box: this is a Vite client-rendered app, so include those only if the architecture later has a concrete SSR or initial color-scheme requirement.

Implementation steps
--------------------
1. Copy and restructure the approved React Router starter. Keep only the app's routes, data, and UI foundations.
2. Define a small, consistent demo dataset for folders, assets, campaigns, reviews, and performance metrics. Build the shell and route structure.
3. Implement the campaign and asset workflows, including folder selection, grid and masonry views, preview, and review history.
4. Add the Community Data Grid and chart workflows with controls that actually affect the visible data. Add the MUI theme and responsive behavior without unnecessary state or dependencies.
5. Write the in-app guide from the finished source so the component, API, function, route, and source-file descriptions are accurate. Run lint and build checks.

Before using any MUI X component or feature, confirm that it is in the free Community plan. Do not implement the app until the user asks to start it. Do not deploy, commit, or push unless requested.
