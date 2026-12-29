// File: AppRoutes.jsx
// Purpose: Lazy-load each AwardPath route and reset the small loading fallback on navigation.

import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const ApplicationsPage = lazy(() => import("./pages/ApplicationsPage.jsx"));
const ReviewsPage = lazy(() => import("./pages/ReviewsPage.jsx"));
const GuidePage = lazy(() => import("./pages/GuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ applications, onUpdateApplication }) => {
    const { pathname } = useLocation();

    return (
        <Suspense fallback={<LoadingSpinner />} key={pathname}>
            <Routes>
                <Route
                    path="/"
                    element={<OverviewPage applications={applications} />}
                />
                <Route
                    path="/applications"
                    element={<ApplicationsPage applications={applications} />}
                />
                <Route
                    path="/reviews"
                    element={
                        <ReviewsPage
                            applications={applications}
                            onUpdateApplication={onUpdateApplication}
                        />
                    }
                />
                <Route path="/guide" element={<GuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
