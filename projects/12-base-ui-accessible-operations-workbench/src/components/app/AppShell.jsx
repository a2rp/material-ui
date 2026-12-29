// AppShell.jsx: Keeps fixed navigation, the route header, page content, and footer together.
import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FiBookOpen,
  FiCheckSquare,
  FiClipboard,
  FiGrid,
  FiSettings,
} from "react-icons/fi";

import Footer from "./Footer.jsx";
import ScrollToTopButton from "../ui/ScrollToTopButton.jsx";

const navigationItems = [
  { label: "Overview", path: "/", icon: FiGrid },
  { label: "Requests", path: "/requests", icon: FiClipboard },
  { label: "Intake and preferences", path: "/preferences", icon: FiSettings },
  { label: "Pattern library", path: "/patterns", icon: FiCheckSquare },
  { label: "Project guide", path: "/guide", icon: FiBookOpen },
];

const routeTitles = {
  "/": "Overview",
  "/requests": "Requests",
  "/preferences": "Intake and preferences",
  "/patterns": "Pattern library",
  "/guide": "Project guide",
};

const AppShell = ({ children, preferences }) => {
  const { pathname } = useLocation();
  const currentTitle = routeTitles[pathname] ?? "QueuePoint";

  useEffect(() => {
    document.title = `${currentTitle} | QueuePoint`;
  }, [currentTitle]);

  return (
    <div
      className="app-shell"
      style={{
        "--request-card-padding": `${preferences.compactRows ? 10 : Math.round(10 + preferences.density / 10)}px 16px`,
      }}
    >
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand-row">
          <img src="/logo.png" alt="" width="38" height="38" />
          <div>
            <strong>QueuePoint</strong>
            <span>Request operations</span>
          </div>
        </div>

        <nav className="primary-navigation" aria-label="Workbench pages">
          <span className="navigation-heading">Team workspace</span>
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

        <div className="sidebar-note">
          <span className="status-dot" aria-hidden="true" />
          <span>Local demo workspace</span>
          <small>Changes reset on refresh</small>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-copy">
            <span className="topbar-label">QueuePoint / Operations</span>
            <span className="topbar-title">{currentTitle}</span>
          </div>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            Desk open / starts {preferences.workdayStart}
          </span>
        </header>

        <main className="page-content">{children}</main>
        <Footer />
      </div>

      <ScrollToTopButton />
    </div>
  );
};

export default AppShell;
