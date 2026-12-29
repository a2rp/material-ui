Base UI - Accessible Operations Workbench
=========================================

Project purpose
---------------
Base UI is MUI's separate unstyled component library. This project is an internal operations workbench for a team that handles requests, preferences, and review tasks. It lets the team complete those tasks while using composable controls with deliberate keyboard and screen-reader behavior. The project fills the headless-component and accessibility-pattern gap that Material UI's styled components do not teach by themselves.

This is a frontend demo with fictional records. It will not have accounts, a backend, real notifications, external integrations, or permanent storage. Local changes reset after refresh. Explain that Base UI provides behavior and accessible structure while this app supplies its own CSS. Do not describe Base UI components as `@mui/material` components.

Planned pages and workflows
---------------------------
1. Overview: show open requests, items waiting for review, and recent changes. Summary cards lead to the matching workflow.
2. Requests: search and filter a small request list, open a request, update its status, and assign a demo owner. Use the list, selection, menu, and confirmation patterns only where they help this workflow.
3. Request intake and preferences: submit a request with labeled fields, a category choice, optional switches and checkboxes, and clear validation. A settings panel lets the user change a few in-memory preferences and immediately see their effect.
4. Interaction examples: use a compact reference area to demonstrate Base UI patterns that do not fit naturally into the request flow. Keep the examples grouped by forms, navigation, overlays, feedback, and disclosure. Each selected example must update the URL, restore and highlight on reload, and scroll into view.
5. Project guide: explain what Base UI is, how a headless component works, the app workflows and demo limits, the APIs and accessibility behavior used, and their source locations. This page also serves as the About page.

Suggested routes are `/`, `/requests`, `/preferences`, `/patterns`, and `/guide`. Keep the route set smaller if the workflows remain clear.

Base UI coverage to include
--------------------------
- Use the current Base UI component catalog as the checklist. Review stable component families such as Accordion, Alert Dialog, Autocomplete, Avatar, Button, Checkbox, Checkbox Group, Collapsible, Combobox, Context Menu, Dialog, Drawer, Field, Fieldset, Form, Input, Menu, Menubar, Meter, Navigation Menu, Number Field, Popover, Preview Card, Progress, Radio Group, Scroll Area, Select, Separator, Slider, Switch, Tabs, Toast, Toggle, Toggle Group, Toolbar, and Tooltip.
- Check the official catalog again before implementation. Clearly mark preview components such as Listbox, OTP Field, and Password Field according to their current status. Do not make a preview API a core workflow dependency just to increase the component count.
- Use one coherent request workflow to exercise practical form controls, selection, menus, disclosures, confirmation, and feedback. Use small pattern examples for stable components that do not belong in the request flow. A catalog entry counts as covered only when its behavior can be used in the app and its example explains the relevant API.
- Explain Base UI composition: component parts, controlled and uncontrolled state when useful, the `render` prop, state-aware `className` callbacks, `data-*` state attributes, and CSS variables where a component exposes them. Use plain CSS or CSS Modules. Do not install another component library.
- Demonstrate accessible names, labels, descriptions, form validation, keyboard navigation, focus movement and restoration, disabled states, and clear feedback. Check the current component guidance instead of applying one generic keyboard pattern to every widget.
- Review the current Base UI utility catalog, including CSP Provider, Direction Provider, `mergeProps`, and `useRender`. Include only utilities that have a clear use in this app, and explain the rest with concise examples in the project guide.
- Use `@base-ui/react` as the component package. This is distinct from the deprecated `@mui/base` package and from `@mui/material`. Confirm the current stable version and imports before implementation.
- Keep overlays simple and follow the current Base UI portal and popup guidance. Verify that opening menus and dialogs does not add a scrollbar gutter, body padding, or page shift, and that popup stacking works with the project's layout.

Keep the app focused on request handling and accessible interaction patterns. Do not add authentication, server persistence, payments, chat, email delivery, or Material UI components that hide the Base UI styling work. Use the shared project shell and footer where required by the coding instructions, while styling Base UI components with the app's own CSS.

Implementation steps
--------------------
1. Check the current official Base UI catalog, API status, accessibility guidance, and package version. Separate stable components from previews and create a coverage checklist.
2. Copy and restructure the approved React Router starter. Remove unrelated demo pages, branding, dependencies, and components while preserving the useful shared route and layout foundations.
3. Define a small fictional request dataset and build the app shell, request workflow, and in-memory preference state.
4. Add the Base UI examples that fit the request workflow, then add only the small pattern examples required to cover the remaining stable component families. Style them with readable CSS and test keyboard, focus, labels, validation, and responsive behavior.
5. Write the in-app guide from the finished source so the component parts, API, handlers, routes, and source-file descriptions are accurate. Run the project's lint and build checks.

Do not implement the app until the user asks to start it. Do not deploy, commit, or push unless requested.
