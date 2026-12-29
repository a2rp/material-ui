// AppShell.jsx - Keeps clinic navigation, route title, page content, and footer together.
import { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";
import {
    TbCalendarTime,
    TbClipboardList,
    TbHeartRateMonitor,
    TbLayoutDashboard,
    TbUsers,
    TbBuildingHospital,
} from "react-icons/tb";
import { clinic, navigationItems, pageTitles } from "../../config";
import Footer from "./Footer";

const icons = {
    overview: TbLayoutDashboard,
    appointments: TbCalendarTime,
    patients: TbUsers,
    team: TbHeartRateMonitor,
    guide: TbClipboardList,
};

function AppShell({ children }) {
    const { pathname } = useLocation();
    const pageTitle = pageTitles[pathname] ?? "Clinic overview";

    // Keep the browser tab label in sync with the visible route heading.
    useEffect(() => {
        document.title = `${pageTitle} | ${clinic.name}`;
    }, [pageTitle]);

    return (
        <Box className="app-layout">
            {/* The sidebar keeps the clinic's main workflows available on every route. */}
            <Box component="aside" className="sidebar">
                <NavLink className="brand-lockup" to="/" data-title="CareSlot overview">
                    <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
                    <span>
                        <strong>{clinic.name}</strong>
                        <small>{clinic.subtitle}</small>
                    </span>
                </NavLink>
                <Typography className="nav-caption">CLINIC WORKSPACE</Typography>
                <Box component="nav" className="side-nav" aria-label="Clinic navigation">
                    {navigationItems.map(({ to, label, icon }) => {
                        const Icon = icons[icon];
                        return (
                            <NavLink
                                key={to}
                                to={to}
                                end={to === "/"}
                                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                                data-title={label}
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                            </NavLink>
                        );
                    })}
                </Box>
                <Box className="sidebar-note">
                    <TbBuildingHospital aria-hidden="true" />
                    <span><strong>Willow Creek Clinic</strong><small>Demo workspace</small></span>
                </Box>
            </Box>

            {/* This column contains a route heading, its page, and the shared footer. */}
            <Box className="main-column">
                <Box component="header" className="topbar">
                    <Box>
                        <Typography className="topbar-title">{pageTitle}</Typography>
                        <Typography className="topbar-subtitle">{clinic.name} / Clinic operations</Typography>
                    </Box>
                    <Box className="clinic-status"><span className="online-dot" /> Clinic open</Box>
                </Box>
                <Box component="main" className="main-content">{children}</Box>
                <Footer />
            </Box>
        </Box>
    );
}

export default AppShell;
