// File: AppShell.jsx
// Purpose: Keep Stockwise branding, fixed desktop navigation, responsive navigation, and page routes together.

import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Box, IconButton, Typography } from "@mui/material";
import { FiBookOpen, FiGrid, FiMenu, FiPackage, FiX } from "react-icons/fi";

import AppRoutes from "../../AppRoutes.jsx";
import { appConfig } from "../../config.js";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const pageTitles = {
    "/": "Overview",
    "/inventory": "Inventory",
    "/guide": "Project guide",
};

const navigationIcons = {
    overview: FiGrid,
    inventory: FiPackage,
    guide: FiBookOpen,
};

const NavigationLinks = ({ onNavigate }) => (
    <nav className="workspace-nav" aria-label="Main navigation">
        <Typography className="workspace-nav__label">Workspace</Typography>
        {appConfig.navigation.map(({ label, path, icon }) => {
            const Icon = navigationIcons[icon];

            return (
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
            );
        })}
    </nav>
);

const Brand = ({ compact = false }) => (
    <NavLink to="/" className={`brand${compact ? " brand--compact" : ""}`} data-title="Stockwise overview">
        <img src="/logo.png" alt="" />
        <span className="brand__copy">
            <strong>{appConfig.name}</strong>
            <small>{appConfig.workspace} inventory</small>
        </span>
    </NavLink>
);

const AppShell = ({ inventory }) => {
    const { pathname } = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pageTitle = pageTitles[pathname] || "Stockwise";

    return (
        <Box className="app-shell">
            {/* The desktop rail stays fixed while the main content scrolls. */}
            <Box component="aside" className="desktop-sidebar">
                <Brand />
                <NavigationLinks />
                <Box className="sidebar-workspace">
                    <span className="status-dot" aria-hidden="true" />
                    <span>
                        <strong>{appConfig.workspace}</strong>
                        <small>Sample inventory</small>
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
                            Stockwise <span aria-hidden="true">/</span> {appConfig.workspace}
                        </Typography>
                    </Box>
                    <Box className="topbar-status">
                        <span className="status-dot" aria-hidden="true" />
                        <span>Demo workspace</span>
                    </Box>
                </Box>

                <Box className="page-content">
                    <AppRoutes inventory={inventory} />
                </Box>
                <Footer />
            </Box>

            {/* The mobile menu is a small in-flow overlay, so opening it does not lock body scroll. */}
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
                                <strong>{appConfig.workspace}</strong>
                                <small>Sample inventory</small>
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
