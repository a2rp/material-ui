// OverviewPage.jsx
// Use: Summarize upcoming events, registrations, and today's check-in progress.
import { NavLink } from "react-router-dom";
import { Box, Button, LinearProgress, Stack, Typography } from "@mui/material";
import { FiArrowRight, FiCalendar, FiCheckCircle, FiClock, FiGrid as FiGridIcon, FiPlus, FiUsers } from "react-icons/fi";

import { events, formatEventDate } from "../data/eventSeed.js";
import ContentPanel from "../components/ui/ContentPanel.jsx";
import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const OverviewPage = ({ registrations, onRegister }) => {
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const upcomingEvents = events.filter((event) => event.date >= todayKey).sort((first, second) => first.date.localeCompare(second.date));
    const checkedInCount = registrations.filter((registration) => registration.checkedIn).length;
    const checkInProgress = registrations.length ? Math.round((checkedInCount / registrations.length) * 100) : 0;
    const nextEvent = upcomingEvents[0];

    return (
        <Box className="page-content">
            {/* Shared page intro keeps the breadcrumb, title, summary, and main action together. */}
            <PageIntro
                eyebrow="EVENT OPERATIONS"
                title="Overview"
                description="A quick view of your event schedule, attendee registrations, and arrivals."
                icon={FiGridIcon}
                action={<Button variant="contained" startIcon={<FiPlus aria-hidden="true" />} onClick={() => onRegister()} className="button-with-icon">Register attendee</Button>}
            />

            {/* MetricCard reuses the same label, value, note, and icon layout for each summary. */}
            <Box className="metrics-grid">
                <MetricCard label="Registrations" value={registrations.length} note="Across all listed events" icon={FiUsers} tone="violet" />
                <MetricCard label="Checked in" value={checkedInCount} note={`${checkInProgress}% of registrations`} icon={FiCheckCircle} tone="green" />
                <MetricCard label="Upcoming events" value={upcomingEvents.length} note="Open for registration" icon={FiCalendar} tone="blue" />
                <MetricCard label="Next event" value={nextEvent ? formatEventDate(nextEvent.date, { month: "short", day: "numeric" }) : "None"} note={nextEvent?.title ?? "No future events listed"} icon={FiClock} tone="amber" />
            </Box>

            {/* These panels separate the upcoming schedule from arrival progress. */}
            <Box className="overview-grid">
                <ContentPanel className="overview-panel">
                    <Box className="panel-heading-row">
                        <Box>
                            <Typography component="h2" variant="h6">Upcoming events</Typography>
                            <Typography color="text.secondary" variant="body2">Keep the next few event days in view.</Typography>
                        </Box>
                        <Button component={NavLink} to="/events" data-title="Browse events" className="route-action-link" endIcon={<FiArrowRight aria-hidden="true" />}>Browse events</Button>
                    </Box>
                    <Stack className="event-list">
                        {upcomingEvents.slice(0, 3).map((event) => {
                            const attendeeCount = registrations.filter((registration) => registration.eventId === event.id).length;
                            return (
                                <Box className="overview-event-row" key={event.id}>
                                    <Box className="date-tile">
                                        <Typography>{formatEventDate(event.date, { month: "short" })}</Typography>
                                        <strong>{new Date(`${event.date}T12:00:00`).getDate()}</strong>
                                    </Box>
                                    <Box className="overview-event-copy">
                                        <Typography fontWeight={650}>{event.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{event.city} · {attendeeCount} registered</Typography>
                                    </Box>
                                    <StatusChip label="Open" tone="success" />
                                </Box>
                            );
                        })}
                    </Stack>
                </ContentPanel>

                <ContentPanel className="overview-panel checkin-progress-panel">
                    <Box className="panel-heading-row">
                        <Box>
                            <Typography component="h2" variant="h6">Arrival progress</Typography>
                            <Typography color="text.secondary" variant="body2">Use the check-in desk when attendees arrive.</Typography>
                        </Box>
                        <Box className="progress-icon" aria-hidden="true"><FiCheckCircle /></Box>
                    </Box>
                    <Box className="progress-summary">
                        <Typography component="p" className="progress-count">{checkedInCount}<span> / {registrations.length}</span></Typography>
                        <Typography variant="body2" color="text.secondary">attendees checked in</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={checkInProgress} aria-label={`${checkInProgress}% checked in`} className="arrival-progress" />
                    <Typography variant="body2" color="text.secondary">Progress updates as the desk checks people in.</Typography>
                    <Button component={NavLink} to="/check-in" data-title="Open check-in desk" variant="outlined" endIcon={<FiArrowRight aria-hidden="true" />} className="button-with-icon route-action-link">Open check-in desk</Button>
                </ContentPanel>
            </Box>

            {/* The next-event panel keeps the closest registration action easy to find. */}
            <ContentPanel className="next-event-panel">
                <Box className="next-event-icon" aria-hidden="true"><FiCalendar /></Box>
                <Box className="next-event-copy">
                    <Typography variant="overline">NEXT ON THE CALENDAR</Typography>
                    <Typography component="h2" variant="h6">{nextEvent?.title ?? "No upcoming event"}</Typography>
                    <Typography color="text.secondary">{nextEvent ? `${formatEventDate(nextEvent.date)} · ${nextEvent.startTime} · ${nextEvent.venue}` : "Add an event to start taking registrations."}</Typography>
                </Box>
                <Button variant="contained" onClick={() => onRegister(nextEvent?.id)} startIcon={<FiPlus aria-hidden="true" />} disabled={!nextEvent} className="button-with-icon">Start a registration</Button>
            </ContentPanel>
        </Box>
    );
};

export default OverviewPage;
