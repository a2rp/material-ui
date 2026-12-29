// File: AppRoutes.jsx
// Purpose: Lazy-load the three Stockwise pages and reset the loading boundary on route changes.

import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const InventoryPage = lazy(() => import("./pages/InventoryPage.jsx"));
const GuidePage = lazy(() => import("./pages/GuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ inventory }) => {
    const { pathname } = useLocation();

    return (
        <Suspense fallback={<LoadingSpinner />} key={pathname}>
            <Routes>
                <Route path="/" element={<OverviewPage inventory={inventory} />} />
                <Route path="/inventory" element={<InventoryPage inventory={inventory} />} />
                <Route path="/guide" element={<GuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
