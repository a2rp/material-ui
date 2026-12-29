// File: AppShell.jsx
// Purpose: Show the responsive sidebar, month selector, page area, and feedback.

import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Alert, Box, MenuItem, Snackbar, TextField, Typography } from "@mui/material";
import { FiBookOpen, FiGrid, FiMenu, FiRepeat, FiTrendingUp, FiX } from "react-icons/fi";

import { appConfig } from "../../config.js";
import { availableMonths } from "../../data/budgetSeed.js";
import { formatMonth } from "../../utils/financeHelpers.js";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navIcons = {
    overview: FiGrid,
    transactions: FiRepeat,
    budgets: FiTrendingUp,
    guide: FiBookOpen,
};

const AppShell = ({ children, month, onMonthChange, notice, onCloseNotice }) => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // Match the current URL to the route label shown in the top bar.
    const currentPage = appConfig.routes.find((route) => route.path === location.pathname);

    return (
        <Box className="app-shell">
            {mobileMenuOpen && (
                <button
                    className="sidebar-backdrop"
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            <Box component="aside" className={`sidebar${mobileMenuOpen ? " sidebar--open" : ""}`}>
                <Box className="brand-lockup">
                    {/* Use the shared project-series logo in every app header. */}
                    <img className="brand-lockup__mark" src="/logo.png" alt="" />
                    <Box>
                        <Typography className="brand-lockup__name">{appConfig.name}</Typography>
                        <Typography className="brand-lockup__description">Personal money desk</Typography>
                    </Box>
                </Box>

                <Typography className="sidebar__label">YOUR FINANCES</Typography>
                <Box component="nav" className="sidebar__nav" aria-label="Main navigation">
                    {appConfig.routes.map(({ path, label, icon }) => {
                        const Icon = navIcons[icon];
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
                        <Typography>Private demo</Typography>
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
                        {mobileMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                    </button>
                    <Box className="topbar__copy">
                        <Typography className="topbar__title">{currentPage?.label || "ClearCents"}</Typography>
                        <Typography className="topbar__breadcrumb">
                            ClearCents <span>/</span> Personal finance
                        </Typography>
                    </Box>
                    {/* Avoid hiding the page scrollbar when the month menu opens. */}
                    <TextField
                        className="topbar__month"
                        select
                        size="small"
                        label="Month"
                        value={month}
                        onChange={(event) => onMonthChange(event.target.value)}
                        slotProps={{
                            select: { MenuProps: { disableScrollLock: true } },
                        }}
                    >
                        {availableMonths.map((value) => (
                            <MenuItem key={value} value={value}>
                                {formatMonth(value)}
                            </MenuItem>
                        ))}
                    </TextField>
                </Box>

                <Box component="main" className="page-area">
                    {children}
                </Box>
                <Footer />
            </Box>

            <ScrollToTopButton />
            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={3200}
                onClose={onCloseNotice}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert onClose={onCloseNotice} severity="success" variant="filled">
                    {notice}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default AppShell;
