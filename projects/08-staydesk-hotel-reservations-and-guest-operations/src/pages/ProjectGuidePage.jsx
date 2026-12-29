// Explains what StayDesk demonstrates and how its React, router, state, and MUI pieces fit together.
import { Button, Card, CardContent, Chip, Paper, Typography } from "@mui/material";
import {
    LuArrowRight,
    LuBookOpen,
    LuCalendarCheck,
    LuCode,
    LuLayers3,
    LuMonitorCog,
    LuWaypoints,
} from "react-icons/lu";
import { NavLink } from "react-router-dom";

const guideSections = [
    { id: "workflows", label: "Workflows" },
    { id: "mui", label: "MUI components" },
    { id: "react", label: "React functions" },
    { id: "structure", label: "App structure" },
    { id: "demo-limits", label: "Demo limits" },
];

const ProjectGuidePage = () => (
    <div className="page-stack guide-page">
        <div className="page-heading-row">
            <div>
                <span className="eyebrow">LEARN THE WORKSPACE</span>
                <Typography variant="h1" className="page-title">
                    Project guide
                </Typography>
                <Typography className="page-description">
                    A beginner-friendly tour of the hotel desk, its screens, and the code behind the demo.
                </Typography>
            </div>
            <Chip icon={<LuBookOpen size={16} />} label="StayDesk · MUI demo" className="guide-badge" />
        </div>

        <Paper className="guide-intro" variant="outlined">
            <span className="guide-intro-icon">
                <LuMonitorCog size={23} />
            </span>
            <div>
                <span className="eyebrow">WHAT THIS PROJECT IS</span>
                <Typography variant="h2">A small hotel operations desk for one property</Typography>
                <Typography>
                    StayDesk brings the front desk’s daily work into one place: staff can see who is arriving, manage
                    reservations, assign rooms, check guests in or out, and update housekeeping readiness. It is a
                    visual workflow demo for a hotel team, not a live booking service.
                </Typography>
            </div>
        </Paper>

        <Paper className="guide-toc" variant="outlined">
            <Typography className="toc-title">On this page</Typography>
            <div>
                {guideSections.map(({ id, label }) => (
                    <a href={`#${id}`} key={id} data-title={`Jump to ${label}`}>
                        {label}
                    </a>
                ))}
            </div>
        </Paper>

        <section id="workflows" className="guide-section">
            <div className="guide-section-title">
                <span>
                    <LuWaypoints size={20} />
                </span>
                <div>
                    <Typography variant="h2">Workflows you can try</Typography>
                    <Typography>Each action updates the visible demo data right away.</Typography>
                </div>
            </div>
            <div className="guide-workflow-grid">
                <Card variant="outlined">
                    <CardContent>
                        <span className="workflow-number">01</span>
                        <Typography variant="h3">Create a reservation</Typography>
                        <Typography>
                            Enter a guest, email, room, party size, and check-in/out dates. StayDesk validates the dates
                            and room capacity, creates a confirmed booking, and adds it to the list.
                        </Typography>
                    </CardContent>
                </Card>
                <Card variant="outlined">
                    <CardContent>
                        <span className="workflow-number">02</span>
                        <Typography variant="h3">Check a guest in or out</Typography>
                        <Typography>
                            Use the row action on a confirmed stay to check in. The linked room becomes occupied.
                            Checking out moves the reservation to checked out and places the room in cleaning.
                        </Typography>
                    </CardContent>
                </Card>
                <Card variant="outlined">
                    <CardContent>
                        <span className="workflow-number">03</span>
                        <Typography variant="h3">Keep the room board current</Typography>
                        <Typography>
                            Housekeeping can mark a ready room for cleaning, then mark it ready once it is prepared. A
                            checked-in guest keeps their room occupied until checkout.
                        </Typography>
                    </CardContent>
                </Card>
                <Card variant="outlined">
                    <CardContent>
                        <span className="workflow-number">04</span>
                        <Typography variant="h3">Find and review a stay</Typography>
                        <Typography>
                            Search by guest name, email, room, or booking ID. Filter by status, inspect stay details,
                            and confirm cancellation before changing a booking.
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="mui" className="guide-section">
            <div className="guide-section-title">
                <span>
                    <LuLayers3 size={20} />
                </span>
                <div>
                    <Typography variant="h2">MUI components used</Typography>
                    <Typography>Material UI Core supplies the interface building blocks.</Typography>
                </div>
            </div>
            <div className="guide-list-card">
                <div>
                    <strong>Layout and information</strong>
                    <p>
                        <code>Card</code>, <code>CardContent</code>, <code>Paper</code>, <code>Stack</code>, and{" "}
                        <code>Typography</code> group and explain hotel information.
                    </p>
                </div>
                <div>
                    <strong>Forms and choices</strong>
                    <p>
                        <code>TextField</code>, <code>FormControl</code>, <code>InputLabel</code>, <code>Select</code>,
                        and <code>MenuItem</code> collect guest, dates, room, search, and status values.
                    </p>
                </div>
                <div>
                    <strong>Tables and status</strong>
                    <p>
                        <code>Table</code>, <code>TableContainer</code>, <code>TableHead</code>, <code>TableBody</code>,{" "}
                        <code>TableRow</code>, <code>TableCell</code>, and <code>Chip</code> make the reservation list
                        scannable.
                    </p>
                </div>
                <div>
                    <strong>Feedback and actions</strong>
                    <p>
                        <code>Button</code>, <code>IconButton</code>, <code>Dialog</code>, <code>DialogTitle</code>,{" "}
                        <code>DialogContent</code>, <code>DialogActions</code>, <code>Alert</code>, and{" "}
                        <code>LinearProgress</code> support clear actions and feedback.
                    </p>
                </div>
            </div>
            <p className="guide-note">
                Only free Material UI Core components are used. Icons come from the open-source React Icons package.
                There are no paid MUI X components.
            </p>
        </section>

        <section id="react" className="guide-section">
            <div className="guide-section-title">
                <span>
                    <LuCode size={20} />
                </span>
                <div>
                    <Typography variant="h2">React functions, explained</Typography>
                    <Typography>
                        These small functions connect what the staff clicks to what the screen shows.
                    </Typography>
                </div>
            </div>
            <div className="function-grid">
                <div>
                    <code>App</code>
                    <p>
                        Owns reservations and rooms with <code>useState</code>. It passes the current data and update
                        functions to the page that needs them, so the room board and reservation page stay in sync.
                    </p>
                </div>
                <div>
                    <code>addReservation</code>
                    <p>Builds an ID and inserts a new confirmed stay at the top of the reservation state.</p>
                </div>
                <div>
                    <code>updateReservation</code>
                    <p>
                        Changes a reservation status. It also marks a room occupied after check-in or ready for cleaning
                        after checkout/cancellation.
                    </p>
                </div>
                <div>
                    <code>handleFormChange</code>
                    <p>
                        Copies the edited input into the booking form state. When the selected room changes, it also
                        keeps the guest count within that room’s capacity.
                    </p>
                </div>
                <div>
                    <code>submitBooking</code>
                    <p>
                        Stops the browser’s default form submit, checks the stay dates and capacity, and calls{" "}
                        <code>addReservation</code> when the form is valid.
                    </p>
                </div>
                <div>
                    <code>getRoomStatus</code>
                    <p>
                        Derives “Occupied” from checked-in reservations so a room with a current guest cannot
                        accidentally show as ready.
                    </p>
                </div>
                <div>
                    <code>useMemo</code>
                    <p>
                        Calculates the filtered reservation rows from the search term and status. It recalculates when
                        those inputs or reservation data change.
                    </p>
                </div>
                <div>
                    <code>useEffect</code>
                    <p>
                        Moves the page to the top after a route change and listens for scrolling to show the back-to-top
                        button.
                    </p>
                </div>
            </div>
        </section>

        <section id="structure" className="guide-section">
            <div className="guide-section-title">
                <span>
                    <LuCalendarCheck size={20} />
                </span>
                <div>
                    <Typography variant="h2">How the app is organized</Typography>
                    <Typography>Each file has one clear job.</Typography>
                </div>
            </div>
            <div className="file-list">
                <div>
                    <code>src/App.jsx</code>
                    <span>Shared sidebar, header, footer, route shell, and session state.</span>
                </div>
                <div>
                    <code>src/AppRoutes.jsx</code>
                    <span>Lazy route table with a pathname-keyed Suspense loading boundary.</span>
                </div>
                <div>
                    <code>src/pages/OverviewPage.jsx</code>
                    <span>Daily arrivals, guest count, departures, and room readiness summary.</span>
                </div>
                <div>
                    <code>src/pages/ReservationsPage.jsx</code>
                    <span>
                        Searchable table, booking dialog, details dialog, status filters, and cancellation confirmation.
                    </span>
                </div>
                <div>
                    <code>src/pages/RoomsPage.jsx</code>
                    <span>Room cards, housekeeping actions, and occupancy derived from checked-in stays.</span>
                </div>
                <div>
                    <code>src/pages/ProjectGuidePage.jsx</code>
                    <span>This explanation of the demo and its implementation.</span>
                </div>
                <div>
                    <code>src/data.js</code>
                    <span>Sample rooms, guest stays, and date/currency helper functions.</span>
                </div>
                <div>
                    <code>src/App.css</code>
                    <span>Shared layout, room/reservation presentation, tooltips, and responsive breakpoints.</span>
                </div>
            </div>
        </section>

        <section id="demo-limits" className="guide-section">
            <div className="guide-section-title">
                <span>
                    <LuBookOpen size={20} />
                </span>
                <div>
                    <Typography variant="h2">What the demo does and does not do</Typography>
                    <Typography>Know what is simulated before using the sample screens.</Typography>
                </div>
            </div>
            <div className="limits-grid">
                <div>
                    <strong>Included</strong>
                    <p>
                        Front-desk overview, guest reservation details, room assignment, check-in/out, cancellation
                        confirmation, and housekeeping readiness.
                    </p>
                </div>
                <div>
                    <strong>Demo boundary</strong>
                    <p>
                        All guest records are fictional. There is no authentication, payment processing, inventory
                        service, or real booking API. Updates stay in browser memory and reset after refresh.
                    </p>
                </div>
            </div>
        </section>

        <div className="guide-cta">
            <div>
                <Typography variant="h2">Ready to try a front-desk workflow?</Typography>
                <Typography>Open the reservation desk and make a sample booking.</Typography>
            </div>
            <Button
                component={NavLink}
                to="/reservations"
                variant="contained"
                endIcon={<LuArrowRight size={16} />}
                data-title="Go to reservations"
            >
                Go to reservations
            </Button>
        </div>
    </div>
);

export default ProjectGuidePage;
