# Workloom - Team Workspace and Operations Console

Workloom is a small team operations app for keeping a workspace directory, role access, recent changes, and basic preferences together. It demonstrates Material UI in a practical workflow rather than as a component gallery. Sample data and edits stay in memory for the current session and reset when the page reloads.

- **Live site URL:** [https://00-material-ui-team-workspace-conso.vercel.app](https://00-material-ui-team-workspace-conso.vercel.app)
- **Project folder URI:** [projects/00-material-ui-team-workspace-console/](./)
- **Project README URI:** [projects/00-material-ui-team-workspace-console/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/00-material-ui-team-workspace-console)

## Routes

- `/overview` - workspace summary, membership counts, and recent activity.
- `/team` - search, filter, sort, paginate, invite, edit, and remove members.
- `/roles` - review and change role permissions in a matrix.
- `/activity` - search and filter the local workspace change history.
- `/settings` - edit workspace profile, invitation preference, and digest preference.
- `/guide` - learn what Workloom is and which Material UI patterns each route demonstrates.

## Working features

- Responsive navigation with a desktop sidebar and mobile drawer.
- In-memory sample workspace data and session-only edits.
- Form validation for member invitations and workspace profile changes.
- Member status, team, and role controls.
- Permission changes and workspace edits appear in the activity history.
- Empty states, feedback messages, and accessible labels for interactive controls.
- A project guide mapping real workspace flows to the Material UI patterns they use.
- One light theme, built with React, Material UI Core, and React Icons.

This is a frontend demonstration. It has no authentication, server, invitation delivery, email service, or real authorization enforcement. MUI X and Lab packages are not required by this project.

## Screenshots

All captures use the same light theme. The root [screenshot.png](screenshot.png) shows the workspace overview.

| Page or workflow | Preview |
| --- | --- |
| Workspace overview | ![Workloom workspace overview](screenshots/light/01-overview.png) |
| Team directory | ![Workloom team directory](screenshots/light/02-team.png) |
| Roles and permissions | ![Workloom roles and permissions](screenshots/light/03-roles.png) |
| Activity history | ![Workloom activity history](screenshots/light/04-activity.png) |
| Workspace settings | ![Workloom workspace settings](screenshots/light/05-settings.png) |
| Project guide | ![Workloom project guide](screenshots/light/06-project-guide.png) |
| Team directory on mobile | ![Workloom team directory on a mobile screen](screenshots/mobile/07-team-mobile.png) |
| Invite member form | ![Workloom invite member dialog](screenshots/light/08-invite-dialog.png) |
| Remove member confirmation | ![Workloom remove member confirmation](screenshots/light/09-remove-confirmation.png) |
| Mobile navigation | ![Workloom mobile navigation drawer](screenshots/mobile/10-mobile-navigation.png) |

## Vercel routing

`vercel.json` rewrites incoming paths to `index.html`. This lets the React app's router load routes such as `/team` when someone opens or refreshes them directly.

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## Main structure

```text
src/
  AppRoutes.jsx        Lazy-loaded route definitions
  components/
    app/               App shell, sidebar, footer, member dialog, and route-aware document title
    ui/                Reusable headings, text, page sections, panels, buttons, search, spinner, and image components
  data/                Seed workspace data
  pages/               OverviewPage.jsx, TeamPage.jsx, RolesPage.jsx, ActivityPage.jsx, SettingsPage.jsx, ProjectGuidePage.jsx, NotFoundPage.jsx
  hooks/               App-owned in-memory workspace state hook passed to routes as props
  config.js            Product identity and routes
```

## Live deployment
