// File: AppRoutes.jsx
// Purpose: Lazy-load each ClearCents page and match it to its URL.

import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { appConfig } from "./config.js";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Build one lazy page component from each route entry in the app config.
const routePages = appConfig.routes.map((route) => ({
    ...route,
    Page: lazy(route.load),
}));

const AppRoutes = ({ budgetState }) => {
    const { pathname } = useLocation();

    // The key resets the spinner boundary whenever the user changes pages.
    return (
        <Suspense fallback={<LoadingSpinner />} key={pathname}>
            <Routes>
                {routePages.map(({ path, Page }) => (
                    <Route key={path} path={path} element={<Page budgetState={budgetState} />} />
                ))}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
