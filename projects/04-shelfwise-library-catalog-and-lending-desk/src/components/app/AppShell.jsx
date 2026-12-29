// File: AppShell.jsx
// Purpose: Provide the responsive navigation, page area, footer, and app feedback message.

import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Alert, Box, Snackbar, Typography } from "@mui/material";
import { FiBookOpen, FiCalendar, FiGrid, FiInfo, FiLayers, FiMenu, FiX } from "react-icons/fi";

import { appConfig } from "../../config.js";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navIcons = {
    overview: FiGrid,
    catalog: FiBookOpen,
    loans: FiCalendar,
    guide: FiInfo,
};

const AppShell = ({ children, notice, onCloseNotice }) => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const currentPage = appConfig.routes.find((route) => route.path === location.pathname);

    return (
        <Box className="app-shell">
            <Box component="aside" className={`sidebar${mobileMenuOpen ? " sidebar--open" : ""}`}>
                <Box className="brand-lockup">
                    {/* Keep the shared starter logo consistent across every project. */}
                    <img className="brand-lockup__mark" src="/logo.png" alt="" />
                    <Box>
                        <Typography className="brand-lockup__name">{appConfig.name}</Typography>
                        <Typography className="brand-lockup__description">Library desk</Typography>
                    </Box>
                </Box>
                <Typography className="sidebar__label">LIBRARY WORKSPACE</Typography>
                <Box component="nav" className="sidebar__nav" aria-label="Main navigation">
                    {appConfig.routes.map(({ path, label, icon }) => {
                        const Icon = navIcons[icon] || FiLayers;
                        return (
                            <NavLink
                                key={path}
                                to={path}
                                end={path === "/"}
                                className={({ isActive }) =>
                                    `nav-link${isActive ? " nav-link--active" : ""}`
                                }
                                data-title={label}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                            </NavLink>
                        );
                    })}
                </Box>
                <Box className="sidebar__note">
                    <span className="sidebar__status-dot" />
                    <Box>
                        <Typography>Demo library</Typography>
                        <Typography>Changes reset on refresh</Typography>
                    </Box>
                </Box>
            </Box>

            <Box className="app-main">
                <Box component="header" className="topbar">
                    <button
                        className="mobile-menu-button"
                        type="button"
                        onClick={() => setMobileMenuOpen((open) => !open)}
                        aria-expanded={mobileMenuOpen}
                        aria-label="Toggle navigation"
                    >
                        {mobileMenuOpen ? (
                            <FiX aria-hidden="true" />
                        ) : (
                            <FiMenu aria-hidden="true" />
                        )}
                    </button>
                    <Box>
                        <Typography className="topbar__title">
                            {currentPage?.label || "Shelfwise"}
                        </Typography>
                        <Typography className="topbar__breadcrumb">
                            Shelfwise <span>/</span> Library operations
                        </Typography>
                    </Box>
                    <Box className="topbar__status">
                        <span /> Circulation desk open
                    </Box>
                </Box>

                <Box component="main" className="page-area">
                    {children}
                </Box>
                <Footer />
            </Box>

            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={3600}
                onClose={onCloseNotice}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert onClose={onCloseNotice} severity="success" variant="filled">
                    {notice}
                </Alert>
            </Snackbar>
            <ScrollToTopButton />
        </Box>
    );
};

export default AppShell;
