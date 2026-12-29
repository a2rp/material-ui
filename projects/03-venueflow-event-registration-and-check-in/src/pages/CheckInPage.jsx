// CheckInPage.jsx
// Use: Quickly find a registered attendee and confirm or undo their event arrival.
import { useMemo, useState } from "react";
import { Avatar, Box, Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { FiCalendar as FiCalendarIcon, FiCheck, FiCheckCircle, FiClock, FiMapPin, FiSearch, FiUsers as FiUsersIcon } from "react-icons/fi";

import { events, formatEventDate, getEventById } from "../data/eventSeed.js";
import ContentPanel from "../components/ui/ContentPanel.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import AttendeeSearch from "../components/ui/AttendeeSearch.jsx";

const CheckInPage = ({ registrations, onCheckIn }) => {
    const [eventFilter, setEventFilter] = useState("all");
    const [searchText, setSearchText] = useState("");
    const [selectedAttendeeId, setSelectedAttendeeId] = useState("");

    const visibleAttendees = useMemo(() => registrations.filter((registration) => eventFilter === "all" || registration.eventId === eventFilter), [eventFilter, registrations]);
    const options = visibleAttendees.map((registration) => ({ ...registration, label: `${registration.name} · ${registration.email}` }));
    const recentCheckIns = visibleAttendees.filter((registration) => registration.checkedIn).slice(0, 5);
    const selectedAttendee = registrations.find((registration) => registration.id === selectedAttendeeId) ?? null;
    const selectedOption = options.find((registration) => registration.id === selectedAttendeeId) ?? null;
    const selectedEvent = selectedAttendee ? getEventById(selectedAttendee.eventId) : null;

    const chooseEvent = (eventId) => {
        setEventFilter(eventId);
        setSelectedAttendeeId("");
        setSearchText("");
    };

    return (
        <Box className="page-content">
            {/* Shared page intro explains the arrival desk workflow. */}
            <PageIntro eyebrow="ARRIVAL DESK" title="Check-in" description="Search the attendee list by name or email, then confirm the person at the door." icon={FiCheckCircle} />

            {/* Event selection narrows the attendee autocomplete to one event when needed. */}
            <ContentPanel className="checkin-panel">
                <Box className="checkin-search-heading">
                    <Box>
                        <Typography component="h2" variant="h6">Find an attendee</Typography>
                        <Typography variant="body2" color="text.secondary">Choose an event first, then search its registration list.</Typography>
                    </Box>
                    <Box className="checkin-heading-icon" aria-hidden="true"><FiSearch /></Box>
                </Box>
                <Box className="checkin-search-controls">
                    <TextField select label="Event" value={eventFilter} onChange={(event) => chooseEvent(event.target.value)} fullWidth slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}>
                        <MenuItem value="all">All events</MenuItem>
                        {events.map((event) => <MenuItem key={event.id} value={event.id}>{event.title}</MenuItem>)}
                    </TextField>
                    <AttendeeSearch
                        options={options}
                        value={selectedOption}
                        inputValue={searchText}
                        onSelect={(value) => setSelectedAttendeeId(value?.id ?? "")}
                        onInputChange={(value, reason) => {
                            setSearchText(value);
                            if (reason === "input" || reason === "clear") setSelectedAttendeeId("");
                        }}
                        label="Search by name or email"
                        placeholder="Start typing an attendee name"
                    />
                </Box>

                {/* A selected attendee shows the event details before check-in is changed. */}
                {selectedAttendee && selectedEvent ? (
                    <Box className="selected-attendee-card">
                        <Avatar className="selected-attendee-avatar">{selectedAttendee.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</Avatar>
                        <Box className="selected-attendee-copy">
                            <Box className="attendee-name-line">
                                <Typography component="h3" variant="h6">{selectedAttendee.name}</Typography>
                                <StatusChip label={selectedAttendee.checkedIn ? "Checked in" : "Ready to check in"} tone={selectedAttendee.checkedIn ? "success" : "info"} />
                            </Box>
                            <Typography color="text.secondary">{selectedAttendee.email} · {selectedAttendee.organization || "Independent attendee"}</Typography>
                            <Stack className="selected-event-details">
                                <Box><FiCalendarIcon aria-hidden="true" /><Typography>{selectedEvent.title}</Typography></Box>
                                <Box><FiMapPin aria-hidden="true" /><Typography>{formatEventDate(selectedEvent.date)} · {selectedEvent.venue}</Typography></Box>
                            </Stack>
                        </Box>
                        <Button
                            variant="contained"
                            color={selectedAttendee.checkedIn ? "inherit" : "primary"}
                            onClick={() => onCheckIn(selectedAttendee)}
                            startIcon={selectedAttendee.checkedIn ? <FiClock aria-hidden="true" /> : <FiCheck aria-hidden="true" />}
                            className="button-with-icon"
                        >
                            {selectedAttendee.checkedIn ? "Undo check-in" : "Confirm check-in"}
                        </Button>
                    </Box>
                ) : (
                    <Box className="checkin-empty-state">
                        <Box className="checkin-empty-icon" aria-hidden="true"><FiUsersIcon /></Box>
                        <Typography fontWeight={650}>Ready for the next arrival</Typography>
                        <Typography variant="body2" color="text.secondary">Select a name from search to review the event and check-in status.</Typography>
                    </Box>
                )}
            </ContentPanel>

            {/* The second panel gives the desk a short list of completed arrivals. */}
            <ContentPanel className="recent-checkins-panel">
                <Box className="panel-heading-row">
                    <Box>
                    <Typography component="h2" variant="h6">Checked-in attendees</Typography>
                        <Typography variant="body2" color="text.secondary">People currently marked as checked in.</Typography>
                    </Box>
                    <StatusChip label={`${recentCheckIns.length} checked in`} tone="success" />
                </Box>
                <Stack className="recent-checkin-list">
                    {recentCheckIns.length ? recentCheckIns.map((registration) => {
                        const event = getEventById(registration.eventId);
                        return (
                            <Box className="recent-checkin-row" key={registration.id}>
                                <Avatar className="recent-checkin-avatar">{registration.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</Avatar>
                                <Box className="recent-checkin-copy">
                                    <Typography fontWeight={650}>{registration.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">{event?.title ?? "Event unavailable"}</Typography>
                                </Box>
                                <StatusChip label="Checked in" tone="success" />
                            </Box>
                        );
                    }) : <Typography color="text.secondary">No arrivals have been checked in for this event filter.</Typography>}
                </Stack>
            </ContentPanel>
        </Box>
    );
};

export default CheckInPage;
