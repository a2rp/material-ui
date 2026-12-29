// RegistrationsPage.jsx
// Use: Search the attendee list, filter by arrival status, and update check-ins.
import { useState } from "react";
import { Avatar, Box, Button, Tab, Tabs, Typography } from "@mui/material";
import { FiCheckCircle, FiClock, FiUsers } from "react-icons/fi";

import { formatEventDate, getEventById } from "../data/eventSeed.js";
import ContentPanel from "../components/ui/ContentPanel.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import AttendeeSearch from "../components/ui/AttendeeSearch.jsx";

const RegistrationsPage = ({ registrations, onCheckIn }) => {
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchText, setSearchText] = useState("");
    const [selectedAttendee, setSelectedAttendee] = useState(null);
    const checkedInCount = registrations.filter((registration) => registration.checkedIn).length;
    const options = registrations.map((registration) => ({ ...registration, label: `${registration.name} · ${registration.email}` }));
    const visibleRegistrations = registrations.filter((registration) => {
        const matchesStatus = statusFilter === "all" || (statusFilter === "checked-in" ? registration.checkedIn : !registration.checkedIn);
        const searchValue = searchText.trim().toLowerCase();
        const matchesSearch = !searchValue
            || `${registration.name} ${registration.email} ${registration.organization}`.toLowerCase().includes(searchValue);
        const matchesSelected = !selectedAttendee || registration.id === selectedAttendee.id;
        return matchesStatus && matchesSearch && matchesSelected;
    });

    return (
        <Box className="page-content">
            {/* Shared page intro identifies the attendee directory and its main task. */}
            <PageIntro eyebrow="ATTENDEE DIRECTORY" title="Registrations" description="Find an attendee, review their event details, and update their arrival status." icon={FiUsers} />

            {/* The panel keeps search, status filters, and attendee rows in one surface. */}
            <ContentPanel className="registrations-panel">
                <Box className="registration-toolbar">
                    {/* Shared Autocomplete searches an attendee by name, email, or organization. */}
                    <AttendeeSearch
                        className="attendee-search"
                        options={options}
                        value={selectedAttendee}
                        inputValue={searchText}
                        onSelect={setSelectedAttendee}
                        onInputChange={(value, reason) => {
                            setSearchText(value);
                            if (reason === "input" || reason === "clear") setSelectedAttendee(null);
                        }}
                        label="Search attendees"
                        placeholder="Name, email, or organization"
                    />
                    <Box className="registration-counts">
                        <Typography><strong>{registrations.length}</strong> registrations</Typography>
                        <Typography><strong>{checkedInCount}</strong> checked in</Typography>
                    </Box>
                </Box>

                {/* Tabs filter the same attendees shown in the list below. */}
                <Tabs value={statusFilter} onChange={(_, value) => setStatusFilter(value)} aria-label="Filter registrations by check-in status" className="content-tabs">
                    <Tab value="all" label={`All (${registrations.length})`} />
                    <Tab value="registered" label={`Not checked in (${registrations.length - checkedInCount})`} />
                    <Tab value="checked-in" label={`Checked in (${checkedInCount})`} />
                </Tabs>

                {/* Each row shows attendee details and a check-in or undo action. */}
                <Box className="registration-list">
                    {visibleRegistrations.length ? visibleRegistrations.map((registration) => {
                        const event = getEventById(registration.eventId);
                        const initials = registration.name.split(" ").map((part) => part[0]).slice(0, 2).join("");
                        const selectedSessions = event?.sessions.filter((session) => registration.sessionIds.includes(session.id)) ?? [];
                        return (
                            <Box className="attendee-row" key={registration.id}>
                                <Avatar className="attendee-avatar">{initials}</Avatar>
                                <Box className="attendee-main">
                                    <Box className="attendee-name-line">
                                        <Typography fontWeight={650}>{registration.name}</Typography>
                                        <StatusChip label={registration.checkedIn ? "Checked in" : "Registered"} tone={registration.checkedIn ? "success" : "info"} />
                                    </Box>
                                    <Typography variant="body2" color="text.secondary">{registration.email} · {registration.organization || "Independent attendee"}</Typography>
                                    <Typography variant="body2" className="attendee-event-detail">{event?.title ?? "Event unavailable"} · {event ? formatEventDate(event.date) : ""}</Typography>
                                    {selectedSessions.length > 0 && (
                                        <Box className="session-chip-row">
                                            {selectedSessions.map((session) => <StatusChip key={session.id} label={session.title} tone="neutral" />)}
                                        </Box>
                                    )}
                                </Box>
                                <Button
                                    variant={registration.checkedIn ? "outlined" : "contained"}
                                    onClick={() => onCheckIn(registration)}
                                    startIcon={registration.checkedIn ? <FiClock aria-hidden="true" /> : <FiCheckCircle aria-hidden="true" />}
                                    className="attendee-action button-with-icon"
                                >
                                    {registration.checkedIn ? "Undo check-in" : "Check in"}
                                </Button>
                            </Box>
                        );
                    }) : (
                        <Box className="empty-state">
                            <FiUsers aria-hidden="true" />
                            <Typography fontWeight={650}>No registrations match</Typography>
                            <Typography color="text.secondary" variant="body2">Clear the search or choose another status tab.</Typography>
                        </Box>
                    )}
                </Box>
            </ContentPanel>
        </Box>
    );
};

export default RegistrationsPage;
