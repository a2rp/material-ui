// src/components/app/AppShell.jsx provides the persistent navigation and footer.
import { NavLink, useLocation } from "react-router-dom";
import { Box, Button, Chip, Container } from "@mui/material";
import { FiActivity, FiArchive, FiBarChart2, FiGrid, FiLayers, FiPlus } from "react-icons/fi";

import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navigation = [
    { to: "/", label: "Overview", icon: FiGrid, end: true },
    { to: "/campaigns", label: "Campaigns", icon: FiActivity },
    { to: "/assets", label: "Asset library", icon: FiArchive },
    { to: "/insights", label: "Insights", icon: FiBarChart2 },
    { to: "/guide", label: "Project guide", icon: FiLayers },
];

const AppShell = ({ children, campaignCount }) => {
    const location = useLocation();
    const activeItem = navigation.find((item) =>
        item.end ? location.pathname === item.to : location.pathname.startsWith(item.to),
    );

    return (
        <div className="app-frame">
            <aside className="sidebar">
                <NavLink className="brand-lockup" to="/" aria-label="Frameboard home">
                    <img src="/logo.png" alt="" className="brand-logo" />
                    <span className="brand-copy">
                        <strong>Frameboard</strong>
                        <small>Creative desk</small>
                    </span>
                </NavLink>
                <div className="sidebar-label">WORKSPACE</div>
                <nav className="primary-nav" aria-label="Main navigation">
                    {navigation.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
                            data-title={label}
                        >
                            <Icon aria-hidden="true" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="sidebar-bottom">
                    <div className="workspace-status">
                        <span className="status-dot" />
                        Demo workspace
                    </div>
                    <small>Changes reset on refresh.</small>
                </div>
            </aside>

            <div className="main-column">
                <header className="topbar">
                    <img src="/logo.png" alt="" className="topbar-logo" />
                    <div className="topbar-title">
                        <strong>{activeItem?.label ?? "Frameboard"}</strong>
                        <span>
                            Frameboard <span aria-hidden="true">/</span> Creative workspace
                        </span>
                    </div>
                    <div className="topbar-actions">
                        <Chip
                            size="small"
                            label={`${campaignCount} active campaigns`}
                            className="campaign-count-chip"
                        />
                        <Button
                            component={NavLink}
                            to="/campaigns?new=1"
                            variant="contained"
                            size="small"
                            startIcon={<FiPlus />}
                        >
                            New campaign
                        </Button>
                    </div>
                </header>
                <main className="page-content">
                    <Container
                        maxWidth="xl"
                        disableGutters
                        className="page-container"
                        sx={{ minWidth: 0 }}
                    >
                        {children}
                    </Container>
                </main>
                <Footer />
            </div>
            <Box className="mobile-nav" component="nav" aria-label="Mobile navigation">
                {navigation.map(({ to, label, icon: Icon, end }) => (
                    <NavLink key={to} to={to} end={end} data-title={label} aria-label={label}>
                        <Icon aria-hidden="true" />
                    </NavLink>
                ))}
            </Box>
            <ScrollToTopButton />
        </div>
    );
};

export default AppShell;
