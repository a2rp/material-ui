// AppShell.jsx: Keeps navigation, the page header, content, and footer together.
import { NavLink, useLocation } from "react-router-dom";
import { FiBookOpen, FiBox, FiGrid, FiLayers, FiSliders } from "react-icons/fi";

import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navigationItems = [
    { label: "Overview", path: "/", icon: FiGrid },
    { label: "Component catalog", path: "/catalog", icon: FiBox },
    { label: "Pattern review", path: "/patterns", icon: FiLayers },
    { label: "Theme workbench", path: "/theme", icon: FiSliders },
    { label: "Project guide", path: "/guide", icon: FiBookOpen },
];

const routeTitles = {
    "/": "Overview",
    "/catalog": "Component catalog",
    "/patterns": "Pattern review",
    "/theme": "Theme workbench",
    "/guide": "Project guide",
};

const AppShell = ({ children }) => {
    const { pathname } = useLocation();
    const currentTitle = routeTitles[pathname] ?? "UI Foundry";

    return (
        <div className="app-shell">
            <aside className="sidebar" aria-label="Main navigation">
                <NavBrand />
                <NavigationList />
                <div className="sidebar-note">
                    <span className="status-dot" aria-hidden="true" />
                    <span>Local demo workspace</span>
                    <small>Theme edits reset on refresh</small>
                </div>
            </aside>

            <div className="app-main">
                <header className="topbar">
                    <div>
                        <span className="topbar-label">UI Foundry</span>
                        <span className="topbar-title">{currentTitle}</span>
                    </div>
                    <div className="topbar-meta">
                        <span className="version-pill">Material UI 9.6</span>
                        <span className="online-indicator">
                            <span className="status-dot" aria-hidden="true" />
                            Workbench ready
                        </span>
                    </div>
                </header>

                <main className="page-content">{children}</main>
                <Footer />
            </div>

            <ScrollToTopButton />
        </div>
    );
};

const NavBrand = () => (
    <div className="nav-brand">
        <img src="/logo.png" alt="" width="38" height="38" />
        <div>
            <strong>UI Foundry</strong>
            <span>MUI workbench</span>
        </div>
    </div>
);

const NavigationList = () => (
    <nav className="primary-navigation" aria-label="Workbench pages">
        <span className="navigation-heading">Design system</span>
        {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavLink
                key={path}
                to={path}
                end={path === "/"}
                data-title={label}
                className={({ isActive }) =>
                    `nav-link${isActive ? " is-active" : ""}`
                }
            >
                <Icon aria-hidden="true" />
                <span>{label}</span>
            </NavLink>
        ))}
    </nav>
);

export default AppShell;
