// AppRoutes.jsx: Defines lazy-loaded page routes and their loading fallback.
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import LoadingSpinner from "./components/ui/LoadingSpinner";
import { config } from "./config";

const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
// Route modules are loaded only when a visitor opens the matching page.
const routes = config.routes.map(({ path, load }) => ({
    path,
    Component: lazy(load),
}));

const AppRoutes = ({ workspaceState }) => {
    const location = useLocation();

    return (
        // The pathname key restarts the spinner when navigation changes routes.
        <Suspense
            key={location.pathname}
            fallback={<LoadingSpinner />}
        >
            <Routes>
                {/* Send the site root to the first useful workspace page. */}
                <Route path="/" element={<Navigate to="/overview" replace />} />
                {routes.map(({ path, Component }) => (
                    <Route key={path} path={path} element={<Component {...workspaceState} />} />
                ))}
                {/* Any URL not listed above gets a friendly not-found page. */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
