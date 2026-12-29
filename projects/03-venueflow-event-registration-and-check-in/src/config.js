// config.js
// Use: Keep product identity, route labels, and footer destinations in one place.
import { FiBookOpen, FiCalendar, FiCheckSquare, FiGrid, FiUsers } from "react-icons/fi";

export const appConfig = {
    name: "VenueFlow",
    description: "Community event registration and check-in desk",
    navigation: [
        { path: "/", label: "Overview", icon: FiGrid },
        { path: "/events", label: "Events", icon: FiCalendar },
        { path: "/registrations", label: "Registrations", icon: FiUsers },
        { path: "/check-in", label: "Check-in", icon: FiCheckSquare },
        { path: "/guide", label: "Project guide", icon: FiBookOpen },
    ],
    routes: {
        overview: "/",
        events: "/events",
        registrations: "/registrations",
        checkIn: "/check-in",
        guide: "/guide",
    },
    developer: {
        name: "Ashish Ranjan",
        website: "https://www.ashishranjan.net/",
        links: [
            { label: "Website", href: "https://www.ashishranjan.net/", icon: "website" },
            { label: "GitHub", href: "https://github.com/a2rp", icon: "github" },
            { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", icon: "repositories" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: "linkedin" },
            { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: "facebook" },
            { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: "youtube" },
            { label: "CodePen", href: "https://codepen.io/ash1198", icon: "codepen" },
            { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: "email" },
            { label: "Donations", href: "https://a2rp-donation-page.netlify.app/", icon: "donate" },
            { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: "coffee" },
            { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: "patreon" },
        ],
    },
};
