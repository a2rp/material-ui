// File: GuidePage.jsx
// Purpose: Explain Shelfwise's workflows, MUI components, React functions, and project structure.

import { Box, Paper, Typography } from "@mui/material";
import { FiBookOpen, FiCode, FiLayers, FiRepeat, FiShield } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const sections = [
    { id: "workflows", label: "Workflows" },
    { id: "mui-components", label: "MUI components" },
    { id: "react-routing", label: "React and routing" },
    { id: "state", label: "State and actions" },
    { id: "project-map", label: "Project map" },
    { id: "demo-limits", label: "Demo boundaries" },
];

const GuidePage = () => (
    <>
        <PageIntro
            eyebrow="ABOUT THIS PROJECT"
            title="How Shelfwise works"
            description="Learn what this library desk is for, how it keeps lending work together, and which code powers each screen."
            icon={FiBookOpen}
        />

        <Paper className="guide-toc content-panel" elevation={0}>
            <Typography component="h2">On this page</Typography>
            <Box>
                {sections.map(({ id, label }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        className="guide-anchor"
                        data-title={`Jump to ${label}`}
                    >
                        {label}
                    </a>
                ))}
            </Box>
        </Paper>

        <Box className="guide-content">
            <Paper
                component="section"
                id="workflows"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiRepeat aria-hidden="true" /> What Shelfwise is and what it solves
                </Typography>
                <Typography>
                    Shelfwise is a frontend demo of the everyday work at a small library desk. It
                    brings the catalog, copy availability, patron loans, due dates, renewals, and
                    returns into one place. This addresses the coordination problem of checking
                    separate lists to find a title, see who has it, or confirm when it is due. The
                    fictional sample records let you try that workflow without a backend or real
                    patron data.
                </Typography>
                <Box className="guide-workflow-grid">
                    <Box>
                        <strong>1. Find a title</strong>
                        <span>
                            Search by title, author, or subject, then filter by category and
                            availability.
                        </span>
                    </Box>
                    <Box>
                        <strong>2. Check it out</strong>
                        <span>
                            Pick an available copy, a patron, and a 7, 14, or 21 day loan period.
                        </span>
                    </Box>
                    <Box>
                        <strong>3. Manage the loan</strong>
                        <span>
                            Review due dates, renew an active loan for seven days, or confirm its
                            return.
                        </span>
                    </Box>
                </Box>
            </Paper>

            <Paper
                component="section"
                id="mui-components"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiLayers aria-hidden="true" /> Material UI components used
                </Typography>
                <Typography>
                    The app uses MUI Core components for layout, forms, feedback, and the lending
                    dialogs. React Icons provides the small illustrations beside headings and
                    actions.
                </Typography>
                <div className="guide-table-wrap">
                    <table className="guide-table">
                        <thead>
                            <tr>
                                <th>Component</th>
                                <th>Where it appears</th>
                                <th>Why it is used</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>CssBaseline</code>, <code>Box</code>, <code>Paper</code>
                                </td>
                                <td>Entry point, app shell, cards, and page panels</td>
                                <td>
                                    Reset browser defaults and provide dependable layout surfaces.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Typography</code>, <code>Button</code>
                                </td>
                                <td>All page titles, explanations, and actions</td>
                                <td>Keep text roles and interactive controls consistent.</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>TextField</code>, <code>InputAdornment</code>,{" "}
                                    <code>MenuItem</code>
                                </td>
                                <td>Catalog and loan search, category, and checkout form</td>
                                <td>
                                    Collect input, show a search icon, and list the available
                                    choices.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>ToggleButtonGroup</code>, <code>ToggleButton</code>
                                </td>
                                <td>Catalog availability and grid/list controls</td>
                                <td>Let staff choose one visible filter or layout at a time.</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Tabs</code>, <code>Tab</code>
                                </td>
                                <td>Loans page status filter</td>
                                <td>Switch between all, active, past-due, and returned loans.</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Chip</code>
                                </td>
                                <td>Book availability and loan status</td>
                                <td>Make status easy to scan without opening a record.</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Dialog</code> and its title, content, and actions
                                </td>
                                <td>Book details, checkout, and return confirmation</td>
                                <td>
                                    Keep focused tasks together and request confirmation before a
                                    return.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Snackbar</code>, <code>Alert</code>
                                </td>
                                <td>After checkout, renewal, and return actions</td>
                                <td>Confirm a change without moving the reader to another page.</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>CircularProgress</code>, <code>Fab</code>
                                </td>
                                <td>Route loading and back-to-top control</td>
                                <td>Show loading feedback and a quick long-page shortcut.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <Typography className="guide-note">
                    No MUI X Pro or Premium features are included. The catalog uses a responsive
                    card layout, so no paid data grid is needed.
                </Typography>
            </Paper>

            <Paper
                component="section"
                id="react-routing"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiCode aria-hidden="true" /> React and routing pieces
                </Typography>
                <ul className="guide-list">
                    <li>
                        <code>createRoot</code> in <code>src/main.jsx</code> mounts React inside the
                        page's <code>#root</code> element.
                    </li>
                    <li>
                        <code>BrowserRouter</code>, <code>Routes</code>, and <code>Route</code> in{" "}
                        <code>src/AppRoutes.jsx</code> map the URL to a page. Internal sidebar and
                        page navigation use <code>NavLink</code>.
                    </li>
                    <li>
                        <code>lazy</code> and <code>Suspense</code> load each route page only when
                        it is needed. The small spinner is the loading fallback.
                    </li>
                    <li>
                        <code>useLocation</code> keys the loading boundary to the current path, and{" "}
                        <code>useEffect</code> returns a new route to the top of the page.
                    </li>
                    <li>
                        <code>useSearchParams</code> on the Loans page stores its selected status
                        filter in the URL, for example <code>/loans?status=overdue</code>.
                    </li>
                    <li>
                        Arrow functions are used for React components and event handlers, matching
                        the project's code style.
                    </li>
                </ul>
            </Paper>

            <Paper
                component="section"
                id="state"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiRepeat aria-hidden="true" /> How the data changes
                </Typography>
                <Typography>
                    <code>src/hooks/useLibraryDeskState.js</code> is the one shared state owner. It
                    starts with the sample catalog and loans from{" "}
                    <code>src/data/librarySeed.js</code>, then passes the needed data and action
                    functions down through props.
                </Typography>
                <ul className="guide-list">
                    <li>
                        <code>useState</code> stores the current loans and the latest confirmation
                        message in memory.
                    </li>
                    <li>
                        Each screen combines small sample lists when it needs a complete book or
                        loan row. Availability is derived from active loans, rather than stored as a
                        second value.
                    </li>
                    <li>
                        <code>checkoutBook</code> adds a loan only when the book is available.{" "}
                        <code>renewLoan</code> adds seven days. <code>returnBook</code> marks a loan
                        returned and records the return date.
                    </li>
                    <li>
                        <code>useState</code> in each page keeps search, filter, and dialog state
                        close to the screen that uses it. The checkout form mounts only while its
                        dialog is open, so each new checkout starts with clean choices.
                    </li>
                </ul>
            </Paper>

            <Paper
                component="section"
                id="project-map"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiLayers aria-hidden="true" /> Where things live
                </Typography>
                <Box className="file-map">
                    <div>
                        <code>src/App.jsx</code>
                        <span>Connects the shared state, shell, and routes.</span>
                    </div>
                    <div>
                        <code>src/AppRoutes.jsx</code>
                        <span>Defines lazy routes and the not-found page.</span>
                    </div>
                    <div>
                        <code>src/components/app/</code>
                        <span>App-specific shell, footer, and lending dialogs.</span>
                    </div>
                    <div>
                        <code>src/components/ui/</code>
                        <span>
                            Reusable page heading, cover, status, loading, and empty-state pieces.
                        </span>
                    </div>
                    <div>
                        <code>src/pages/</code>
                        <span>Overview, catalog, loans, guide, and not-found screens.</span>
                    </div>
                    <div>
                        <code>src/data/</code> and <code>src/hooks/</code>
                        <span>Demo records and the shared state hook.</span>
                    </div>
                </Box>
            </Paper>

            <Paper
                component="section"
                id="demo-limits"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiShield aria-hidden="true" /> What this demo does not include
                </Typography>
                <Typography>
                    The sample records are fictional and live only in the current browser session.
                    There is no backend, account sign-in, saved database, or real inventory
                    connection. Refreshing the page restores the original sample data. This keeps
                    the project focused on the frontend workflows and MUI components it is meant to
                    demonstrate.
                </Typography>
            </Paper>
        </Box>
    </>
);

export default GuidePage;
