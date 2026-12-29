// GuidePage.jsx
// Use: Explain VenueFlow's workflows, UI components, React behavior, and project structure.
import { Box, Chip, Stack, Typography } from "@mui/material";
import { FiBookOpen, FiCalendar, FiCheckCircle, FiCpu, FiLayers, FiUsers } from "react-icons/fi";

import ContentPanel from "../components/ui/ContentPanel.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";

const guideSections = [
    { id: "workflows", label: "Workflows" },
    { id: "mui-components", label: "MUI components" },
    { id: "react-functions", label: "React and functions" },
    { id: "app-structure", label: "App structure" },
    { id: "tech-stack", label: "Tech stack" },
];

const muiNotes = [
    {
        name: "CssBaseline",
        where: "main.jsx, before the app pages are rendered.",
        what: "Applies MUI's basic browser-style reset so common elements begin with consistent defaults.",
        why: "The app can use one global baseline without adding a custom ThemeProvider or theme object.",
    },
    {
        name: "Box, Paper, Stack, Typography, and Breadcrumbs",
        where: "AppShell.jsx, PageIntro.jsx, ContentPanel.jsx, MetricCard.jsx, and the route pages.",
        what: "Box builds layout and semantic HTML regions, Paper provides a surface for grouped content, Stack arranges related items, Typography sets text roles, and Breadcrumbs shows the current page path.",
        why: "These building blocks keep the shared shell and page sections consistent while still allowing normal CSS for the app's visual details.",
    },
    {
        name: "Button, IconButton, Chip, and Avatar",
        where: "Buttons appear on overview, events, registration, and attendee pages. IconButton is used in Footer.jsx and ScrollToTopButton.jsx. Chip labels status and guide anchors. Avatar shows attendee initials.",
        what: "They provide common ways to act, show short status labels, and identify a person in the attendee list.",
        why: "Using a control that matches its purpose keeps actions recognizable and gives keyboard users standard button behavior.",
    },
    {
        name: "TextField, Autocomplete, Checkbox, FormControlLabel, and MenuItem",
        where: "RegistrationDialog.jsx, CheckInPage.jsx, RegistrationsPage.jsx, and AttendeeSearch.jsx.",
        what: "TextField collects form values and selects an event, Autocomplete suggests attendees while searching, Checkbox selects event sessions, FormControlLabel connects each checkbox to its text, and MenuItem supplies the choices in the event select menu.",
        why: "These controls cover the actual input needs without a separate form library.",
    },
    {
        name: "Dialog, DialogTitle, DialogContent, DialogActions, Stepper, Step, and StepLabel",
        where: "RegistrationDialog.jsx.",
        what: "Dialog contains the registration window. Its title, content, and actions are kept in separate regions. Stepper, Step, and StepLabel show event choice, attendee details, and review as three steps.",
        why: "The visitor can finish one understandable registration flow without moving to another route. The dialog keeps its own scroll area and does not lock the page scroll.",
    },
    {
        name: "Tabs, Tab, Accordion, AccordionSummary, AccordionDetails, and Rating",
        where: "EventsPage.jsx and RegistrationsPage.jsx.",
        what: "Tabs divide upcoming and past events or filter registrations by check-in status. Accordion hides the optional arrival checklist until opened. Rating collects a one-to-five star score for a past event.",
        why: "Tabs switch between related views, the accordion keeps secondary help out of the way, and the rating gives organizers a small feedback control.",
    },
    {
        name: "LinearProgress, CircularProgress, Snackbar, and Alert",
        where: "OverviewPage.jsx, LoadingSpinner.jsx, and App.jsx.",
        what: "LinearProgress shows the share of attendees checked in. CircularProgress is the spinner shown while a lazy page or dialog loads. Snackbar and Alert briefly confirm a registration, check-in, undo, or rating.",
        why: "Progress and success feedback stay visible without adding a separate page or blocking the user's task.",
    },
];

