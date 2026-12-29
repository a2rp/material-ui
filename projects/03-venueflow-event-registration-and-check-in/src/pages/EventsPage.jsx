// EventsPage.jsx
// Use: Browse upcoming and past events, begin a registration, and leave event feedback.
import { useState } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Rating, Stack, Tab, Tabs, Typography } from "@mui/material";
import { FiCalendar, FiChevronDown, FiMapPin, FiUsers } from "react-icons/fi";

import { events, formatEventDate } from "../data/eventSeed.js";
import ContentPanel from "../components/ui/ContentPanel.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const EventsPage = ({ registrations, ratings, onRegister, onRateEvent }) => {
    const [eventGroup, setEventGroup] = useState("upcoming");
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const visibleEvents = events.filter((event) => eventGroup === "upcoming" ? event.date >= todayKey : event.date < todayKey);

    return (
        <Box className="page-content">
            {/* PageIntro provides the shared location, title, and purpose for this route. */}
            <PageIntro eyebrow="EVENT CATALOG" title="Events" description="Review event details, manage registrations, and hear how past events went." icon={FiCalendar} />

            <ContentPanel className="events-panel">
                {/* Tabs keep future sign-ups separate from events that have already happened. */}
                <Tabs value={eventGroup} onChange={(_, value) => setEventGroup(value)} aria-label="Event time period" className="content-tabs">
                    <Tab value="upcoming" label={`Upcoming (${events.filter((event) => event.date >= todayKey).length})`} />
                    <Tab value="past" label={`Past (${events.filter((event) => event.date < todayKey).length})`} />
                </Tabs>

                {/* Each event card shows its details and the action for its current time period. */}
                <Box className="events-grid">
                    {visibleEvents.map((event) => {
                        const attendeeCount = registrations.filter((registration) => registration.eventId === event.id).length;
                        const availableSeats = Math.max(event.capacity - attendeeCount, 0);
                        return (
                            <ContentPanel key={event.id} className="event-card">
                                <Box className="event-card-topline">
                                    <StatusChip label={eventGroup === "upcoming" ? "Registration open" : "Completed"} tone={eventGroup === "upcoming" ? "success" : "neutral"} />
                                    <Typography className="event-category">{event.category}</Typography>
                                </Box>
                                <Typography component="h2" variant="h6" className="event-card-title">{event.title}</Typography>
                                <Typography className="event-card-description">{event.description}</Typography>
                                <Stack className="event-facts">
                                    <Box><FiCalendar aria-hidden="true" /><Typography>{formatEventDate(event.date)} · {event.startTime}</Typography></Box>
                                    <Box><FiMapPin aria-hidden="true" /><Typography>{event.venue}, {event.city}</Typography></Box>
                                    <Box><FiUsers aria-hidden="true" /><Typography>{attendeeCount} registered · {availableSeats} seats left</Typography></Box>
                                </Stack>
                                {eventGroup === "upcoming" ? (
                                    <Button variant="contained" onClick={() => onRegister(event.id)} className="event-register-button">Register attendee</Button>
                                ) : (
                                    <Box className="event-rating-row">
                                        <Box>
                                            <Typography variant="body2" fontWeight={650}>Your event rating</Typography>
                                            <Typography variant="caption" color="text.secondary">Help the organizers plan the next one.</Typography>
                                        </Box>
                                        <Rating value={ratings[event.id] ?? 0} onChange={(_, value) => value && onRateEvent(event.id, value)} aria-label={`Rate ${event.title}`} />
                                    </Box>
                                )}
                            </ContentPanel>
                        );
                    })}
                </Box>
            </ContentPanel>

            {/* Accordion keeps arrival advice available without taking space until requested. */}
            <Accordion className="event-help-accordion" disableGutters>
                <AccordionSummary expandIcon={<FiChevronDown aria-hidden="true" />} aria-controls="arrival-details-content" id="arrival-details-header">
                    <Box>
                        <Typography fontWeight={650}>What should attendees know before they arrive?</Typography>
                        <Typography variant="body2" color="text.secondary">A short checklist for a smoother event day.</Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails id="arrival-details-content">
                    <Box component="ul" className="arrival-checklist">
                        <li>Bring the registration email or share the email address used to sign up.</li>
                        <li>Check the event location and arrival time on the event card.</li>
                        <li>Ask the check-in desk if an attendee needs help finding a session.</li>
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};

export default EventsPage;
