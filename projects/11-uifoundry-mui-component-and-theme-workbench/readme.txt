UI Foundry - MUI Component and Theme Workbench
================================================

Project purpose
---------------
UI Foundry is an internal workbench for a small product design-system team. The team uses it to review the available Material UI building blocks, compare their important states, and keep shared patterns consistent across several apps. It addresses the problem of teams choosing components and styling them differently without a clear reference.

This is a frontend demo with fictional examples. It will not have accounts, a backend, external design-system publishing, or permanent storage. Local changes reset after refresh. The app must identify itself as a demo and must not claim that a component is covered just because its name appears in a list. Coverage needs a working example or a clear link to the project that demonstrates it.

Planned pages and workflows
---------------------------
1. Overview: show catalog coverage by component family, examples completed, items linked to other projects, and items that still need review. Counts must come from the same catalog data used by the other pages.
2. Component catalog: search and filter the official Material UI component families by category. Selecting a component updates the URL, restores and highlights that component on reload, and scrolls it into view. The detail view explains the component in plain language, shows its practical use, important states, a complete example, a working preview, and a separate official documentation link.
3. Pattern review: compare a small number of useful combinations such as a form with validation, a responsive data surface, an overlay flow, and a navigation pattern. Controls must change the preview. Link patterns already demonstrated in projects 00-10 instead of rebuilding their full product workflows here.
4. Theme workbench: preview the design tokens used by the demo and explain how MUI System and Material UI theming fit together. Show one-off `sx` styling, a reusable `styled()` component, responsive values, and a small `createTheme` configuration. Theme edits are in-memory and reset on refresh.
5. Project guide: explain the product, intended users, demo limits, catalog rules, component families, key MUI APIs, source locations, and how to use the workbench. This page also serves as the About page.

Suggested routes are `/`, `/catalog`, `/patterns`, `/theme`, and `/guide`. Keep the route set smaller if the same work can stay easy to find without a separate route.

MUI coverage to include
----------------------
- Material UI Core: use the current official catalog as the checklist for Inputs, Data display, Feedback, Surfaces, Navigation, Layout, and Utils. Before implementation, compare projects 00-10 with that checklist and mark each family as demonstrated here, demonstrated in another project with a link, or intentionally not used with a reason.
- Close practical gaps: include working examples for any free Material UI components that are still missing after that audit. Check families such as Switch, Toggle Button, Pagination, Floating Action Button, Grid variants, and the standalone utilities against the installed version instead of assuming the older catalog is complete.
- Core patterns: show controlled and uncontrolled values only when useful, plus validation, disabled, selected, loading, empty, and error states where those states exist. Do not try to show every prop combination. Explain the handful of props that drive each example and link the complete API reference.
- MUI X and Lab references: point to the relevant examples in existing projects, including Data Grid, Date and Time Pickers, Charts, Tree View, the Community Event Calendar, Masonry, and Timeline. Do not use this project to duplicate those complete workflows or include any Pro or Premium feature.
- MUI System: explain Box and layout primitives, the `sx` prop, theme-aware spacing and palette values, responsive breakpoints, typography, borders, sizing, flexbox and grid utilities, and when a reusable `styled()` component is clearer than one-off styles.
- Theme APIs: show `ThemeProvider`, `createTheme`, `useTheme`, palette, typography, spacing, breakpoints, z-index, transitions, component defaults, variants, and style overrides. Demonstrate CSS theme variables or color schemes only if they support a useful workbench appearance setting.
- Icons: use React Icons for ordinary app chrome as required by the project instructions, and show a small purposeful example of `@mui/icons-material` so its package and import use are clear.
- Utilities: explain CssBaseline, ClickAwayListener, Modal, Popover, Popper, Portal, TextareaAutosize, Transitions, and `useMediaQuery` through relevant previews or links to existing project examples. For Vite client rendering, document when `NoSsr` and `InitColorSchemeScript` apply instead of adding them without an SSR or first-paint requirement.
- Number Field and Menubar: identify these as Material UI recipes built with Base UI, not regular exports from `@mui/material`. Link to the Base UI coverage project and the current official recipes. Recheck their package and version requirements before implementation.
- Catalog accuracy: check the current docs and package versions before building. Record the documentation URL and status for each entry. Mark experimental or preview entries clearly and do not present them as stable APIs.

Keep the workbench about component selection and design consistency. Do not add a production design-token publishing service, accounts, team chat, a server, unrelated business workflows, or paid MUI X features.

Implementation steps
--------------------
1. Inspect the current official Material UI, MUI System, Lab, and MUI X Community catalogs, then audit the source and guides in projects 00-10. Create a checklist of what is already demonstrated and what remains.
2. Copy and restructure the approved React Router starter. Remove unrelated demo pages, branding, dependencies, and components while preserving the useful shared route and layout foundations.
3. Build the workbench shell and catalog data from the audit. Implement searchable categories, URL-restored selection, working previews, documentation links, and truthful coverage status.
4. Add only the missing Core examples and the theme/pattern workflows described above. Check keyboard use, readable labels, responsive layouts, dropdown scroll behavior, and dialog scroll behavior.
5. Write the in-app guide from the finished source so component, API, function, route, and source-file descriptions are accurate. Run the project's lint and build checks.

Do not implement the app until the user asks to start it. Do not deploy, commit, or push unless requested.
