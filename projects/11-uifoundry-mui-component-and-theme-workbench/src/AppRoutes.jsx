// AppRoutes.jsx: Defines the five lazy-loaded workbench routes.
import { lazy, Suspense, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CircularProgress } from "@mui/material";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const ComponentCatalogPage = lazy(() => import("./pages/ComponentCatalogPage.jsx"));
const PatternReviewPage = lazy(() => import("./pages/PatternReviewPage.jsx"));
const ThemeWorkbenchPage = lazy(() => import("./pages/ThemeWorkbenchPage.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const RouteLoading = () => (
    <div className="route-loading" aria-label="Loading page">
        <CircularProgress size={28} />
    </div>
);

const AppRoutes = ({ themeSettings, onThemeSettingsChange }) => {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    return (
        <Suspense fallback={<RouteLoading />} key={pathname}>
            <Routes>
                <Route path="/" element={<OverviewPage />} />
                <Route path="/catalog" element={<ComponentCatalogPage />} />
                <Route path="/patterns" element={<PatternReviewPage />} />
                <Route
                    path="/theme"
                    element={
                        <ThemeWorkbenchPage
                            settings={themeSettings}
                            onSettingsChange={onThemeSettingsChange}
                        />
                    }
                />
                <Route path="/guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
