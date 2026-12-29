// File: GuidePage.jsx
// Purpose: Explain AwardPath's purpose, review workflow, actual MUI usage, and demo limitations.

import { Box, Card, CardContent, Link, Typography } from "@mui/material";
import { FiBookOpen, FiCheckCircle, FiInfo, FiLayers } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import PageHeading from "../components/ui/PageHeading.jsx";

const guideSections = [
    { id: "project-purpose", label: "Project purpose" },
    { id: "review-workflow", label: "Review workflow" },
    { id: "mui-components", label: "MUI components" },
    { id: "app-structure", label: "App structure" },
    { id: "demo-limits", label: "Demo limits" },
];

const GuidePage = () => (
    <Box className="page-stack guide-page">
        <PageHeading
            eyebrow="PROJECT GUIDE | ABOUT THIS DEMO"
            title="How AwardPath works"
            description={
                "A beginner-friendly tour of the scholarship review desk, its workflows, and the code behind it."
            }
            icon={FiBookOpen}
        />

        <Card className="guide-toc-card">
            <CardContent>
                <Typography component="h2">On this page</Typography>
                <Box className="guide-toc-links">
                    {guideSections.map(({ id, label }) => (
                        <Link href={`#${id}`} key={id} data-title={`Go to ${label}`}>
                            {label}
                        </Link>
                    ))}
                </Box>
            </CardContent>
        </Card>

        <Box className="guide-content">
            <Card className="guide-section" id="project-purpose">
                <CardContent>
                    <Box className="guide-section-title">
                        <FiInfo aria-hidden="true" />
                        <Typography component="h2">Project purpose</Typography>
                    </Box>
                    <Typography>
                        AwardPath is a scholarship office review desk for a small selection
                        committee. It brings applicant records, reviewer ownership, scores,
                        and award recommendations into one place. The app addresses the
                        everyday coordination problem of tracking who still needs a review
                        and how each decision was reached.
                    </Typography>
                    <Typography>
                        The main users are scholarship coordinators and committee reviewers.
                        A coordinator can browse applications, find the right record, and
                        assign a reviewer. A reviewer can score the same four criteria,
                        write a reason, and recommend a shortlist, an award, or a decline.
                        The overview keeps the current workload and awarded amount easy to
                        scan.
                    </Typography>
                    <Typography>
                        The sample people, schools, programs, and amounts are fictional.
                        This is a frontend workflow demonstration, not a real application
                        portal or decision system.
                    </Typography>
                </CardContent>
            </Card>

            <Card className="guide-section" id="review-workflow">
                <CardContent>
                    <Box className="guide-section-title">
                        <FiCheckCircle aria-hidden="true" />
                        <Typography component="h2">A practical review example</Typography>
                    </Box>
                    <ol className="guide-steps">
                        <li>
                            <strong>Open Applications.</strong> Search for an applicant, or
                            narrow the list by program and status.
                        </li>
                        <li>
                            <strong>Open an application.</strong> The selected record ID
                            appears in the URL, for example{" "}
                            <code>/applications?app=ap-1048</code>. Reloading that URL
                            restores the same detail dialog.
                        </li>
                        <li>
                            <strong>Choose Open review.</strong> The review page opens with
                            the same application ID in its URL.
                        </li>
                        <li>
                            <strong>Assign a reviewer and score the rubric.</strong> Give
                            each of community impact, project readiness, application
                            clarity, and program alignment a score from 1 to 5.
                        </li>
                        <li>
                            <strong>Save the recommendation.</strong> Choose shortlist,
                            award, or decline. An award also records an amount. The shared
                            overview, application list, and review queue update together.
                        </li>
                    </ol>
                    <Typography>
                        Try the example directly at{" "}
                        <Link component={NavLink} to="/applications?app=ap-1048">
                            /applications?app=ap-1048
                        </Link>
                        . Open its review, change a score, and save. The sample changes
                        are held in React state and reset when the page is refreshed.
                    </Typography>
                </CardContent>
            </Card>

            <Card className="guide-section" id="mui-components">
                <CardContent>
                    <Box className="guide-section-title">
                        <FiLayers aria-hidden="true" />
                        <Typography component="h2">Material UI components in this app</Typography>
                    </Box>
                    <Typography className="guide-intro">
                        AwardPath uses Material UI Core components for the visible
                        interface. It does not use MUI X Pro or Premium features.
                    </Typography>
                    <Box className="component-guide-list">
                        <Box>
                            <strong>Layout and reading</strong>
                            <p>
                                <code>Box</code> groups page areas and aligns content.{" "}
                                <code>Typography</code> gives headings and copy consistent
                                meaning and type styles. <code>Card</code> and{" "}
                                <code>CardContent</code> frame summary, queue, and guide
                                sections.
                            </p>
                            <span>
                                Used in <code>OverviewPage.jsx</code>,{" "}
                                <code>ApplicationsPage.jsx</code>, <code>ReviewsPage.jsx</code>,
                                and <code>GuidePage.jsx</code>.
                            </span>
                        </Box>
                        <Box>
                            <strong>Actions and feedback</strong>
                            <p>
                                <code>Button</code> starts navigation and saves a review.{" "}
                                <code>IconButton</code> makes the compact row action clear.{" "}
                                <code>Chip</code> displays the application status.{" "}
                                <code>LinearProgress</code> compares application counts
                                across programs.
                            </p>
                            <span>
                                Shared status styling lives in{" "}
                                <code>src/components/ui/StatusChip.jsx</code>.
                            </span>
                        </Box>
                        <Box>
                            <strong>Tables and search</strong>
                            <p>
                                <code>Table</code>, <code>TableHead</code>,{" "}
                                <code>TableBody</code>, <code>TableRow</code>, and{" "}
                                <code>TableCell</code> organize catalog and review records.{" "}
                                <code>TextField</code> supplies search and numeric rubric
                                fields. <code>FormControl</code>, <code>InputLabel</code>,{" "}
                                <code>Select</code>, and <code>MenuItem</code> create labeled
                                filters and reviewer choices.
                            </p>
                            <span>
                                Dropdowns set <code>disableScrollLock</code> through{" "}
                                the <code>MenuProps</code> prop on each MUI{" "}
                                <code>Select</code> so opening a menu
                                does not hide the page scrollbar.
                            </span>
                        </Box>
                        <Box>
                            <strong>Dialogs and route loading</strong>
                            <p>
                                <code>Dialog</code>, <code>DialogTitle</code>,{" "}
                                <code>DialogContent</code>, and{" "}
                                <code>DialogActions</code>{" "}
                                hold application and review details.
                                <code>disableScrollLock</code> and{" "}
                                <code>transitionDuration=&#123;0&#125;</code> avoid scrollbar
                                hiding and close-time layout shifts.{" "}
                                <code>CircularProgress</code> is the small lazy-route
                                fallback.
                            </p>
                            <span>
                                Dialogs are in{" "}
                                <code>src/components/app/ApplicationDialog.jsx</code> and{" "}
                                <code>ReviewDialog.jsx</code>.
                            </span>
                        </Box>
                        <Box>
                            <strong>Global browser defaults</strong>
                            <p>
                                <code>CssBaseline</code> is mounted once in{" "}
                                <code>src/main.jsx</code>. It normalizes browser defaults
                                so the same Material UI controls start from a consistent
                                base.
                            </p>
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Card className="guide-section" id="app-structure">
                <CardContent>
                    <Box className="guide-section-title">
                        <FiBookOpen aria-hidden="true" />
                        <Typography component="h2">How the app is put together</Typography>
                    </Box>
                    <Box className="guide-concepts">
                        <Box>
                            <Typography component="h3">Routes</Typography>
                            <Typography>
                                <code>src/AppRoutes.jsx</code> lazy-loads Overview,{" "}
                                Applications, Reviews, and Project guide. The Suspense
                                boundary is keyed by the current pathname so its small
                                spinner resets when a route changes. <code>NavLink</code>{" "}
                                marks the current workspace section.
                            </Typography>
                        </Box>
                        <Box>
                            <Typography component="h3">Shared state</Typography>
                            <Typography>
                                <code>src/App.jsx</code> owns the application array with{" "}
                                <code>useState</code>. Its <code>updateApplication</code>{" "}
                                function updates only the matching record. Review changes
                                then appear on all routes without Context or browser
                                storage.
                            </Typography>
                        </Box>
                        <Box>
                            <Typography component="h3">URL filters and selection</Typography>
                            <Typography>
                                The catalog and review queue use React Router's{" "}
                                <code>useSearchParams</code>. Search text, filter choices,
                                and the selected <code>app</code> ID can be copied or
                                restored by refreshing. <code>filterApplications</code> in{" "}
                                <code>src/utils/filterApplications.js</code> performs the
                                matching, and each page scrolls the selected row into view.
                            </Typography>
                        </Box>
                        <Box>
                            <Typography component="h3">Derived values and formatting</Typography>
                            <Typography>
                                <code>useMemo</code> keeps filtered results derived from{" "}
                                the current records and URL values.{" "}
                                <code>getAverageScore</code>, <code>formatCurrency</code>,
                                and <code>formatDate</code> in{" "}
                                <code>src/utils/formatters.js</code> keep calculations and
                                display formats consistent.
                            </Typography>
                        </Box>
                        <Box>
                            <Typography component="h3">Responsive shell</Typography>
                            <Typography>
                                <code>src/components/app/AppShell.jsx</code> provides a{" "}
                                fixed desktop sidebar, compact mobile navigation, and
                                footer. The mobile navigation overlays the page without
                                locking body scroll. The shared Back to top button is in{" "}
                                <code>src/components/ui/ScrollToTopButton.jsx</code>.
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Card className="guide-section" id="demo-limits">
                <CardContent>
                    <Box className="guide-section-title">
                        <FiInfo aria-hidden="true" />
                        <Typography component="h2">What this demo does and does not store</Typography>
                    </Box>
                    <Typography>
                        The sample list and review decisions live only in browser memory.
                        Refreshing resets them. There is no backend, sign-in, file upload,
                        real applicant data, email, payment, or production award approval.
                        A real scholarship service would need secure identity checks, a
                        protected database, a documented privacy policy, audit history,
                        and an approved decision process.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    </Box>
);

export default GuidePage;
