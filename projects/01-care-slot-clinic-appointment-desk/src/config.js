// config.js - Keeps CareSlot page names and navigation links in one place.
export const navigationItems = [
    { to: "/", label: "Overview", icon: "overview" },
    { to: "/appointments", label: "Appointments", icon: "appointments" },
    { to: "/patients", label: "Patients", icon: "patients" },
    { to: "/care-team", label: "Care team", icon: "team" },
    { to: "/guide", label: "Project guide", icon: "guide" },
];

export const pageTitles = {
    "/": "Clinic overview",
    "/appointments": "Appointments",
    "/patients": "Patients",
    "/care-team": "Care team",
    "/guide": "Project guide",
};

export const clinic = {
    name: "CareSlot",
    subtitle: "Clinic appointment desk",
    address: "18 Willow Street, Portland, OR",
};
