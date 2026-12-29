// AppRoutes.jsx
// Use: Declare the VenueFlow routes and load each page only when it is visited.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const EventsPage = lazy(() => import("./pages/EventsPage.jsx"));
const RegistrationsPage = lazy(() => import("./pages/RegistrationsPage.jsx"));
const CheckInPage = lazy(() => import("./pages/CheckInPage.jsx"));
const GuidePage = lazy(() => import("./pages/GuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ registrations, ratings, onRegister, onCheckIn, onRateEvent }) => {
    const location = useLocation();

    return (
        // A pathname key starts the spinner again when the visitor changes pages.
        <Suspense key={location.pathname} fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<OverviewPage registrations={registrations} onRegister={onRegister} />} />
                <Route path="/events" element={<EventsPage registrations={registrations} ratings={ratings} onRegister={onRegister} onRateEvent={onRateEvent} />} />
                <Route path="/registrations" element={<RegistrationsPage registrations={registrations} onCheckIn={onCheckIn} />} />
                <Route path="/check-in" element={<CheckInPage registrations={registrations} onCheckIn={onCheckIn} />} />
                <Route path="/guide" element={<GuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
