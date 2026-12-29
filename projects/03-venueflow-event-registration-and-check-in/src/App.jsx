// App.jsx
// Use: Own the event desk's temporary data and connect shared actions to pages.
import { lazy, Suspense, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import useEventDeskState from "./hooks/useEventDeskState.js";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const RegistrationDialog = lazy(() => import("./components/app/RegistrationDialog.jsx"));

const App = () => {
    const { registrations, ratings, addRegistration, setCheckIn, setEventRating } = useEventDeskState();
    const [registrationOpen, setRegistrationOpen] = useState(false);
    const [defaultEventId, setDefaultEventId] = useState("");
    const [notice, setNotice] = useState("");

    // Open the same registration form from the overview or a specific event card.
    const openRegistration = (eventId = "") => {
        setDefaultEventId(eventId);
        setRegistrationOpen(true);
    };

    // Keep registrations in one owner so every route shows the same demo changes.
    const handleRegistration = (registration) => {
        addRegistration(registration);
        setRegistrationOpen(false);
        setNotice(`${registration.name} is registered for the event.`);
    };

    const handleCheckIn = (registration) => {
        const nextCheckedIn = !registration.checkedIn;
        setCheckIn(registration.id, nextCheckedIn);
        setNotice(nextCheckedIn ? `${registration.name} checked in.` : `Check-in for ${registration.name} was undone.`);
    };

    const handleEventRating = (eventId, rating) => {
        setEventRating(eventId, rating);
        setNotice("Thanks for sharing your event feedback.");
    };

    return (
        // AppShell keeps the shared navigation and footer around every route.
        <AppShell>
            {/* Routes receive only the shared data and actions their pages need. */}
            <AppRoutes
                registrations={registrations}
                ratings={ratings}
                onRegister={openRegistration}
                onCheckIn={handleCheckIn}
                onRateEvent={handleEventRating}
            />

            {/* Lazy loading keeps the form out of the first bundle; the fixed spinner fallback does not change page height. */}
            {registrationOpen && (
                <Suspense fallback={<LoadingSpinner />}>
                    <RegistrationDialog
                        key={`${registrationOpen}-${defaultEventId}`}
                        open={registrationOpen}
                        defaultEventId={defaultEventId}
                        onClose={() => setRegistrationOpen(false)}
                        onRegister={handleRegistration}
                    />
                </Suspense>
            )}

            {/* Snackbar gives a short, accessible confirmation after a change. */}
            <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice("")}>
                <Alert severity="success" variant="filled" onClose={() => setNotice("")}>
                    {notice}
                </Alert>
            </Snackbar>
        </AppShell>
    );
};

export default App;