const functionNotes = [
    {
        name: "useEventDeskState",
        where: "src/hooks/useEventDeskState.js.",
        what: "This custom React hook owns registrations and ratings with useState. addRegistration adds a new attendee, setCheckIn changes one person's arrival status, and setEventRating stores a past event's score.",
        why: "App.jsx calls the hook once and passes its data and actions to pages, so all pages see the same in-memory demo data without Context API or browser storage.",
    },
    {
        name: "App action handlers",
        where: "src/App.jsx: openRegistration, handleRegistration, handleCheckIn, and handleEventRating.",
        what: "These functions open the shared dialog, save a new registration, toggle arrival status, save a rating, and set the short success message.",
        why: "Keeping shared changes in App.jsx lets multiple routes update the same state through clear props.",
    },
    {
        name: "Registration form handlers",
        where: "src/components/app/RegistrationDialog.jsx: updateForm, chooseEvent, toggleSession, and finishRegistration.",
        what: "They update a field, choose an event, add or remove a session, and submit a cleaned-up registration. canContinue checks the current step, name, and email before enabling Continue.",
        why: "Each function has one small job, which makes the three-step form easier to follow and change.",
    },
    {
        name: "Filtering and memoized data",
        where: "EventsPage.jsx, RegistrationsPage.jsx, and CheckInPage.jsx.",
        what: "The pages filter events by date, registrations by status and search text, and attendees by event. CheckInPage uses useMemo for the list filtered by the selected event.",
        why: "The visible cards and rows are derived from the current state, so the UI updates as the visitor changes a tab, event, or search.",
    },
    {
        name: "Event data helpers",
        where: "src/data/eventSeed.js: formatEventDate and getEventById.",
        what: "formatEventDate turns an ISO date into a readable date. getEventById finds the event connected to a registration.",
        why: "Shared helpers keep date formatting and event lookup consistent across pages.",
    },
    {
        name: "Scroll and route loading",
        where: "ScrollToTopButton.jsx and AppRoutes.jsx.",
        what: "useEffect adds a scroll listener and removes it when the button component is removed. returnToTop scrolls smoothly unless reduced motion is requested. React lazy and Suspense load routes when needed and show a spinner that stays outside normal page flow.",
        why: "This keeps long pages easy to navigate and splits route code without adding a temporary scrollbar while a page loads.",
    },
];

