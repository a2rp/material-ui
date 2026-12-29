/* OverviewPage.jsx - Summarizes upcoming events, volunteer capacity, and open shifts. */
import { useMemo, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    LinearProgress,
    Stack,
    Typography,
} from "@mui/material";
import {
    FiArrowRight,
    FiCalendar,
    FiCheckCircle,
    FiClock,
    FiGrid,
    FiPlus,
    FiUsers,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import EventDialog from "../components/app/EventDialog.jsx";
import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { formatDate, getCoverage } from "../utils/crewUtils.js";

const OverviewPage = ({ events, volunteers, onSaveEvent }) => {
    const navigate = useNavigate();
    const [eventDialogOpen, setEventDialogOpen] = useState(false);

    const upcomingEvents = useMemo(
        () =>
            events
                .filter((event) => new Date(`${event.date}T23:59:00`) >= new Date())
                .sort((first, second) => first.date.localeCompare(second.date)),
        [events],
    );
    const allShifts = events.flatMap((event) =>
        event.shifts.map((shift) => ({ ...shift, eventTitle: event.title })),
    );
    const totalSlots = allShifts.reduce((sum, shift) => sum + shift.capacity, 0);
    const assignedSlots = allShifts.reduce(
        (sum, shift) => sum + shift.volunteerIds.length,
        0,
    );
    const openShifts = allShifts.filter(
        (shift) => shift.volunteerIds.length < shift.capacity,
    );
    const nextEvent = upcomingEvents[0];

    return (
        <Box className="page-container">
            <PageIntro
                eyebrow="VOLUNTEER COORDINATION"
                title="Overview"
                description="See what is coming up, how many people are helping, and where a shift still needs support."
                icon={FiGrid}
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus aria-hidden="true" />}
                        onClick={() => setEventDialogOpen(true)}
                    >
                        Plan an event
                    </Button>
                }
            />

            <Box className="metric-grid">
                <MetricCard
                    icon={FiCalendar}
                    label="Upcoming events"
                    value={upcomingEvents.length}
                    helper="Events still ahead"
                    tone="purple"
                />
                <MetricCard
                    icon={FiUsers}
                    label="Volunteers"
                    value={volunteers.length}
                    helper="People in the roster"
                    tone="green"
                />
                <MetricCard
                    icon={FiCheckCircle}
                    label="Covered places"
                    value={`${assignedSlots} / ${totalSlots}`}
                    helper="Assignments across all shifts"
                    tone="blue"
                />
                <MetricCard
                    icon={FiClock}
                    label="Open places"
                    value={Math.max(totalSlots - assignedSlots, 0)}
                    helper="Slots still to fill"
                    tone="orange"
                />
            </Box>

            <Box className="overview-grid">
                <Card className="content-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    Upcoming events
                                </Typography>
                                <Typography color="text.secondary">
                                    Keep the next community days ready for volunteers.
                                </Typography>
                            </div>
                            <Button
                                endIcon={<FiArrowRight aria-hidden="true" />}
                                onClick={() => navigate("/events")}
                                data-title="Browse events"
                            >
                                Browse events
                            </Button>
                        </div>

                        {upcomingEvents.length > 0 ? (
                            <div className="event-preview-list">
                                {upcomingEvents.slice(0, 3).map((event) => {
                                    const assigned = event.shifts.reduce(
                                        (sum, shift) => sum + shift.volunteerIds.length,
                                        0,
                                    );
                                    const capacity = event.shifts.reduce(
                                        (sum, shift) => sum + shift.capacity,
                                        0,
                                    );
                                    const percent =
                                        capacity === 0 ? 0 : (assigned / capacity) * 100;

                                    return (
                                        <div className="event-preview" key={event.id}>
                                            <div className="date-block">
                                                <span>{formatDate(event.date, "MMM")}</span>
                                                <strong>{formatDate(event.date, "D")}</strong>
                                            </div>
                                            <div className="event-preview-copy">
                                                <Typography component="h3" fontWeight={650}>
                                                    {event.title}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {event.location}
                                                </Typography>
                                                <LinearProgress
                                                    className="event-progress"
                                                    variant="determinate"
                                                    value={percent}
                                                    aria-label={`${assigned} of ${capacity} volunteer places filled`}
                                                />
                                                <Typography variant="caption" color="text.secondary">
                                                    {assigned} of {capacity} volunteer places filled
                                                </Typography>
                                            </div>
                                            <Button
                                                onClick={() => navigate(`/events?event=${event.id}`)}
                                                aria-label={`View ${event.title}`}
                                            >
                                                View
                                            </Button>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <Typography>No upcoming events yet.</Typography>
                                <Button onClick={() => setEventDialogOpen(true)}>
                                    Create the first event
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="content-card coverage-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    Shifts needing people
                                </Typography>
                                <Typography color="text.secondary">
                                    Start with the biggest coverage gaps.
                                </Typography>
                            </div>
                            <span className="coverage-summary">{openShifts.length} open</span>
                        </div>

                        {openShifts.length > 0 ? (
                            <div className="coverage-list">
                                {openShifts.slice(0, 4).map((shift) => {
                                    const coverage = getCoverage(shift);

                                    return (
                                        <div className="coverage-item" key={shift.id}>
                                            <div className="coverage-item-copy">
                                                <Typography fontWeight={650}>
                                                    {shift.role}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {shift.eventTitle} · {coverage.remaining} places open
                                                </Typography>
                                            </div>
                                            <Button
                                                size="small"
                                                onClick={() =>
                                                    navigate(`/assignments?shift=${shift.id}`)
                                                }
                                            >
                                                Fill shift
                                            </Button>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="empty-state compact-empty-state">
                                <Typography>Every shift has enough volunteers.</Typography>
                            </div>
                        )}

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: "center" }}
                            className="overview-tip"
                        >
                            <FiCheckCircle aria-hidden="true" />
                            <Typography variant="body2">
                                Assignment changes update these counts immediately.
                            </Typography>
                        </Stack>
                    </CardContent>
                </Card>
            </Box>

            {nextEvent && (
                <Card className="next-event-card">
                    <CardContent className="next-event-content">
                        <span className="next-event-icon">
                            <FiCalendar aria-hidden="true" />
                        </span>
                        <div>
                            <Typography className="page-eyebrow">NEXT EVENT</Typography>
                            <Typography component="h2" variant="h2">
                                {nextEvent.title}
                            </Typography>
                            <Typography color="text.secondary">
                                {formatDate(nextEvent.date)} · {nextEvent.location}
                            </Typography>
                        </div>
                        <StatusChip
                            assigned={nextEvent.shifts.reduce(
                                (sum, shift) => sum + shift.volunteerIds.length,
                                0,
                            )}
                            capacity={nextEvent.shifts.reduce(
                                (sum, shift) => sum + shift.capacity,
                                0,
                            )}
                        />
                    </CardContent>
                </Card>
            )}

            <EventDialog
                key={`${eventDialogOpen ? "open" : "closed"}-new-event`}
                open={eventDialogOpen}
                event={null}
                onClose={() => setEventDialogOpen(false)}
                onSave={onSaveEvent}
            />
        </Box>
    );
};

export default OverviewPage;
