// File: AppShell.jsx
// Purpose: Provide AwardPath branding, fixed navigation, responsive menu, and the shared footer.

import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Box, IconButton, Typography } from "@mui/material";
import { FiMenu, FiX } from "react-icons/fi";

import { appConfig } from "../../config.js";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const pageTitles = {
    "/": "Overview",
    "/applications": "Applications",
    "/reviews": "Reviews",
    "/guide": "Project guide",
};

const NavigationLinks = ({ onNavigate }) => (
    <nav className="workspace-nav" aria-label="Main navigation">
        <Typography component="p" className="workspace-nav__label">
            SCHOLARSHIP OFFICE
        </Typography>
        {appConfig.navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                    `workspace-nav__link${isActive ? " is-active" : ""}`
                }
                data-title={label}
                onClick={onNavigate}
            >
                <Icon aria-hidden="true" />
                <span>{label}</span>
            </NavLink>
        ))}
    </nav>
);

const Brand = ({ compact = false }) => (
    <NavLink
        to="/"
        className={`brand${compact ? " brand--compact" : ""}`}
        data-title="AwardPath overview"
    >
        <img src="/logo.png" alt="" />
        <span className="brand__copy">
            <strong>{appConfig.name}</strong>
            <small>Scholarship review desk</small>
        </span>
    </NavLink>
);

const AppShell = ({ children }) => {
    const { pathname } = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pageTitle = pageTitles[pathname] || "AwardPath";

    return (
        <Box className="app-shell">
            {/* Keep the desktop rail fixed so its logo does not move with page content. */}
            <Box component="aside" className="desktop-sidebar">
                <Brand />
                <NavigationLinks />
                <Box className="sidebar-workspace">
                    <span className="status-dot" aria-hidden="true" />
                    <span>
                        <strong>Demo workspace</strong>
                        <small>Changes reset on refresh</small>
                    </span>
                </Box>
            </Box>

            <Box component="main" className="app-main">
                <Box component="header" className="app-topbar">
                    <IconButton
                        className="mobile-menu-button"
                        aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                    >
                        {mobileMenuOpen ? <FiX /> : <FiMenu />}
                    </IconButton>
                    <Box className="mobile-brand-wrap">
                        <Brand compact />
                    </Box>
                    <Box className="topbar-page">
                        <Typography component="p" className="topbar-page__title">
                            {pageTitle}
                        </Typography>
                        <Typography component="p" className="topbar-page__crumb">
                            AwardPath <span aria-hidden="true">/</span> Scholarship office
                        </Typography>
                    </Box>
                    <Box className="topbar-status">
                        <span className="status-dot" aria-hidden="true" />
                        <span>Review cycle open</span>
                    </Box>
                </Box>

                <Box className="page-content">{children}</Box>
                <Footer />
            </Box>

            {/* The mobile menu overlays the page without locking body scroll. */}
            {mobileMenuOpen && (
                <>
                    <button
                        type="button"
                        className="mobile-menu-backdrop"
                        aria-label="Close navigation"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <Box className="mobile-menu-panel">
                        <NavigationLinks onNavigate={() => setMobileMenuOpen(false)} />
                        <Box className="sidebar-workspace">
                            <span className="status-dot" aria-hidden="true" />
                            <span>
                                <strong>Demo workspace</strong>
                                <small>Changes reset on refresh</small>
                            </span>
                        </Box>
                    </Box>
                </>
            )}

            <ScrollToTopButton />
        </Box>
    );
};

export default AppShell;
