// AppShell.jsx
// Use: Provide VenueFlow's responsive navigation, page area, footer, and shared top button.
import { NavLink, useLocation } from "react-router-dom";
import { Box, Chip, Typography } from "@mui/material";

import { appConfig } from "../../config.js";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const AppShell = ({ children }) => {
    const { pathname } = useLocation();
    const currentPage = appConfig.navigation.find((item) => item.path === pathname)?.label ?? "VenueFlow";

    return (
        // One shell keeps the sidebar, current-page header, and footer consistent across routes.
        <Box className="app-shell">
            {/* The sidebar contains the brand, route navigation, and short demo-state note. */}
            <Box component="aside" className="app-sidebar">
                <Box className="brand-lockup">
                    <Box component="img" src="/venueflow-mark.svg" alt="" className="brand-mark" />
                    <Box>
                        <Typography className="brand-name">VenueFlow</Typography>
                        <Typography className="brand-caption">Event operations desk</Typography>
                    </Box>
                </Box>

                {/* This label separates the app navigation from the product brand. */}
                <Typography className="navigation-label">EVENT WORKSPACE</Typography>
                {/* Every route link has a CSS tooltip and a visible text label. */}
                {/* NavLink updates the route and marks the current page as active. */}
                <Box component="nav" className="app-navigation" aria-label="Main navigation">
                    {appConfig.navigation.map(({ path, label, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === "/"}
                            data-title={label}
                            className={({ isActive }) => `app-nav-link${isActive ? " is-active" : ""}`}
                        >
                            <Icon className="nav-icon" aria-hidden="true" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </Box>

                <Box className="sidebar-note">
                    <Box className="online-dot" aria-hidden="true" />
                    <Box>
                        <Typography className="sidebar-note-title">Demo workspace</Typography>
                        <Typography className="sidebar-note-copy">Changes reset on refresh.</Typography>
                    </Box>
                </Box>
            </Box>

            {/* Route content and the footer share the remaining app width. */}
            <Box className="app-main">
                <Box component="header" className="topbar">
                    <Box>
                        <Typography className="topbar-eyebrow">EVENT OPERATIONS</Typography>
                        <Typography className="topbar-title">{currentPage}</Typography>
                    </Box>
                    <Chip className="workspace-status" label="Registration open" size="small" />
                </Box>
                <Box component="main" className="page-main">{children}</Box>
                <Footer />
            </Box>

            {/* One shared scroll helper stays outside the route content. */}
            <ScrollToTopButton />
        </Box>
    );
};

export default AppShell;
