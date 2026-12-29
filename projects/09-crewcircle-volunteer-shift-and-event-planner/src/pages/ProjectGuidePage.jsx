/* ProjectGuidePage.jsx - Explains CrewCircle, its workflows, and the code behind them. */
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import {
    FiBookOpen,
    FiCheckCircle,
    FiClipboard,
    FiCode,
    FiCalendar,
    FiUsers,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro.jsx";

const guideSections = [
    { id: "workflows", label: "Workflows" },
    { id: "mui-core", label: "MUI Core" },
    { id: "mui-x-base-ui", label: "MUI X and Base UI" },
    { id: "state-and-code", label: "State and source" },
    { id: "demo-limits", label: "Demo limits" },
];

const workflowCards = [
    {
        icon: FiCalendar,
        title: "Plan events and shifts",
        route: "/events",
        summary:
            "Create an event with a place and date, then add shifts with a role, start time, length, capacity, and optional notes.",
        files: "EventsPage.jsx, EventDialog.jsx, ShiftDialog.jsx",
    },
    {
        icon: FiUsers,
        title: "Maintain the volunteer roster",
        route: "/volunteers",
        summary:
            "Search people by name, email, or role. Save their preferred role, availability, weekly hours, and organizer note.",
        files: "VolunteersPage.jsx, VolunteerDialog.jsx",
    },
    {
        icon: FiClipboard,
        title: "Fill open shifts",
        route: "/assignments",
        summary:
            "Choose a shift, select one or more volunteers, and move them between available and assigned lists. " +
            "The shift cannot exceed its capacity.",
        files: "AssignmentsPage.jsx, App.jsx",
    },
    {
        icon: FiCheckCircle,
        title: "Review the whole plan",
        route: "/",
        summary:
            "See event totals, volunteer count, filled places, and the shifts that need people. " +
            "Use each action to open the related workflow.",
        files: "OverviewPage.jsx, crewUtils.js",
    },
];

const muiComponents = [
    {
        title: "App shell and layout",
        components: "ThemeProvider, CssBaseline, Box, Stack, Card, CardContent, Typography",
        files: "main.jsx, theme.js, AppShell.jsx, OverviewPage.jsx",
        explanation:
            "The shared theme keeps colors, type, and card borders consistent. " +
            "Box and Stack arrange content; cards group related information.",
    },
    {
        title: "Navigation and route content",
        components:
            "BottomNavigation, BottomNavigationAction, Accordion, AccordionSummary, AccordionDetails, Tabs, Tab",
        files: "AppShell.jsx, EventsPage.jsx",
        explanation:
            "Bottom navigation gives phone users a compact route switcher. " +
            "Event accordions reveal shift details only when needed; tabs filter upcoming, past, and all events.",
    },
    {
        title: "Actions and menus",
        components: "Button, ButtonGroup, IconButton, Menu, MenuItem",
        files: "EventsPage.jsx, VolunteersPage.jsx, AssignmentsPage.jsx",
        explanation:
            "Buttons submit forms or move to a workflow. ButtonGroup switches list density " +
            "or roster view. Event actions live in a menu instead of crowding the row.",
    },
    {
        title: "Forms and choice controls",
        components:
            "TextField, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Slider",
        files: "EventDialog.jsx, VolunteerDialog.jsx, ShiftDialog.jsx",
        explanation:
            "Text fields collect event and contact details. RadioGroup records one " +
            "availability choice. Sliders set weekly offered hours and shift length.",
    },
    {
        title: "Lists and transfer pattern",
        components: "List, ListItemButton, ListItemIcon, ListItemText, Checkbox",
        files: "AssignmentsPage.jsx",
        explanation:
            "MUI does not ship a standalone TransferList component. These list pieces form " +
            "two selectable columns, with arrow buttons moving the selected people.",
    },
    {
        title: "Status and feedback",
        components: "Badge, Chip, LinearProgress, Alert, Snackbar",
        files: "OverviewPage.jsx, EventsPage.jsx, AssignmentsPage.jsx, App.jsx",
        explanation:
            "Badges count open places, chips summarize coverage, and progress shows event fill. " +
            "Alerts or snackbars explain a saved change or a capacity limit.",
    },
    {
        title: "Overlays and responsive behavior",
        components:
            "Dialog, DialogTitle, DialogContent, DialogActions, Menu, Popover, Tooltip, useMediaQuery",
        files: "ConfirmDialog.jsx, workflow dialogs, EventsPage.jsx, AssignmentsPage.jsx",
        explanation:
            "Dialogs handle create, edit, and destructive confirmation. Popover explains " +
            "assignment moves. Dialogs, menus, and popovers disable scroll locking so they do " +
            "not hide the page scrollbar or shift its layout. useMediaQuery makes forms " +
            "full-screen on narrow phones.",
    },
    {
        title: "People and text",
        components: "Avatar",
        files: "VolunteerAvatar.jsx",
        explanation:
            "Avatar keeps each fictional portrait inline with the volunteer name and has an initials fallback when an image cannot load.",
    },
    {
        title: "Motion and navigation feedback",
        components: "Fade, Fab",
        files: "ScrollToTopButton.jsx",
        explanation:
            "A small fade reveals the shared back-to-top control after scrolling. " +
            "Reduced-motion preference switches the scroll to immediate movement.",
    },
];

const ProjectGuidePage = () => (
    <Box className="page-container guide-page">
        <PageIntro
            eyebrow="PROJECT GUIDE"
            title="How CrewCircle works"
            description={
                "A beginner-friendly tour of this volunteer planning workspace, its Material UI " +
                "building blocks, and the code that connects each screen."
            }
            icon={FiBookOpen}
        />

        <Card className="guide-introduction">
            <CardContent>
                <Typography component="h2" variant="h2">
                    A shared plan for community volunteers
                </Typography>
                <Typography>
                    CrewCircle is a planning desk for community organizers. It helps a small
                    team coordinate an event, list the shifts that need people, keep volunteer
                    availability in view, and see which roles still need coverage. The goal is
                    to replace scattered notes with one clear plan that an organizer can review
                    and update.
                </Typography>
                <Typography>
                    The demo starts with fictional events and volunteer records. You can edit
                    them to explore the workflows; changes stay in the browser's React state
                    and reset when the page refreshes.
                </Typography>
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ flexWrap: "wrap" }}
                    useFlexGap
                >
                    <Chip label="Events and shifts" />
                    <Chip label="Volunteer roster" />
                    <Chip label="Capacity-aware assignments" />
                    <Chip label="Responsive Material UI" />
                </Stack>
            </CardContent>
        </Card>

        <Card className="guide-index">
            <CardContent>
                <Typography component="h2" fontWeight={650}>
                    On this page
                </Typography>
                <div className="guide-anchor-list">
                    {guideSections.map((section) => (
                        <Button
                            key={section.id}
                            component="a"
                            href={`#${section.id}`}
                            variant="outlined"
                            size="small"
                        >
                            {section.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>

        <section className="guide-section" id="workflows">
            <div className="guide-section-heading">
                <div>
                    <Typography className="page-eyebrow">THE APP</Typography>
                    <Typography component="h2" variant="h2">
                        Main workflows
                    </Typography>
                </div>
                <Typography color="text.secondary">
                    Start with an event, define the work, and then fill its open places.
                </Typography>
            </div>
            <div className="guide-workflow-grid">
                {workflowCards.map(({ icon: Icon, title, route, summary, files }) => (
                    <Card className="guide-workflow-card" key={title}>
                        <CardContent>
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ alignItems: "center" }}
                            >
                                <Icon aria-hidden="true" />
                                <Typography component="h3" fontWeight={650}>
                                    {title}
                                </Typography>
                            </Stack>
                            <Typography color="text.secondary">{summary}</Typography>
                            <Typography className="guide-file-list">
                                Source: <code>{files}</code>
                            </Typography>
                            <Button component={NavLink} to={route} size="small">
                                Open this screen
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="guide-section" id="mui-core">
            <div className="guide-section-heading">
                <div>
                    <Typography className="page-eyebrow">COMPONENTS</Typography>
                    <Typography component="h2" variant="h2">
                        Material UI Core in the app
                    </Typography>
                </div>
                <Typography color="text.secondary">
                    Each group below appears in a real planning task.
                </Typography>
            </div>
            <div className="guide-tech-list">
                {muiComponents.map(({ title, components, files, explanation }) => (
                    <Card className="guide-tech-card" key={title}>
                        <CardContent>
                            <Typography component="h3" fontWeight={650}>
                                {title}
                            </Typography>
                            <Typography className="guide-components">
                                {components}
                            </Typography>
                            <Typography color="text.secondary">{explanation}</Typography>
                            <Typography className="guide-file-list">
                                Used in: <code>{files}</code>
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="guide-section" id="mui-x-base-ui">
            <div className="guide-section-heading">
                <div>
                    <Typography className="page-eyebrow">FREE PACKAGES</Typography>
                    <Typography component="h2" variant="h2">
                        MUI X and the Base UI number field
                    </Typography>
                </div>
            </div>
            <Card className="guide-detail-card">
                <CardContent>
                    <Typography component="h3" fontWeight={650}>
                        MUI X Date and Time Pickers Community
                    </Typography>
                    <Typography color="text.secondary">
                        The free DatePicker sets an event date in EventDialog.jsx. The free
                        DateTimePicker sets a shift start in ShiftDialog.jsx. Both use the
                        shared Day.js adapter registered in main.jsx. The project does not use
                        Pro or Premium picker features.
                    </Typography>
                    <Typography component="h3" fontWeight={650}>
                        Base UI NumberField recipe
                    </Typography>
                    <Typography color="text.secondary">
                        Material UI's Number Field recipe is composed from the separate
                        @base-ui/react package. CapacityField.jsx uses its Root, Group,
                        Decrement, Input, and Increment parts to enter a shift's required
                        volunteer count. This is a Base UI recipe styled to fit CrewCircle,
                        not an export from @mui/material.
                    </Typography>
                    <Typography className="guide-file-list">
                        Setup: <code>package.json, main.jsx, CapacityField.jsx</code>
                    </Typography>
                </CardContent>
            </Card>
        </section>

        <section className="guide-section" id="state-and-code">
            <div className="guide-section-heading">
                <div>
                    <Typography className="page-eyebrow">HOW THE PIECES CONNECT</Typography>
                    <Typography component="h2" variant="h2">
                        State, routes, and useful functions
                    </Typography>
                </div>
            </div>
            <Card className="guide-detail-card">
                <CardContent>
                    <Typography component="h3" fontWeight={650}>
                        Shared records live in App.jsx
                    </Typography>
                    <Typography color="text.secondary">
                        App owns the event and volunteer arrays with useState and passes each
                        page only the handlers it needs. saveEvent, saveShift, and saveVolunteer
                        add or update records. deleteEvent, deleteShift, and deleteVolunteer
                        remove records; deleting a person also clears their shift assignments.
                        updateShiftAssignments checks capacity before updating a shift.
                    </Typography>
                    <Typography component="h3" fontWeight={650}>
                        Pages calculate their view from that state
                    </Typography>
                    <Typography color="text.secondary">
                        OverviewPage and AssignmentsPage use useMemo for filtered or flattened
                        views. crewUtils.js contains getCoverage, getEventCoverage, getAllShifts,
                        and date-format helpers so counts and labels are calculated the same
                        way on each screen.
                    </Typography>
                    <Typography component="h3" fontWeight={650}>
                        Route links can open a specific record
                    </Typography>
                    <Typography color="text.secondary">
                        React Router provides the five routes. Event and shift actions put their
                        record IDs in the URL, so an organizer can open the right event or shift
                        directly. AppRoutes.jsx lazy-loads pages behind a pathname-keyed,
                        spinner-only Suspense boundary.
                    </Typography>
                    <Typography className="guide-file-list">
                        Shared setup: <code>App.jsx, AppRoutes.jsx, data/crewData.js, utils/crewUtils.js, theme.js</code>
                    </Typography>
                </CardContent>
            </Card>
        </section>

        <section className="guide-section" id="demo-limits">
            <div className="guide-section-heading">
                <div>
                    <Typography className="page-eyebrow">DEMO SCOPE</Typography>
                    <Typography component="h2" variant="h2">
                        What this project does and does not save
                    </Typography>
                </div>
            </div>
            <Card className="guide-detail-card">
                <CardContent>
                    <Typography color="text.secondary">
                        CrewCircle is a frontend learning demo. It has no account system,
                        backend, email or text delivery, or permanent storage. All names and
                        contact details are fictional sample data. Changes are visible in the
                        current page session and reset after refresh. A real organization would
                        need secure storage, access controls, consent, and reliable scheduling
                        before using real volunteer information.
                    </Typography>
                </CardContent>
            </Card>
        </section>

        <Card className="guide-next-step">
            <CardContent>
                <div>
                    <Typography component="h2" variant="h2">
                        Try the planning flow
                    </Typography>
                    <Typography color="text.secondary">
                        Open an event, add a shift, and see how its capacity changes when you assign people.
                    </Typography>
                </div>
                <Button component={NavLink} to="/events" variant="contained" startIcon={<FiCode aria-hidden="true" />}>
                    Explore events and shifts
                </Button>
            </CardContent>
        </Card>
    </Box>
);

export default ProjectGuidePage;
