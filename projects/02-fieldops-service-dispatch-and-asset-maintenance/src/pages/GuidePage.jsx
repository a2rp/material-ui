/* GuidePage.jsx - Documents the FieldOps workflows and every MUI feature used in the app. */
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { FiBookOpen } from "react-icons/fi";
import PageIntro from "../components/ui/PageIntro.jsx";

// Keep the workflow notes tied to the real route names and actions in the app.
const workflows = [
    { title: "Overview", route: "/", purpose: "See active work, urgent jobs, completed work, and a short list of the next service visits.", tryIt: "Use Open dispatch to move from the summary to the technician schedule." },
    { title: "Dispatch", route: "/dispatch", purpose: "Coordinate visits by date and technician in a day, week, month, or agenda view.", tryIt: "Drag a visit to change its time, resize it to change its length, or select it to edit the work order." },
    { title: "Work orders", route: "/work-orders", purpose: "Search and filter maintenance jobs, then create, edit, or remove a work order.", tryIt: "Search by job, site, equipment, or technician. Use the status menu to narrow the list." },
    { title: "Sites and assets", route: "/assets", purpose: "Browse sites and equipment in a tree and see details and related maintenance history.", tryIt: "Expand a location and select a site or asset to update the detail panel." },
];

// Each MUI entry names where the component appears and describes its role here.
const muiGroups = [
    {
        title: "App frame, layout, and text",
        items: [
            ["CssBaseline", "main.jsx", "Applies MUI's browser baseline once so page and element defaults are consistent."],
            ["Box", "AppShell.jsx, PageIntro.jsx, and route pages", "Groups page sections and provides simple layout containers without adding unnecessary wrapper components."],
            ["Stack", "AppShell.jsx, PageIntro.jsx, OverviewPage.jsx, AssetsPage.jsx, and WorkOrderDialog.jsx", "Arranges related controls and content in rows or columns with consistent spacing. Responsive direction changes keep controls readable on small screens."],
            ["Grid", "OverviewPage.jsx", "Lays out the three overview metric cards. Its xs and sm sizes let cards stack on narrow screens and sit in columns on wider screens."],
            ["Typography", "PageIntro.jsx and all route pages", "Gives headings, descriptions, labels, and supporting text clear visual variants and semantic HTML elements."],
            ["Card", "OverviewPage.jsx, DispatchPage.jsx, WorkOrdersPage.jsx, AssetsPage.jsx, and GuidePage.jsx", "Creates a contained surface for metrics, the calendar, lists, asset details, and guide sections so related information reads as one unit."],
            ["CardContent", "Inside the cards on overview, dispatch, work orders, assets, and guide pages", "Provides consistent inner spacing for each card's heading, controls, and details."],
            ["Divider", "AssetsPage.jsx", "Separates the location tree introduction from the tree and divides asset details into readable groups."],
            ["sx styling prop", "PageIntro.jsx and route pages", "Adds small component-level styles and responsive values where a one-off MUI adjustment is clearer than a new CSS rule."],
        ],
    },
    {
        title: "Actions, status, and feedback",
        items: [
            ["Button", "OverviewPage.jsx, DispatchPage.jsx, WorkOrderDialog.jsx, NotFoundPage.jsx, and GuidePage.jsx", "Starts a work order, saves or cancels a form, opens another workflow, and jumps to a guide section. Visible labels make each main action clear."],
            ["IconButton", "WorkOrdersPage.jsx and ScrollToTopButton.jsx", "Keeps edit and delete actions compact in work-order rows and provides the floating Back to top control after the page is scrolled. Each icon-only button has an accessible name."],
            ["Chip", "StatusChip.jsx, OverviewPage.jsx, and GuidePage.jsx", "Displays work-order status and priority, plus a short list of the app's technologies. StatusChip chooses a color based on the value."],
            ["Alert", "DispatchPage.jsx and WorkOrdersPage.jsx", "Confirms successful schedule or work-order changes and can be dismissed without leaving the current screen."],
            ["CircularProgress", "LoadingSpinner.jsx", "Shows the spinner-only fallback while a lazy-loaded route is being prepared."],
        ],
    },
    {
        title: "Search, forms, and dialogs",
        items: [
            ["TextField", "WorkOrdersPage.jsx and WorkOrderDialog.jsx", "Collects work-order details and provides the searchable work-order field. The form uses a native date and time input through type=datetime-local."],
            ["InputAdornment", "WorkOrdersPage.jsx", "Places the search icon inside the work-order search field without mixing it into the typed value."],
            ["MenuItem", "WorkOrdersPage.jsx and WorkOrderDialog.jsx", "Provides selectable work-order status, technician, and priority options inside select TextFields."],
            ["Dialog", "WorkOrderDialog.jsx and WorkOrdersPage.jsx", "Keeps create, edit, and delete confirmation tasks above the current page, with a clear way to cancel or save."],
            ["DialogTitle", "WorkOrderDialog.jsx and WorkOrdersPage.jsx", "Names the current task at the top of the work-order form or delete confirmation."],
            ["DialogContent", "WorkOrderDialog.jsx", "Holds the work-order fields in a dedicated, scrollable content area."],
            ["DialogActions", "WorkOrderDialog.jsx and WorkOrdersPage.jsx", "Groups the save, cancel, and confirm buttons at the bottom of each dialog."],
        ],
    },
    {
        title: "Work-order table",
        items: [
            ["TableContainer", "WorkOrdersPage.jsx", "Holds the work-order table and provides a boundary for its responsive layout and action tooltips."],
            ["Table", "WorkOrdersPage.jsx", "Creates the work-order table structure with MUI Core instead of requiring a paid data-grid package."],
            ["TableHead", "WorkOrdersPage.jsx", "Shows the column names once above the list so people can scan the table."],
            ["TableBody", "WorkOrdersPage.jsx", "Contains the current filtered work orders and the empty-results message."],
            ["TableRow", "WorkOrdersPage.jsx", "Keeps one work order's values together. On small screens, CSS changes the row into a labeled card."],
            ["TableCell", "WorkOrdersPage.jsx", "Places each job value under its matching heading and provides labels for the small-screen card layout."],
        ],
    },
];

