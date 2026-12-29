// File: GuidePage.jsx
// Purpose: Explain what ClearCents does and how its workflows and code fit together.

import { Box, Paper, Typography } from "@mui/material";
import { FiBookOpen, FiCode, FiLayers, FiRepeat, FiShield } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const guideSections = [
    { id: "about", label: "About ClearCents" },
    { id: "workflows", label: "Main workflows" },
    { id: "mui", label: "Material UI" },
    { id: "react", label: "React and project structure" },
    { id: "demo-limits", label: "Demo boundaries" },
];

const GuidePage = () => (
    <>
        <PageIntro
            eyebrow="PROJECT GUIDE"
            title="How ClearCents works"
            description={
                "A beginner-friendly guide to the purpose of this app, its main " +
                "screens, and the code behind them."
            }
            icon={FiBookOpen}
        />

        <Paper className="guide-toc content-panel" elevation={0}>
            <Typography component="h2">On this page</Typography>
            <Box>
                {guideSections.map(({ id, label }) => (
                    <a
                        key={id}
                        href={"#" + id}
                        className="guide-anchor"
                        data-title={"Jump to " + label}
                    >
                        {label}
                    </a>
                ))}
            </Box>
        </Paper>

        <Box className="guide-content">
            <Paper
                component="section"
                id="about"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiRepeat aria-hidden="true" />
                    What ClearCents is and what it solves
                </Typography>
                <Typography>
                    ClearCents is a personal budget and expense tracker demo for
                    someone who wants a simple monthly view of money coming in,
                    money going out, and the limits they set for everyday
                    categories. It brings those details together so a person can
                    quickly answer: how much have I spent, where did it go, and
                    how much of my plan remains?
                </Typography>
                <Typography>
                    The app uses fictional sample entries and keeps changes in
                    browser memory. It demonstrates a clear workflow, not a real
                    finance service or a source of financial advice.
                </Typography>
                <Box className="guide-workflow-grid">
                    <Box>
                        <strong>Who it is for</strong>
                        <span>
                            People who want a straightforward monthly snapshot
                            without a large finance system.
                        </span>
                    </Box>
                    <Box>
                        <strong>The problem</strong>
                        <span>
                            Income, purchases, and category limits can be hard
                            to compare when they are written in separate places.
                        </span>
                    </Box>
                    <Box>
                        <strong>The approach</strong>
                        <span>
                            One overview connects a searchable transaction list
                            with category budgets and clear totals.
                        </span>
                    </Box>
                </Box>
            </Paper>

            <Paper
                component="section"
                id="workflows"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiLayers aria-hidden="true" />
                    Main workflows
                </Typography>
                <ol className="guide-steps">
                    <li>
                        <strong>Review the month.</strong> The Overview page
                        calculates recorded income, expenses, remaining money,
                        and category progress from the selected month.
                    </li>
                    <li>
                        <strong>Manage transactions.</strong> Search by
                        description or category, filter by type, then add, edit,
                        or remove an entry. Removal asks for confirmation.
                    </li>
                    <li>
                        <strong>Adjust category limits.</strong> The Budgets
                        page compares each category's expenses with its monthly
                        limit and lets you save a new limit.
                    </li>
                    <li>
                        <strong>Switch months.</strong> The selector in the app
                        bar changes the month used by the overview and
                        transaction list.
                    </li>
                </ol>
            </Paper>

            <Paper
                component="section"
                id="mui"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiLayers aria-hidden="true" />
                    Material UI components and interface tools
                </Typography>
                <Typography>
                    These are the MUI Core components and supporting interface
                    tools used in the actual app. The layout uses regular
                    tables and progress bars, so this project does not need
                    paid MUI X features.
                </Typography>
                <div className="guide-table-wrap">
                    <table className="guide-table">
                        <thead>
                            <tr>
                                <th>Component</th>
                                <th>Where it appears</th>
                                <th>What it does here</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>CssBaseline</code>, <code>Box</code>
                                </td>
                                <td>Entry file and app layout</td>
                                <td>
                                    Reset browser defaults and group layout
                                    areas.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Typography</code>, <code>Paper</code>
                                </td>
                                <td>Page headings, cards, and panels</td>
                                <td>
                                    Give text a clear role and put related
                                    content on a surface.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Button</code>, <code>IconButton</code>,
                                    <code>Fab</code>
                                </td>
                                <td>
                                    Page actions, table actions, and back to top
                                </td>
                                <td>
                                    Make visible actions easy to find and use.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>TextField</code>, <code>MenuItem</code>
                                </td>
                                <td>Month selector, filters, and dialogs</td>
                                <td>
                                    Collect text, dates, amounts, and selected
                                    options while keeping the page scrollbar
                                    stable when a menu opens.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Table</code> and its table parts
                                </td>
                                <td>Transactions page</td>
                                <td>
                                    Show date, description, category, type,
                                    amount, and actions in columns.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Chip</code>, <code>LinearProgress</code>
                                </td>
                                <td>Transaction type and budget cards</td>
                                <td>
                                    Make income or expense type and budget usage
                                    quick to scan.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Dialog</code> and dialog parts
                                </td>
                                <td>Add/edit forms and remove confirmation</td>
                                <td>
                                    Keep a focused task in one overlay. Scroll
                                    locking is disabled to prevent page shifting.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>Snackbar</code>, <code>Alert</code>
                                </td>
                                <td>After saving or removing</td>
                                <td>
                                    Confirm the result without navigating away.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>CircularProgress</code>
                                </td>
                                <td>Lazy route fallback</td>
                                <td>
                                    Show only a spinner while a page loads.
                                </td>
                            </tr>
                            <tr>
                                <td>React Icons</td>
                                <td>Navigation, headings, and actions</td>
                                <td>
                                    Add a consistent visual cue beside useful
                                    labels and controls.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <Typography className="guide-note">
                    Material UI Core is used. No MUI X, Pro, or Premium
                    components are needed for this app.
                </Typography>
            </Paper>

            <Paper
                component="section"
                id="react"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiCode aria-hidden="true" />
                    React functions and source map
                </Typography>
                <ul className="guide-list">
                    <li>
                        <code>createRoot</code> in <code>src/main.jsx</code>
                        mounts React in the HTML <code>#root</code> element.
                        <code>BrowserRouter</code> reads the URL, and
                        <code>CssBaseline</code> resets default browser spacing.
                    </li>
                    <li>
                        <code>App</code> in <code>src/App.jsx</code> creates one
                        shared state owner and passes the needed values to the
                        routes. There is no Context provider.
                    </li>
                    <li>
                        <code>lazy</code> and <code>Suspense</code> in
                        <code>src/AppRoutes.jsx</code> load each page when it is
                        visited. <code>useLocation</code> lets the spinner
                        boundary reset when the URL path changes.
                    </li>
                    <li>
                        <code>NavLink</code> in
                        <code>src/components/app/AppShell.jsx</code> changes
                        internal pages and marks the current sidebar item.
                    </li>
                    <li>
                        React Icons supplies the small icons used beside
                        headings, navigation labels, and buttons. The app uses
                        MUI's default component styling with local CSS, so it
                        does not add a custom theme provider.
                    </li>
                    <li>
                        Vite runs the development server and creates the
                        production build. Its settings are in
                        <code>vite.config.js</code>. Emotion is included as the
                        styling engine required by Material UI.
                    </li>
                    <li>
                        <code>useState</code> in
                        <code>src/hooks/useBudgetTrackerState.js</code> stores
                        transactions, budgets, the selected month, and save
                        messages in memory.
                    </li>
                    <li>
                        <code>useState</code> in the form dialogs keeps the
                        current form values. The back to top button uses
                        <code>useEffect</code> to listen for page scrolling and
                        removes that listener when the component leaves.
                    </li>
                    <li>
                        <code>TransactionDialog</code> collects an entry,
                        <code>BudgetDialog</code> edits a category limit, and
                        <code>ConfirmDeleteDialog</code> asks before a
                        transaction is removed.
                    </li>
                    <li>
                        The transaction page derives visible rows directly
                        from the month, search text, and selected filters.
                        Dialog forms initialize from the selected record.
                    </li>
                    <li>
                        <code>src/components/app/app.css</code> handles the
                        responsive layout, spacing, and the CSS
                        <code>::after</code> tooltips shown on links and
                        icon-only actions.
                    </li>
                    <li>
                        <code>formatCurrency</code>,
                        <code>getMonthlySummary</code>, and
                        <code>getCategorySpending</code> in
                        <code>src/utils/financeHelpers.js</code> keep repeated
                        formatting and calculations out of page markup.
                    </li>
                    <li>
                        <code>src/data/budgetSeed.js</code> contains fictional
                        sample entries. <code>src/components/app</code> holds
                        app components, and <code>src/components/ui</code>
                        holds reusable visual pieces.
                    </li>
                </ul>
            </Paper>

            <Paper
                component="section"
                id="demo-limits"
                className="guide-section content-panel"
                elevation={0}
            >
                <Typography component="h2" variant="h5">
                    <FiShield aria-hidden="true" />
                    Demo boundaries
                </Typography>
                <Typography>
                    This is a frontend only demonstration. It does not connect
                    to a bank, send payments, sign users in, or save data to a
                    server. New entries and budget edits are held in memory and
                    reset when the page is refreshed. The sample data is
                    fictional and should not be used as a personal financial
                    record.
                </Typography>
            </Paper>
        </Box>
    </>
);

export default GuidePage;
