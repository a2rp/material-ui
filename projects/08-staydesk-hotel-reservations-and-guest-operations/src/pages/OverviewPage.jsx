// Summarizes arrivals, departures, room readiness, and the next front-desk tasks.
import { NavLink } from "react-router-dom";
import { Button, Card, CardContent, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import {
    LuArrowRight,
    LuBedDouble,
    LuCalendarCheck,
    LuCalendarClock,
    LuCircleCheck,
    LuDoorOpen,
    LuLogIn,
    LuLogOut,
    LuSparkles,
    LuUsers,
} from "react-icons/lu";
import { appConfig } from "../config.js";
import { formatDate, formatCurrency } from "../data.js";

const today = "2026-12-28";

const StatCard = ({ label, value, detail, Icon, tone }) => (
    <Card className="metric-card" variant="outlined">
        <CardContent>
            <span className={`metric-icon ${tone}`}>
                <Icon size={19} aria-hidden="true" />
            </span>
            <div className="metric-copy">
                <Typography variant="body2">{label}</Typography>
                <Typography className="metric-value">{value}</Typography>
                <Typography className="muted-copy">{detail}</Typography>
            </div>
        </CardContent>
    </Card>
);

const OverviewPage = ({ reservations, rooms }) => {
    const arrivals = reservations.filter(
        (reservation) => reservation.checkIn === today && reservation.status === "Confirmed",
    );
    const checkedIn = reservations.filter((reservation) => reservation.status === "Checked in");
    const departures = reservations.filter(
        (reservation) => reservation.checkOut === today && reservation.status === "Checked in",
    );
    const readyRooms = rooms.filter((room) => room.status === "Ready").length;
    const arrivalTotal = arrivals.reduce((total, reservation) => total + reservation.guests, 0);
    const readiness = Math.round((readyRooms / rooms.length) * 100);

    return (
        <div className="page-stack">
            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">FRONT DESK</span>
                    <Typography variant="h1" className="page-title">
                        Good morning, team
                    </Typography>
                    <Typography className="page-description">
                        A clear view of today’s guests, arrivals, departures, and room readiness.
                    </Typography>
                </div>
                <Button
                    component={NavLink}
                    to="/reservations"
                    variant="contained"
                    startIcon={<LuCalendarCheck />}
                    className="primary-button"
                    data-title="Open reservations"
                >
                    New reservation
                </Button>
            </div>

            <div className="metric-grid">
                <StatCard
                    label="Arrivals today"
                    value={arrivals.length}
                    detail={`${arrivalTotal} guests expected`}
                    Icon={LuLogIn}
                    tone="tone-blue"
                />
                <StatCard
                    label="Guests in house"
                    value={checkedIn.length}
                    detail="Currently checked in"
                    Icon={LuUsers}
                    tone="tone-green"
                />
                <StatCard
                    label="Departures today"
                    value={departures.length}
                    detail="Check-out by 11:00 AM"
                    Icon={LuLogOut}
                    tone="tone-amber"
                />
                <StatCard
                    label="Rooms ready"
                    value={`${readyRooms} / ${rooms.length}`}
                    detail="Ready for the next stay"
                    Icon={LuBedDouble}
                    tone="tone-purple"
                />
            </div>

            <div className="overview-grid">
                <Card className="panel-card" variant="outlined">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography variant="h2">Today’s arrivals</Typography>
                                <Typography className="muted-copy">Prepare a warm welcome for each guest.</Typography>
                            </div>
                            <Button
                                component={NavLink}
                                to="/reservations"
                                className="text-button"
                                endIcon={<LuArrowRight size={16} />}
                                data-title="View all reservations"
                            >
                                All reservations
                            </Button>
                        </div>
                        <div className="arrival-list">
                            {arrivals.length ? (
                                arrivals.slice(0, 5).map((reservation) => (
                                    <div className="arrival-row" key={reservation.id}>
                                        <span className="guest-avatar">
                                            {reservation.guest
                                                .split(" ")
                                                .map((part) => part[0])
                                                .join("")}
                                        </span>
                                        <div className="arrival-guest">
                                            <strong>{reservation.guest}</strong>
                                            <span>
                                                {reservation.id} · Room {reservation.room}
                                            </span>
                                        </div>
                                        <div className="arrival-room">
                                            <strong>{reservation.roomType}</strong>
                                            <span>
                                                {reservation.guests} guests · {formatCurrency(reservation.rate)} / night
                                            </span>
                                        </div>
                                        <Chip label="Expected" size="small" className="status-chip status-confirmed" />
                                    </div>
                                ))
                            ) : (
                                <div className="empty-inline">
                                    <LuCircleCheck size={19} /> All expected arrivals are checked in.
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="panel-card" variant="outlined">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography variant="h2">Room readiness</Typography>
                                <Typography className="muted-copy">Housekeeping status across the property.</Typography>
                            </div>
                            <span className="metric-icon tone-green">
                                <LuSparkles size={18} aria-hidden="true" />
                            </span>
                        </div>
                        <div className="readiness-number">
                            <strong>{readyRooms}</strong>
                            <span>of {rooms.length} rooms ready</span>
                            <b>{readiness}%</b>
                        </div>
                        <LinearProgress variant="determinate" value={readiness} className="readiness-progress" />
                        <div className="readiness-breakdown">
                            <div>
                                <span className="legend-dot dot-ready" />
                                Ready <strong>{readyRooms}</strong>
                            </div>
                            <div>
                                <span className="legend-dot dot-cleaning" />
                                Cleaning <strong>{rooms.filter((room) => room.status === "Cleaning").length}</strong>
                            </div>
                            <div>
                                <span className="legend-dot dot-maintenance" />
                                Maintenance{" "}
                                <strong>{rooms.filter((room) => room.status === "Maintenance").length}</strong>
                            </div>
                        </div>
                        <Button
                            component={NavLink}
                            to="/rooms"
                            className="outlined-link"
                            endIcon={<LuArrowRight size={16} />}
                            data-title="View room board"
                        >
                            Open room board
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <div className="dashboard-bottom-grid">
                <Card className="panel-card task-card" variant="outlined">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography variant="h2">Front desk checklist</Typography>
                                <Typography className="muted-copy">A few details to keep today moving.</Typography>
                            </div>
                            <LuCalendarClock className="section-icon" size={20} />
                        </div>
                        <div className="checklist-row">
                            <span className="task-icon">
                                <LuLogIn size={17} />
                            </span>
                            <div>
                                <strong>{arrivals.length} arrivals</strong>
                                <small>Welcome guests and issue room keys</small>
                            </div>
                            <Chip label="Today" size="small" />
                        </div>
                        <div className="checklist-row">
                            <span className="task-icon">
                                <LuLogOut size={17} />
                            </span>
                            <div>
                                <strong>{departures.length} departures</strong>
                                <small>Confirm check-out and release rooms</small>
                            </div>
                            <Chip label="11:00 AM" size="small" />
                        </div>
                        <div className="checklist-row">
                            <span className="task-icon">
                                <LuSparkles size={17} />
                            </span>
                            <div>
                                <strong>
                                    {rooms.filter((room) => room.status === "Cleaning").length} rooms need attention
                                </strong>
                                <small>Update readiness after housekeeping</small>
                            </div>
                            <Chip label="Rooms" size="small" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="welcome-card">
                    <CardContent>
                        <span className="welcome-kicker">A SMALL, STEADY CHECK-IN</span>
                        <Typography variant="h2">Every stay starts with a clear handoff.</Typography>
                        <Typography>
                            Use StayDesk to keep guest details, room assignments, and front desk actions together for{" "}
                            {appConfig.propertyName}.
                        </Typography>
                        <Stack direction="row" spacing={1} className="welcome-actions">
                            <Button
                                component={NavLink}
                                to="/reservations"
                                variant="contained"
                                endIcon={<LuArrowRight size={16} />}
                                data-title="Manage reservations"
                            >
                                Manage stays
                            </Button>
                            <Button
                                component={NavLink}
                                to="/guide"
                                className="text-button"
                                data-title="Read the project guide"
                            >
                                How this demo works
                            </Button>
                        </Stack>
                        <span className="welcome-decoration">
                            <LuDoorOpen />
                        </span>
                    </CardContent>
                </Card>
            </div>
            <Typography className="date-caption">
                Showing hotel operations for{" "}
                {formatDate(today, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </Typography>
        </div>
    );
};

export default OverviewPage;
