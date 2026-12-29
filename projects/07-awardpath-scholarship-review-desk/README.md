# 07 - AwardPath Scholarship Review Desk

AwardPath is a scholarship office review desk demo for coordinators and selection committee reviewers. It brings application records, reviewer assignments, rubric scores, and award recommendations into one clear workflow. The screens help a small committee see what still needs attention and keep a reason attached to each recommendation.

All people, schools, programs, and amounts are fictional. This is a frontend workflow demonstration. It does not make real award decisions or store data after refresh.

- **Live site URL:** [https://07-awardpath-scholarship-review-des.vercel.app](https://07-awardpath-scholarship-review-des.vercel.app)
- **Project folder URI:** [projects/07-awardpath-scholarship-review-desk/](./)
- **Project README URI:** [projects/07-awardpath-scholarship-review-desk/README.md](README.md)
- **Source code:** [Browse the source on GitHub](https://github.com/a2rp/material-ui/tree/main/projects/07-awardpath-scholarship-review-desk)

## Routes and workflows

| Route | What it demonstrates |
| --- | --- |
| `/` | Scholarship cycle overview, review workload, award amount, and applications by program |
| `/applications` | Searchable application catalog with program and status filters |
| `/reviews` | Review queue, reviewer assignment, four-part rubric, notes, and recommendations |
| `/guide` | In-app project overview and beginner-friendly explanation of the workflow and code |

The Applications page searches applicant names, email addresses, programs, schools, and reviewers. Program and status filters are stored in the URL. Opening an application adds its ID to the URL, for example `/applications?app=ap-1048`, so reloading the page restores the same detail dialog. From that dialog, open its review, select a reviewer, score the four criteria from 1 to 5, add notes, and save a shortlist, award, or decline recommendation. An award also records its amount. The overview, catalog, and queue read from the same in-memory React state.

## Features

- Overview cards for application volume, reviews to do, shortlist count, and awarded amount.
- Program workload bars and a short queue of applications that need attention.
- Search and URL-backed filters for the application catalog.
- Application details with program, school, submission date, requested amount, academic standing, and applicant statement.
- URL-restorable review dialogs with reviewer assignment, four rubric scores, notes, and recommendation.
- Shared status changes across all routes while the page remains open.
- Fixed desktop navigation, compact mobile navigation, accessible action labels, and a Back to top button on long pages.
- Dialogs and dropdown menus keep the page scrollbar in place while opening.

## Project guide

The in-app Project guide explains what AwardPath is for, the example review workflow, the exact Material UI components and React functions used, the source paths where they appear, and the limits of this demo. It describes `Box`, `Typography`, `Card`, `Button`, `IconButton`, `Chip`, `LinearProgress`, `Table`, `TextField`, `Select`, `Dialog`, `CssBaseline`, React state and memoization, and React Router URL parameters in context.

## Technology

- React 19 and Vite
- Material UI Core with Emotion
- React Router for the Overview, Applications, Reviews, and Project guide routes
- React Icons for navigation, headings, and actions
- Plain CSS for the responsive workspace layout and tooltips

Only free Material UI Core components are used. No MUI X Pro or Premium components are included.

## Screenshots

### Overview

The cycle summary shows the application count, review workload, shortlist, and recorded award amount.

![AwardPath scholarship cycle overview](screenshots/01-overview.png)

### Applications

Search and filter the application catalog, then open a record for its full details.

![AwardPath application catalog](screenshots/02-applications.png)

### Application details

The details dialog keeps the selected applicant and award information together with a link into review.

![AwardPath application details dialog](screenshots/03-application-details.png)

### Reviews

The review queue can show completed decisions and keeps the selected view in the URL.

![AwardPath completed review queue](screenshots/04-reviews.png)

### Review dialog

Assign a reviewer, score four criteria, and save a shortlist, award, or decline recommendation.

![AwardPath review dialog](screenshots/05-review-dialog.png)

### Project guide

The guide introduces the app, demonstrates the review workflow, and explains its demo limits.

![AwardPath project guide](screenshots/06-project-guide.png)

### Mobile overview

At a narrow viewport, the navigation, summary cards, and review queue adapt to the screen.

![AwardPath mobile overview](screenshots/07-mobile-overview.png)

## Run locally

From this project folder:

```bash
npm install
npm run dev
```

The terminal prints the local address. To check the production bundle and lint rules, run:

```bash
npm run lint
npm run build
```

## Demo data and deployment

Review changes are held in React state and reset on refresh. There is no backend, authentication, persistence, or real applicant data.

- The stable production URL is public under Vercel Standard Protection. Preview deployments and unique deployment URLs remain protected. The production page and shared social preview image returned HTTP 200 without authentication.

## Project paths