const GuidePage = () => (
    <Box className="page-content guide-page">
        {/* The shared page intro identifies this learning guide and its purpose. */}
        <PageIntro eyebrow="ABOUT THIS PROJECT" title="Project guide" description="A beginner-friendly guide to VenueFlow's workflows, Material UI components, React functions, and project structure." icon={FiBookOpen} />

        {/* These chips jump to explanations on this same page. */}
        <ContentPanel className="guide-contents">
            <Typography fontWeight={650}>On this page</Typography>
            <Box className="guide-anchor-list">
                {guideSections.map(({ id, label }) => (
                    <Chip key={id} component="a" href={`#${id}`} data-title={`Go to ${label}`} label={label} clickable variant="outlined" className="page-anchor-link" />
                ))}
            </Box>
        </ContentPanel>

        <ContentPanel id="workflows" className="guide-section">
            <Box className="guide-section-heading"><FiCalendar aria-hidden="true" /><Typography component="h2" variant="h5">How the event desk works</Typography></Box>
            <Typography color="text.secondary">VenueFlow is a small event organizer workspace. It keeps event information, attendee registrations, and arrivals together for a community team.</Typography>
            <Box component="ol" className="workflow-list">
                <li><strong>Prepare an event.</strong> Open Events to see dates, locations, capacity, and session choices.</li>
                <li><strong>Register a visitor.</strong> Choose an event, enter attendee details, select sessions, then review the registration in the Stepper dialog.</li>
                <li><strong>Find the attendee on event day.</strong> Choose an event on Check-in, search by name or email, then confirm or undo arrival.</li>
                <li><strong>Review progress.</strong> Overview summarizes registrations and arrivals. Registrations provides a searchable attendee list with status tabs.</li>
                <li><strong>Collect feedback.</strong> Open a past event and select a star rating.</li>
            </Box>
        </ContentPanel>

        {/* This section connects each Material UI component to its real app use. */}
        <ContentPanel id="mui-components" className="guide-section">
            <Box className="guide-section-heading"><FiCheckCircle aria-hidden="true" /><Typography component="h2" variant="h5">Material UI components used</Typography></Box>
            <Typography color="text.secondary">This project uses components from the free Material UI Core package. Each group below names the components, points to their files, and explains the job they do.</Typography>
            <Stack className="mui-note-list">
                {muiNotes.map((note) => (
                    <Box className="mui-note" key={note.name}>
                        <Typography component="h3" variant="h6">{note.name}</Typography>
                        <Typography><strong>Where:</strong> {note.where}</Typography>
                        <Typography><strong>What they do:</strong> {note.what}</Typography>
                        <Typography><strong>Why they fit:</strong> {note.why}</Typography>
                    </Box>
                ))}
            </Stack>
        </ContentPanel>

        {/* This section explains state updates and named functions in plain language. */}
        <ContentPanel id="react-functions" className="guide-section">
            <Box className="guide-section-heading"><FiCpu aria-hidden="true" /><Typography component="h2" variant="h5">React state and functions</Typography></Box>
            <Typography color="text.secondary">A state value is information React keeps while the page is open. A handler is a function that runs after an action such as clicking a button or changing a field.</Typography>
            <Box component="ol" className="workflow-list">
                <li>A visitor clicks a control, and its handler runs.</li>
                <li>The handler calls a state update function such as <code>setCheckIn</code> or <code>setEventRating</code>.</li>
                <li>React updates the shared in-memory state and renders the pages again with the latest values.</li>
            </Box>
            <Stack className="mui-note-list">
                {functionNotes.map((note) => (
                    <Box className="mui-note" key={note.name}>
                        <Typography component="h3" variant="h6">{note.name}</Typography>
                        <Typography><strong>Where:</strong> {note.where}</Typography>
                        <Typography><strong>What it does:</strong> {note.what}</Typography>
                        <Typography><strong>Why it helps:</strong> {note.why}</Typography>
                    </Box>
                ))}
            </Stack>
        </ContentPanel>

        <ContentPanel id="app-structure" className="guide-section">
            <Box className="guide-section-heading"><FiLayers aria-hidden="true" /><Typography component="h2" variant="h5">Where the code lives</Typography></Box>
            <Stack className="mui-note-list">
                <Box className="mui-note"><Typography component="h3" variant="h6">App entry and routes</Typography><Typography><strong>main.jsx</strong> starts React, applies CssBaseline, and enables BrowserRouter. <strong>App.jsx</strong> owns shared state and messages. <strong>AppRoutes.jsx</strong> maps URLs to lazily loaded pages.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">Pages</Typography><Typography><strong>OverviewPage.jsx</strong> summarizes the desk. <strong>EventsPage.jsx</strong> manages the event catalog and ratings. <strong>RegistrationsPage.jsx</strong> searches attendees and updates check-ins. <strong>CheckInPage.jsx</strong> supports arrival lookup. <strong>GuidePage.jsx</strong> explains the app. <strong>NotFoundPage.jsx</strong> handles an unknown route.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">Reusable components</Typography><Typography><strong>components/app</strong> contains the app shell, footer, and registration dialog. <strong>components/ui</strong> contains shared page headings, content panels, metric cards, status chips, attendee search, the loading spinner, and the Back to top button.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">State, data, and styles</Typography><Typography><strong>hooks/useEventDeskState.js</strong> owns demo changes. <strong>data/eventSeed.js</strong> holds fictional sample events and attendees. <strong>index.css</strong> styles the layout and responsive behavior.</Typography></Box>
            </Stack>
        </ContentPanel>

        <ContentPanel id="tech-stack" className="guide-section">
            <Box className="guide-section-heading"><FiUsers aria-hidden="true" /><Typography component="h2" variant="h5">Tech stack and limits</Typography></Box>
            <Stack className="mui-note-list">
                <Box className="mui-note"><Typography component="h3" variant="h6">React and Vite</Typography><Typography>React builds the interface from components. Vite runs the local development server and creates the production build.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">React Router</Typography><Typography>BrowserRouter enables app routes. Routes and Route match the current URL to a page. NavLink builds the sidebar navigation and shows which route is active. useLocation reads the current path for the top bar and route-loading boundary.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">Material UI Core, Emotion, and React Icons</Typography><Typography>MUI Core supplies the interface components. Emotion is the styling engine used by MUI. React Icons supplies the Feather-style icons used in navigation, headings, and actions.</Typography></Box>
                <Box className="mui-note"><Typography component="h3" variant="h6">What this demo does not use</Typography><Typography>There is no backend, API, email sending, ticket payment, Context API, or browser storage. Changes last only until refresh. No MUI X package or Pro or Premium component is used.</Typography></Box>
            </Stack>
        </ContentPanel>
    </Box>
);

export default GuidePage;
