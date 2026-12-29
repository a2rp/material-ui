/* EventsPage.jsx - Searches events and manages their shifts and coverage needs. */
import { useMemo, useState } from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Badge,
    Box,
    Button,
    ButtonGroup,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Tab,
    Tabs,
    TextField,
    Typography,
} from "@mui/material";
import {
    FiCalendar,
    FiChevronDown,
    FiEdit2,
    FiMoreHorizontal,
    FiPlus,
    FiTrash2,
    FiUsers,
} from "react-icons/fi";
import dayjs from "dayjs";
import { useNavigate, useSearchParams } from "react-router-dom";
import EventDialog from "../components/app/EventDialog.jsx";
import ShiftDialog from "../components/app/ShiftDialog.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { formatDate, formatShiftRange, getCoverage } from "../utils/crewUtils.js";

const EventsPage = ({ events, onSaveEvent, onDeleteEvent, onSaveShift, onDeleteShift }) => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [tab, setTab] = useState("upcoming");
    const [eventDialogOpen, setEventDialogOpen] = useState(false);
    const [shiftDialogOpen, setShiftDialogOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [selectedShift, setSelectedShift] = useState(null);
    const [menuAnchor, setMenuAnchor] = useState(null);
    const [menuEvent, setMenuEvent] = useState(null);
    const [confirmation, setConfirmation] = useState(null);
    const [layout, setLayout] = useState("comfortable");
    const eventFromUrl = searchParams.get("event");

    const filteredEvents = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();
        const today = dayjs().startOf("day");

        return events
            .filter((event) => {
                const isPast = dayjs(event.date).isBefore(today);
                const matchesTab =
                    tab === "all" || (tab === "past" ? isPast : !isPast);
                const searchableText =
                    `${event.title} ${event.location} ${event.description}`.toLowerCase();

                return matchesTab && searchableText.includes(normalizedSearch);
            })
            .sort((first, second) => first.date.localeCompare(second.date));
    }, [events, search, tab]);

    const openEventEditor = (event = null) => {
        setSelectedEvent(event);
        setEventDialogOpen(true);
        setMenuAnchor(null);
    };

    const openShiftEditor = (event, shift = null) => {
        setSelectedEvent(event);
        setSelectedShift(shift);
        setShiftDialogOpen(true);
    };

    const confirmRemoval = () => {
        if (confirmation?.kind === "event") {
            onDeleteEvent(confirmation.event.id);
        }
        if (confirmation?.kind === "shift") {
            onDeleteShift(confirmation.eventId, confirmation.shift.id);
        }
        setConfirmation(null);
    };

    return (
        <Box className="page-container">
            <PageIntro
                eyebrow="EVENT PLANNING"
                title="Events and shifts"
                description="Set up community events, define the roles that need coverage, and keep each shift's timing clear."
                icon={FiCalendar}
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus aria-hidden="true" />}
                        onClick={() => openEventEditor()}
                    >
                        Create event
                    </Button>
                }
            />

            <section className="content-surface events-surface">
                <div className="list-toolbar">
                    <TextField
                        className="search-field"
                        label="Search events"
                        placeholder="Search by event or location"
                        type="search"
                        value={search}
                        onChange={(changeEvent) => setSearch(changeEvent.target.value)}
                        size="small"
                    />
                    <ButtonGroup
                        aria-label="Event list density"
                        className="layout-button-group"
                        size="small"
                    >
                        <Button
                            variant={layout === "comfortable" ? "contained" : "outlined"}
                            onClick={() => setLayout("comfortable")}
                        >
                            Comfortable
                        </Button>
                        <Button
                            variant={layout === "compact" ? "contained" : "outlined"}
                            onClick={() => setLayout("compact")}
                        >
                            Compact
                        </Button>
                    </ButtonGroup>
                </div>

                <Tabs
                    value={tab}
                    onChange={(_, nextTab) => setTab(nextTab)}
                    aria-label="Event date filters"
                    className="event-tabs"
                >
                    <Tab value="upcoming" label="Upcoming" />
                    <Tab value="past" label="Past" />
                    <Tab value="all" label="All events" />
                </Tabs>

                <Typography className="result-count">
                    {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
                    {search ? " match your search" : ` in ${tab === "all" ? "the list" : tab}`}
                </Typography>

                {filteredEvents.length > 0 ? (
                    <div className={`events-list ${layout === "compact" ? "compact" : ""}`}>
                        {filteredEvents.map((event) => {
                            const assigned = event.shifts.reduce(
                                (sum, shift) => sum + shift.volunteerIds.length,
                                0,
                            );
                            const capacity = event.shifts.reduce(
                                (sum, shift) => sum + shift.capacity,
                                0,
                            );
                            const openSlots = Math.max(capacity - assigned, 0);

                            return (
                                <Accordion
                                    key={event.id}
                                    className="event-accordion"
                                    defaultExpanded={event.id === eventFromUrl}
                                    disableGutters
                                >
                                    <div className="event-accordion-heading">
                                        <AccordionSummary
                                            expandIcon={<FiChevronDown aria-hidden="true" />}
                                            aria-controls={`${event.id}-details`}
                                            id={`${event.id}-heading`}
                                        >
                                            <div className="event-heading-copy">
                                                <div className="event-heading-title">
                                                    <Typography component="h2" fontWeight={650}>
                                                        {event.title}
                                                    </Typography>
                                                    <Badge
                                                        color={openSlots > 0 ? "warning" : "success"}
                                                        badgeContent={openSlots}
                                                        max={99}
                                                        aria-label={`${openSlots} open volunteer places`}
                                                    >
                                                        <span className="event-people-icon">
                                                            <FiUsers aria-hidden="true" />
                                                        </span>
                                                    </Badge>
                                                </div>
                                                <Typography variant="body2" color="text.secondary">
                                                    {formatDate(event.date)} · {event.location}
                                                </Typography>
                                            </div>
                                            <div className="event-heading-status">
                                                <StatusChip assigned={assigned} capacity={capacity} />
                                            </div>
                                        </AccordionSummary>
                                        <IconButton
                                            aria-label={`More actions for ${event.title}`}
                                            data-title="Event actions"
                                            onClick={(clickEvent) => {
                                                clickEvent.stopPropagation();
                                                setMenuEvent(event);
                                                setMenuAnchor(clickEvent.currentTarget);
                                            }}
                                            onFocus={(focusEvent) => focusEvent.stopPropagation()}
                                            size="small"
                                        >
                                            <FiMoreHorizontal aria-hidden="true" />
                                        </IconButton>
                                    </div>

                                    <AccordionDetails id={`${event.id}-details`}>
                                        <div className="event-details-heading">
                                            <div>
                                                <Typography color="text.secondary">
                                                    {event.description || "No event description added yet."}
                                                </Typography>
                                                <Typography className="event-shift-count">
                                                    {event.shifts.length} {event.shifts.length === 1 ? "shift" : "shifts"}
                                                    {capacity > 0 && ` · ${assigned} of ${capacity} places filled`}
                                                </Typography>
                                            </div>
                                            <Button
                                                size="small"
                                                startIcon={<FiPlus aria-hidden="true" />}
                                                onClick={() => openShiftEditor(event)}
                                            >
                                                Add shift
                                            </Button>
                                        </div>

                                        {event.shifts.length > 0 ? (
                                            <div className="shift-list">
                                                {event.shifts.map((shift) => {
                                                    const coverage = getCoverage(shift);

                                                    return (
                                                        <div className="shift-row" key={shift.id}>
                                                            <div className="shift-role-copy">
                                                                <Typography fontWeight={650}>
                                                                    {shift.role}
                                                                </Typography>
                                                                <Typography variant="body2" color="text.secondary">
                                                                    {formatShiftRange(shift.start, shift.durationHours)}
                                                                    {shift.notes && ` · ${shift.notes}`}
                                                                </Typography>
                                                            </div>
                                                            <div className="shift-coverage-copy">
                                                                <Typography variant="body2">
                                                                    {coverage.assigned} / {coverage.capacity} assigned
                                                                </Typography>
                                                                <StatusChip
                                                                    assigned={coverage.assigned}
                                                                    capacity={coverage.capacity}
                                                                />
                                                            </div>
                                                            <Stack direction="row" className="shift-actions">
                                                                <IconButton
                                                                    size="small"
                                                                    aria-label={`Edit ${shift.role} shift`}
                                                                    data-title="Edit shift"
                                                                    onClick={() => openShiftEditor(event, shift)}
                                                                >
                                                                    <FiEdit2 aria-hidden="true" />
                                                                </IconButton>
                                                                <Button
                                                                    size="small"
                                                                    onClick={() => navigate(`/assignments?shift=${shift.id}`)}
                                                                >
                                                                    Assign volunteers
                                                                </Button>
                                                                <IconButton
                                                                    size="small"
                                                                    color="error"
                                                                    aria-label={`Remove ${shift.role} shift`}
                                                                    data-title="Remove shift"
                                                                    onClick={() =>
                                                                        setConfirmation({
                                                                            kind: "shift",
                                                                            eventId: event.id,
                                                                            shift,
                                                                        })
                                                                    }
                                                                >
                                                                    <FiTrash2 aria-hidden="true" />
                                                                </IconButton>
                                                            </Stack>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <div className="empty-state compact-empty-state">
                                                <Typography>
                                                    Add a shift to start planning volunteer coverage.
                                                </Typography>
                                            </div>
                                        )}
                                    </AccordionDetails>
                                </Accordion>
                            );
                        })}
                    </div>
                ) : (
                    <div className="empty-state">
                        <Typography>No events match this view.</Typography>
                        <Button onClick={() => setSearch("")}>Clear search</Button>
                    </div>
                )}
            </section>

            <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={() => setMenuAnchor(null)}
                disableScrollLock
            >
                <MenuItem onClick={() => openEventEditor(menuEvent)}>Edit event</MenuItem>
                <MenuItem
                    onClick={() => {
                        setConfirmation({ kind: "event", event: menuEvent });
                        setMenuAnchor(null);
                    }}
                >
                    Remove event
                </MenuItem>
            </Menu>

            <EventDialog
                key={`${eventDialogOpen ? "open" : "closed"}-${selectedEvent?.id ?? "new"}`}
                open={eventDialogOpen}
                event={selectedEvent}
                onClose={() => setEventDialogOpen(false)}
                onSave={onSaveEvent}
            />

            {selectedEvent && (
                <ShiftDialog
                    key={`${shiftDialogOpen ? "open" : "closed"}-${selectedShift?.id ?? "new"}-${selectedEvent.id}`}
                    open={shiftDialogOpen}
                    event={selectedEvent}
                    shift={selectedShift}
                    onClose={() => setShiftDialogOpen(false)}
                    onSave={onSaveShift}
                />
            )}

            <ConfirmDialog
                open={Boolean(confirmation)}
                title={
                    confirmation?.kind === "shift"
                        ? "Remove this shift?"
                        : "Remove this event?"
                }
                description={
                    confirmation?.kind === "shift"
                        ? "This removes the shift and its volunteer assignments from the demo."
                        : "This removes the event, all of its shifts, and their assignments from the demo."
                }
                onCancel={() => setConfirmation(null)}
                onConfirm={confirmRemoval}
            />
        </Box>
    );
};

export default EventsPage;
