// Keeps the four main destinations lazy-loaded while preserving the starter's route transition boundary.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CircularProgress } from "@mui/material";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const ReservationsPage = lazy(() => import("./pages/ReservationsPage.jsx"));
const RoomsPage = lazy(() => import("./pages/RoomsPage.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ reservations, rooms, onAddReservation, onUpdateReservation, onUpdateRoom }) => {
    const { pathname } = useLocation();

    return (
        <Suspense
            fallback={
                <div className="page-loading" role="status" aria-label="Loading page">
                    <CircularProgress size={24} />
                </div>
            }
            key={pathname}
        >
            <Routes>
                <Route path="/" element={<OverviewPage reservations={reservations} rooms={rooms} />} />
                <Route
                    path="/reservations"
                    element={
                        <ReservationsPage
                            reservations={reservations}
                            rooms={rooms}
                            onAddReservation={onAddReservation}
                            onUpdateReservation={onUpdateReservation}
                        />
                    }
                />
                <Route
                    path="/rooms"
                    element={<RoomsPage reservations={reservations} rooms={rooms} onUpdateRoom={onUpdateRoom} />}
                />
                <Route path="/guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
