/* App.jsx - Owns CrewCircle's in-memory records and shared workflow handlers. */
import { useState } from "react";
import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import {
    createId,
    createVolunteerPortrait,
    initialEvents,
    initialVolunteers,
} from "./data/crewData.js";

const App = () => {
    const [events, setEvents] = useState(initialEvents);
    const [volunteers, setVolunteers] = useState(initialVolunteers);
    const [notice, setNotice] = useState(null);

    // All edits stay in React state. This frontend demo does not save to a server.
    const notify = (message, severity = "success") => {
        setNotice({ id: Date.now(), message, severity });
    };

    const saveEvent = (event) => {
        if (event.id) {
            setEvents((currentEvents) =>
                currentEvents.map((currentEvent) =>
                    currentEvent.id === event.id
                        ? { ...currentEvent, ...event }
                        : currentEvent,
                ),
            );
            notify("Event details updated.");
            return;
        }

        setEvents((currentEvents) => [
            {
                ...event,
                id: createId("event"),
                shifts: [],
            },
            ...currentEvents,
        ]);
        notify("Event created. Add a shift when you are ready.");
    };

    const deleteEvent = (eventId) => {
        setEvents((currentEvents) =>
            currentEvents.filter((event) => event.id !== eventId),
        );
        notify("Event and its shifts removed.");
    };

    const saveShift = (eventId, shift) => {
        const currentShift = events
            .find((event) => event.id === eventId)
            ?.shifts.find((existingShift) => existingShift.id === shift.id);

        if (currentShift && shift.capacity < currentShift.volunteerIds.length) {
            const assignedCount = currentShift.volunteerIds.length;
            notify(
                `This shift already has ${assignedCount} assigned volunteers. ` +
                    "Increase capacity or remove assignments first.",
                "warning",
            );
            return false;
        }

        setEvents((currentEvents) =>
            currentEvents.map((event) => {
                if (event.id !== eventId) {
                    return event;
                }

                const existingShift = event.shifts.some(
                    (currentShift) => currentShift.id === shift.id,
                );

                return {
                    ...event,
                    shifts: existingShift
                        ? event.shifts.map((currentShift) =>
                              currentShift.id === shift.id
                                  ? { ...currentShift, ...shift }
                                  : currentShift,
                          )
                        : [...event.shifts, { ...shift, id: createId("shift") }],
                };
            }),
        );
        notify(shift.id ? "Shift details updated." : "Shift added to the event.");
        return true;
    };

    const deleteShift = (eventId, shiftId) => {
        setEvents((currentEvents) =>
            currentEvents.map((event) =>
                event.id === eventId
                    ? {
                          ...event,
                          shifts: event.shifts.filter(
                              (shift) => shift.id !== shiftId,
                          ),
                      }
                    : event,
            ),
        );
        notify("Shift removed.");
    };

    const saveVolunteer = (volunteer) => {
        if (volunteer.id) {
            setVolunteers((currentVolunteers) =>
                currentVolunteers.map((currentVolunteer) =>
                    currentVolunteer.id === volunteer.id
                        ? {
                              ...currentVolunteer,
                              ...volunteer,
                              avatar:
                                  currentVolunteer.name === volunteer.name
                                      ? currentVolunteer.avatar
                                      : createVolunteerPortrait(volunteer.name),
                          }
                        : currentVolunteer,
                ),
            );
            notify("Volunteer details updated.");
            return;
        }

        setVolunteers((currentVolunteers) => [
            {
                ...volunteer,
                id: createId("vol"),
                avatar: createVolunteerPortrait(volunteer.name),
            },
            ...currentVolunteers,
        ]);
        notify("Volunteer added to the roster.");
    };

    const deleteVolunteer = (volunteerId) => {
        setVolunteers((currentVolunteers) =>
            currentVolunteers.filter(
                (volunteer) => volunteer.id !== volunteerId,
            ),
        );
        setEvents((currentEvents) =>
            currentEvents.map((event) => ({
                ...event,
                shifts: event.shifts.map((shift) => ({
                    ...shift,
                    volunteerIds: shift.volunteerIds.filter(
                        (assignedId) => assignedId !== volunteerId,
                    ),
                })),
            })),
        );
        notify("Volunteer removed from the roster and assignments.");
    };

    const updateShiftAssignments = (eventId, shiftId, nextVolunteerIds) => {
        const selectedEvent = events.find((event) => event.id === eventId);
        const selectedShift = selectedEvent?.shifts.find(
            (shift) => shift.id === shiftId,
        );

        if (!selectedShift || nextVolunteerIds.length > selectedShift.capacity) {
            notify(
                "This shift is full. Increase its capacity before adding more volunteers.",
                "warning",
            );
            return false;
        }

        setEvents((currentEvents) =>
            currentEvents.map((event) => {
                if (event.id !== eventId) {
                    return event;
                }

                return {
                    ...event,
                    shifts: event.shifts.map((shift) => {
                        if (shift.id !== shiftId) {
                            return shift;
                        }

                        return { ...shift, volunteerIds: nextVolunteerIds };
                    }),
                };
            }),
        );

        notify("Shift assignments updated.");
        return true;
    };

    return (
        <AppShell
            notice={notice}
            onCloseNotice={() => setNotice(null)}
        >
            <AppRoutes
                events={events}
                volunteers={volunteers}
                notify={notify}
                onSaveEvent={saveEvent}
                onDeleteEvent={deleteEvent}
                onSaveShift={saveShift}
                onDeleteShift={deleteShift}
                onSaveVolunteer={saveVolunteer}
                onDeleteVolunteer={deleteVolunteer}
                onUpdateShiftAssignments={updateShiftAssignments}
            />
        </AppShell>
    );
};

export default App;
