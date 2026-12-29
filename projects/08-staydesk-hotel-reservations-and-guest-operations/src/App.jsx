// Provides the shared hotel desk layout and keeps demo changes available across its routes.
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { CssBaseline, IconButton } from "@mui/material";
import {
    LuArrowUp,
    LuBedDouble,
    LuBookOpen,
    LuCalendarDays,
    LuChartNoAxesCombined,
    LuFacebook,
    LuGithub,
    LuGlobe,
    LuHeart,
    LuLinkedin,
    LuMail,
    LuMenu,
    LuX,
    LuYoutube,
} from "react-icons/lu";
import AppRoutes from "./AppRoutes.jsx";
import { appConfig } from "./config.js";
import { initialReservations, initialRooms } from "./data.js";
import "./App.css";
import "./pages/pageStyles.css";

const navigationIcons = {
    overview: LuChartNoAxesCombined,
    reservations: LuCalendarDays,
    rooms: LuBedDouble,
    guide: LuBookOpen,
};

const socialLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net", Icon: LuGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", Icon: LuGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: LuLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish", Icon: LuFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", Icon: LuYoutube },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", Icon: LuMail },
    { label: "Support", href: "https://a2rp-donation-page.netlify.app", Icon: LuHeart },
];

const App = () => {
    const [reservations, setReservations] = useState(initialReservations);
    const [rooms, setRooms] = useState(initialRooms);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const location = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname]);

    useEffect(() => {
        const updateBackToTopVisibility = () => setShowBackToTop(window.scrollY > 420);
        window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateBackToTopVisibility);
    }, []);

    const addReservation = (newReservation) => {
        const nextId = `ST-${Date.now().toString().slice(-8)}`;
        setReservations((current) => [{ ...newReservation, id: nextId }, ...current]);
    };

    const updateReservation = (reservationId, changes) => {
        const currentReservation = reservations.find(({ id }) => id === reservationId);
        setReservations((current) =>
            current.map((reservation) =>
                reservation.id === reservationId ? { ...reservation, ...changes } : reservation,
            ),
        );

        if (currentReservation && changes.status === "Checked in") {
            setRooms((current) =>
                current.map((room) =>
                    room.number === currentReservation.room ? { ...room, status: "Occupied" } : room,
                ),
            );
        }

        if (
            currentReservation &&
            ["Checked out", "Cancelled"].includes(changes.status) &&
            currentReservation.status === "Checked in"
        ) {
            setRooms((current) =>
                current.map((room) =>
                    room.number === currentReservation.room ? { ...room, status: "Cleaning" } : room,
                ),
            );
        }
    };

    const updateRoom = (roomNumber, changes) => {
        setRooms((current) => current.map((room) => (room.number === roomNumber ? { ...room, ...changes } : room)));
    };

    return (
        <>
            <CssBaseline />
            <div className="app-shell">
                <aside className="sidebar" aria-label="Main navigation">
                    <NavLink
                        to="/"
                        className="brand-lockup"
                        aria-label="StayDesk overview"
                        data-title="StayDesk overview"
                    >
                        <img src="/logo.png" alt="" className="brand-logo" />
                        <span className="brand-copy">
                            <strong>{appConfig.name}</strong>
                            <small>Guest operations</small>
                        </span>
                    </NavLink>
                    <div className="sidebar-label">HOTEL WORKSPACE</div>
                    <nav className="primary-nav" aria-label="Hotel workspace">
                        {appConfig.navigation.map(({ path, label, icon }) => {
                            const Icon = navigationIcons[icon];
                            return (
                                <NavLink
                                    key={path}
                                    to={path}
                                    end={path === "/"}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                                    data-title={label}
                                >
                                    <Icon size={18} aria-hidden="true" />
                                    <span>{label}</span>
                                </NavLink>
                            );
                        })}
                    </nav>
                    <div className="sidebar-bottom">
                        <span className="open-indicator" />
                        <div>
                            <strong>{appConfig.propertyName}</strong>
                            <small>Demo property</small>
                        </div>
                    </div>
                </aside>

                <div className="workspace">
                    <header className="topbar">
                        <div className="mobile-brand">
                            <img src="/logo.png" alt="" className="brand-logo" />
                            <span>
                                <strong>{appConfig.name}</strong>
                                <small>Guest operations</small>
                            </span>
                        </div>
                        <div className="topbar-heading">
                            <span>
                                {appConfig.navigation.find(({ path }) => path === location.pathname)?.label ??
                                    "Hotel workspace"}
                            </span>
                            <small>
                                {appConfig.name} / {appConfig.propertyName}
                            </small>
                        </div>
                        <div className="property-status">
                            <span className="open-indicator" /> Front desk open
                        </div>
                        <IconButton
                            className="mobile-menu-toggle"
                            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                            onClick={() => setMobileMenuOpen((open) => !open)}
                        >
                            {mobileMenuOpen ? <LuX /> : <LuMenu />}
                        </IconButton>
                    </header>

                    {mobileMenuOpen && (
                        <nav className="mobile-nav" aria-label="Mobile hotel workspace">
                            {appConfig.navigation.map(({ path, label, icon }) => {
                                const Icon = navigationIcons[icon];
                                return (
                                    <NavLink
                                        key={path}
                                        to={path}
                                        end={path === "/"}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                                        data-title={label}
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                        <span>{label}</span>
                                    </NavLink>
                                );
                            })}
                        </nav>
                    )}

                    <main className="main-content">
                        <AppRoutes
                            reservations={reservations}
                            rooms={rooms}
                            onAddReservation={addReservation}
                            onUpdateReservation={updateReservation}
                            onUpdateRoom={updateRoom}
                        />
                    </main>

                    <footer className="site-footer">
                        <div className="footer-meta">
                            <span>Copyright © 2026. All rights reserved.</span>
                            <span>
                                Built by{" "}
                                <a
                                    href="https://www.ashishranjan.net"
                                    target="_blank"
                                    rel="noreferrer"
                                    data-title="Ashish Ranjan portfolio"
                                >
                                    Ashish Ranjan
                                </a>
                            </span>
                        </div>
                        <nav className="footer-socials" aria-label="Footer links">
                            {socialLinks.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                                    aria-label={label}
                                    data-title={label}
                                >
                                    <Icon size={16} aria-hidden="true" />
                                </a>
                            ))}
                        </nav>
                    </footer>
                </div>
            </div>
            {showBackToTop && (
                <IconButton
                    className="back-to-top"
                    aria-label="Back to top"
                    data-title="Back to top"
                    onClick={() =>
                        window.scrollTo({
                            top: 0,
                            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                        })
                    }
                >
                    <LuArrowUp aria-hidden="true" />
                </IconButton>
            )}
        </>
    );
};

export default App;
