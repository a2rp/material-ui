// AppRoutes.jsx - Lazy-loads clinic workflows and resets the spinner when the URL changes.
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoadingSpinner from "./components/ui/LoadingSpinner";

const OverviewPage = lazy(() => import("./pages/OverviewPage"));
const AppointmentsPage = lazy(() => import("./pages/AppointmentsPage"));
const PatientsPage = lazy(() => import("./pages/PatientsPage"));
const CareTeamPage = lazy(() => import("./pages/CareTeamPage"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function AppRoutes({ clinicState }) {
    const location = useLocation();

    return (
        // The pathname key makes each newly opened page get its own loading state.
        <Suspense key={location.pathname} fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<OverviewPage clinicState={clinicState} />} />
                <Route path="/appointments" element={<AppointmentsPage clinicState={clinicState} />} />
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="/care-team" element={<CareTeamPage clinicState={clinicState} />} />
                <Route path="/guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}

export default AppRoutes;
