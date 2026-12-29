// File: AppRoutes.jsx
// Purpose: Register lazy-loaded app pages and show a small spinner while a route loads.

import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { appConfig } from "./config.js";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Create lazy page types once so normal app updates do not remount the active page.
const routePages = appConfig.routes.map(({ path, load }) => ({ path, Page: lazy(load) }));

const AppRoutes = ({ desk }) => {
    const { pathname } = useLocation();

    // Start each new screen at its heading while in-page guide links keep their own scroll.
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);

    return (
        <Suspense key={pathname} fallback={<LoadingSpinner />}>
            <Routes>
                {routePages.map(({ path, Page }) => (
                    <Route key={path} path={path} element={<Page desk={desk} />} />
                ))}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
