/* AppShell.jsx - Provides fixed desktop navigation, mobile navigation, and shared notices. */
import {
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Snackbar,
    Typography,
} from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";
import {
    FiCalendar,
    FiClipboard,
    FiGrid,
    FiUsers,
    FiBookOpen,
} from "react-icons/fi";
import Alert from "@mui/material/Alert";
import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navigation = [
    { label: "Overview", mobileLabel: "Overview", path: "/", icon: FiGrid },
    { label: "Events and shifts", mobileLabel: "Events", path: "/events", icon: FiCalendar },
    { label: "Volunteers", mobileLabel: "Volunteers", path: "/volunteers", icon: FiUsers },
    { label: "Assignments", mobileLabel: "Assign", path: "/assignments", icon: FiClipboard },
    { label: "Project guide", mobileLabel: "Guide", path: "/guide", icon: FiBookOpen },
];

const AppShell = ({ children, notice, onCloseNotice }) => {
    const location = useLocation();
    const activeNavigation =
        navigation.find((item) => item.path === location.pathname)?.path ?? "/";

    return (
        <Box className="app-shell">
            <aside className="sidebar" aria-label="CrewCircle workspace">
                <NavLink className="brand" to="/" end data-title="CrewCircle overview">
                    <img src="/logo.png" alt="" className="brand-logo" />
                    <span className="brand-copy">
                        <strong>CrewCircle</strong>
                        <small>Volunteer planning</small>
                    </span>
                </NavLink>

                <Typography className="sidebar-label">COMMUNITY WORKSPACE</Typography>

                <nav className="main-navigation" aria-label="Main navigation">
                    {navigation.map(({ label, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === "/"}
                            className={({ isActive }) =>
                                isActive ? "navigation-link active" : "navigation-link"
                            }
                            data-title={label}
                        >
                            <Icon aria-hidden="true" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-note">
                    <span className="status-dot" />
                    <span>
                        <strong>Demo workspace</strong>
                        <small>Changes reset on refresh</small>
                    </span>
                </div>
            </aside>

            <Box className="app-main">
                <header className="topbar">
                    <Box>
                        <Typography className="topbar-title">CrewCircle</Typography>
                        <Typography className="topbar-caption">
                            Community event coordination
                        </Typography>
                    </Box>
                    <span className="topbar-status">
                        <span className="status-dot" />
                        Planning open
                    </span>
                </header>

                <main className="page-content">{children}</main>
                <Footer />

                <BottomNavigation
                    className="mobile-navigation"
                    showLabels
                    value={activeNavigation}
                >
                    {navigation.map(({ label, mobileLabel, path, icon: Icon }) => (
                        <BottomNavigationAction
                            key={path}
                            component={NavLink}
                            to={path}
                            end={path === "/"}
                            value={path}
                            label={mobileLabel}
                            icon={<Icon aria-hidden="true" />}
                            aria-label={label}
                        />
                    ))}
                </BottomNavigation>

                <ScrollToTopButton />

                <Snackbar
                    open={Boolean(notice)}
                    key={notice?.id ?? "notice"}
                    autoHideDuration={3600}
                    onClose={onCloseNotice}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                >
                    <Alert
                        onClose={onCloseNotice}
                        severity={notice?.severity ?? "success"}
                        variant="filled"
                    >
                        {notice?.message}
                    </Alert>
                </Snackbar>
            </Box>
        </Box>
    );
};

export default AppShell;
