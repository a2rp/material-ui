// src/AppRoutes.jsx defines Frameboard's five focused routes.
import { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const CampaignsPage = lazy(() => import("./pages/CampaignsPage.jsx"));
const AssetsPage = lazy(() => import("./pages/AssetsPage.jsx"));
const InsightsPage = lazy(() => import("./pages/InsightsPage.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const RouteFallback = () => (
    <Box className="route-loader" role="status" aria-label="Loading page">
        <CircularProgress size={28} />
    </Box>
);

const AppRoutes = (props) => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<RouteFallback />}>
            <Routes>
                <Route path="/" element={<OverviewPage {...props} />} />
                <Route path="/campaigns" element={<CampaignsPage {...props} />} />
                <Route path="/assets" element={<AssetsPage {...props} />} />
                <Route path="/insights" element={<InsightsPage {...props} />} />
                <Route path="/guide" element={<ProjectGuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
