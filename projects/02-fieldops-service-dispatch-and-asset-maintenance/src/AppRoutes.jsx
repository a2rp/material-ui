/* AppRoutes.jsx - Lazily loads each FieldOps workflow and shows the shared spinner while it loads. */
import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";

const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const DispatchPage = lazy(() => import("./pages/DispatchPage.jsx"));
const WorkOrdersPage = lazy(() => import("./pages/WorkOrdersPage.jsx"));
const AssetsPage = lazy(() => import("./pages/AssetsPage.jsx"));
const GuidePage = lazy(() => import("./pages/GuidePage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

const AppRoutes = ({ workOrders, technicians, saveWorkOrder, updateWorkOrder, removeWorkOrder }) => {
    const location = useLocation();

    // The pathname key restarts the shared spinner for every route change.
    return (
        <Suspense key={location.pathname} fallback={<LoadingSpinner />}>
            {/* Routes matches the browser address to one page component below. */}
            <Routes>
                <Route path="/" element={<OverviewPage workOrders={workOrders} />} />
                <Route path="/dispatch" element={<DispatchPage workOrders={workOrders} technicians={technicians} saveWorkOrder={saveWorkOrder} updateWorkOrder={updateWorkOrder} />} />
                <Route path="/work-orders" element={<WorkOrdersPage workOrders={workOrders} technicians={technicians} saveWorkOrder={saveWorkOrder} removeWorkOrder={removeWorkOrder} />} />
                <Route path="/assets" element={<AssetsPage workOrders={workOrders} />} />
                <Route path="/guide" element={<GuidePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