// MUI X entries focus on the two interactive Community features in this project.
const muiXFeatures = [
    { title: "EventCalendar", packageName: "@mui/x-scheduler", location: "Dispatch page", details: "The calendar displays work orders as events and technicians as resources. Day, week, month, and agenda views help dispatchers scan different time ranges. Dragging or resizing an event updates the shared work-order dates, and moving it between resource lanes updates its technician. Selecting or creating an event opens the app's own work-order dialog." },
    { title: "RichTreeView", packageName: "@mui/x-tree-view", location: "Sites and assets page", details: "The tree displays nested sites and equipment. The page controls the selected item, then uses that selection to show the matching location details and maintenance history." },
];

// These app-level tools explain how the MUI screens share data and navigation.
const otherTech = [
    ["React state", "App.jsx owns the work-order list. Pages receive the records and the actions they need, so edits appear in the schedule, overview, and register together. Demo changes stay in memory and reset after a full reload."],
    ["React Router", "BrowserRouter provides app routes. NavLink builds the sidebar and page navigation, and AppRoutes lazy-loads each route inside a keyed Suspense boundary."],
    ["React Icons", "Feather-style React Icons supply the visible navigation, heading, search, and action symbols. MUI's icon package is not used by the interface."],
    ["CSS and responsive layout", "index.css handles shared colors, hover tooltips, and small-screen table layout. MUI Grid, Stack, and sx handle component layout where that is simpler."],
];

