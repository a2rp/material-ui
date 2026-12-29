// useEventDeskState.js
// Use: Keep demo registrations, check-in updates, and event ratings in React memory.
import { useState } from "react";

import { initialRegistrations } from "../data/eventSeed.js";

const useEventDeskState = () => {
    const [registrations, setRegistrations] = useState(initialRegistrations);
    const [ratings, setRatings] = useState({});

    // New sign-ups appear in both the registrations list and check-in search.
    const addRegistration = (registration) => {
        setRegistrations((currentRegistrations) => [
            { ...registration, id: `attendee-${Date.now()}`, checkedIn: false },
            ...currentRegistrations,
        ]);
    };

    // The check-in route can also undo a check-in when a visitor selects the wrong person.
    const setCheckIn = (registrationId, checkedIn) => {
        setRegistrations((currentRegistrations) => currentRegistrations.map((registration) =>
            registration.id === registrationId ? { ...registration, checkedIn } : registration,
        ));
    };

    // Ratings are kept for this page session only and reset when the app reloads.
    const setEventRating = (eventId, value) => {
        setRatings((currentRatings) => ({ ...currentRatings, [eventId]: value }));
    };

    return { registrations, ratings, addRegistration, setCheckIn, setEventRating };
};

export default useEventDeskState;
