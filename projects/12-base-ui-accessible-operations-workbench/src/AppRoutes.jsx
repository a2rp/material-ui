// AppRoutes.jsx: Declares the lazy route pages and resets scroll on navigation.
import { lazy, Suspense, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import RouteLoading from "./components/ui/RouteLoading.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const RequestsPage = lazy(() => import("./pages/RequestsPage.jsx"));
const PreferencesPage = lazy(() => import("./pages/PreferencesPage.jsx"));
const PatternsPage = lazy(() => import("./pages/PatternsPage.jsx"));
const ProjectGuidePage = lazy(() => import("./pages/ProjectGuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ requests, setRequests, preferences, setPreferences }) => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <Suspense fallback={<RouteLoading />} key={pathname}>
      <Routes>
        <Route path="/" element={<OverviewPage requests={requests} />} />
        <Route
          path="/requests"
          element={
            <RequestsPage requests={requests} setRequests={setRequests} />
          }
        />
        <Route
          path="/preferences"
          element={
            <PreferencesPage
              requests={requests}
              setRequests={setRequests}
              preferences={preferences}
              setPreferences={setPreferences}
            />
          }
        />
        <Route path="/patterns" element={<PatternsPage />} />
        <Route path="/guide" element={<ProjectGuidePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
