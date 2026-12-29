/* AppShell.jsx - Provides FieldOps navigation, page framing, and the shared footer. */
import { NavLink } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import { FiActivity, FiCalendar, FiClipboard, FiGrid, FiMapPin } from "react-icons/fi";
import AppRoutes from "../../AppRoutes.jsx";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navigation = [
    ["Overview", "/", FiGrid], ["Dispatch", "/dispatch", FiCalendar],
    ["Work orders", "/work-orders", FiClipboard], ["Sites and assets", "/assets", FiMapPin], ["Project guide", "/guide", FiActivity],
];

const AppShell = ({ workOrders, technicians, saveWorkOrder, updateWorkOrder, removeWorkOrder }) => (
    <Box className="app-shell">
        {/* The sidebar stays available while route content changes in the main panel. */}
        <aside className="sidebar">
            <NavLink className="brand" to="/" aria-label="FieldOps overview">
                <img className="brand-mark" src="/fieldops-mark.svg" alt="" />
                <span><strong>FieldOps</strong><small>Service workspace</small></span>
            </NavLink>
            <Typography className="nav-label">OPERATIONS</Typography>
            <nav className="main-nav" aria-label="Main navigation">
                {navigation.map(([label, path, Icon]) => <NavLink key={path} to={path} end={path === "/"} data-title={label}><Icon aria-hidden="true" /><span>{label}</span></NavLink>)}
            </nav>
            <Box className="sidebar-note"><span className="online-dot" /> Demo workspace</Box>
        </aside>
        {/* Every screen shares the top status bar, route area, and separate footer. */}
        <Box className="app-content">
            <header className="topbar"><Stack direction="row" spacing={1} sx={{ alignItems: "center" }}><FiActivity /><span>Field operations</span></Stack><span className="topbar-status"><i /> All systems ready</span></header>
            <main className="page-content">
                <AppRoutes workOrders={workOrders} technicians={technicians} saveWorkOrder={saveWorkOrder} updateWorkOrder={updateWorkOrder} removeWorkOrder={removeWorkOrder} />
            </main>
            <Footer />
            <ScrollToTopButton />
        </Box>
    </Box>
);

export default AppShell;