const GuidePage = () => (
    <Box>
        <PageIntro eyebrow="PROJECT GUIDE" title="FieldOps project guide" description="Learn what this workspace does, how to try its workflows, and where the MUI features appear." icon={FiBookOpen} />

        <Card className="section-card guide-intro" id="about-fieldops">
            <CardContent>
                <Typography variant="h5">A service dispatch and asset maintenance workspace</Typography>
                <Typography className="guide-copy">FieldOps helps a facilities team plan technician visits, maintain equipment, and keep work orders easy to review. This is a frontend demo. Its example changes are held in React state and reset after a full page reload.</Typography>
                <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: "wrap" }}>
                    <Chip label="React" /><Chip label="Material UI Core" /><Chip label="MUI X Community" /><Chip label="React Router" /><Chip label="React Icons" />
                </Stack>
            </CardContent>
        </Card>

        {/* These anchor buttons jump to sections of this guide without changing routes. */}
        <Card className="section-card guide-toc">
            <CardContent>
                <Typography variant="h6">On this page</Typography>
                <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1, mt: 1.5, "& > *": { flex: "0 0 auto" } }}>
                    <Button component="a" href="#workflows" variant="outlined" size="small">Workflows</Button>
                    <Button component="a" href="#mui-core" variant="outlined" size="small">MUI Core</Button>
                    <Button component="a" href="#mui-x" variant="outlined" size="small">MUI X</Button>
                    <Button component="a" href="#app-structure" variant="outlined" size="small">App structure</Button>
                    <Button component="a" href="#packages" variant="outlined" size="small">Packages and limits</Button>
                </Stack>
            </CardContent>
        </Card>

        <Box component="section" id="workflows" className="guide-section">
            <Typography component="h2" variant="h5" className="guide-section-title">How to use the app</Typography>
            <Stack spacing={1.5}>
                {workflows.map((workflow) => <Card className="section-card guide-topic-card" key={workflow.route}>
                    <CardContent>
                        <Typography component="h3" variant="h6">{workflow.title}</Typography>
                        <Typography className="guide-parts">Route: {workflow.route}</Typography>
                        <Typography className="guide-copy"><strong>What it is for:</strong> {workflow.purpose}</Typography>
                        <Typography className="guide-copy"><strong>Try this:</strong> {workflow.tryIt}</Typography>
                    </CardContent>
                </Card>)}
            </Stack>
        </Box>

        <Box component="section" id="mui-core" className="guide-section">
            <Typography component="h2" variant="h5" className="guide-section-title">Material UI Core used in the app</Typography>
            <Typography className="guide-copy guide-lead">These are the MUI Core components and styling tools used by the current screens. Each entry explains its job here, rather than repeating the full component API reference.</Typography>
            <Stack spacing={1.5}>
                {muiGroups.map((group) => <Card className="section-card guide-topic-card" key={group.title}>
                    <CardContent>
                        <Typography component="h3" variant="h6">{group.title}</Typography>
                        <Stack spacing={1} sx={{ mt: 1.5 }}>
                            {group.items.map(([name, location, details]) => <Box className="guide-component-row" key={name}>
                                <Typography component="h4" className="guide-component-name">{name}</Typography>
                                <Typography className="guide-parts">Where: {location}</Typography>
                                <Typography className="guide-copy">{details}</Typography>
                            </Box>)}
                        </Stack>
                    </CardContent>
                </Card>)}
            </Stack>
        </Box>

        <Box component="section" id="mui-x" className="guide-section">
            <Typography component="h2" variant="h5" className="guide-section-title">MUI X Community features</Typography>
            <Stack spacing={1.5}>
                {muiXFeatures.map((feature) => <Card className="section-card guide-topic-card" key={feature.title}>
                    <CardContent>
                        <Typography component="h3" variant="h6">{feature.title}</Typography>
                        <Typography className="guide-parts">Package: {feature.packageName} · Where: {feature.location}</Typography>
                        <Typography className="guide-copy">{feature.details}</Typography>
                    </CardContent>
                </Card>)}
            </Stack>
        </Box>

        <Box component="section" id="app-structure" className="guide-section">
            <Typography component="h2" variant="h5" className="guide-section-title">How the app is put together</Typography>
            <Stack spacing={1.5}>
                {otherTech.map(([name, details]) => <Card className="section-card guide-topic-card" key={name}>
                    <CardContent>
                        <Typography component="h3" variant="h6">{name}</Typography>
                        <Typography className="guide-copy">{details}</Typography>
                    </CardContent>
                </Card>)}
            </Stack>
        </Box>

        <Box component="section" id="packages" className="guide-section">
            <Card className="license-note"><CardContent>
                <Typography component="h2" variant="h6">Packages and demo limits</Typography>
                <Typography className="guide-copy">The app uses MUI Core plus the Community MUI X Scheduler and Tree View packages. The Scheduler package is currently a beta, so its API may change between releases. No Pro or Premium MUI X features are used. MUI's default theme is in use; the app does not add a custom ThemeProvider.</Typography>
            </CardContent></Card>
        </Box>
    </Box>
);

export default GuidePage;
