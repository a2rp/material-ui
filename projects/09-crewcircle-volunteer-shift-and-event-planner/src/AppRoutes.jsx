/* AppRoutes.jsx - Lazy-loads CrewCircle pages and resets the route fallback on navigation. */
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const EventsPage = lazy(() => import("./pages/EventsPage.jsx"));
const VolunteersPage = lazy(() => import("./pages/VolunteersPage.jsx"));
const AssignmentsPage = lazy(() => import("./pages/AssignmentsPage.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = (props) => {
    const { pathname } = useLocation();

    return (
        <Suspense key={pathname} fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<OverviewPage {...props} />} />
                <Route path="/events" element={<EventsPage {...props} />} />
                <Route path="/volunteers" element={<VolunteersPage {...props} />} />
                <Route path="/assignments" element={<AssignmentsPage {...props} />} />
                <Route path="/guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
