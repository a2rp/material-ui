// Keep route paths, sidebar labels, and lazy page imports together in one list.
const navigation = [
    // Each entry supplies a URL, sidebar label, and function that imports its page.
    { path: "/overview", label: "Overview", load: () => import("./pages/OverviewPage") },
    { path: "/team", label: "Team", load: () => import("./pages/TeamPage") },
    { path: "/roles", label: "Roles and permissions", load: () => import("./pages/RolesPage") },
    { path: "/activity", label: "Activity", load: () => import("./pages/ActivityPage") },
    { path: "/settings", label: "Settings", load: () => import("./pages/SettingsPage") },
    { path: "/guide", label: "Project guide", load: () => import("./pages/ProjectGuidePage") },
];

export const config = {
    // Shared brand text used by the shell, page title, and browser metadata.
    website: {
        name: "Workloom",
        description: "A team workspace for people, access, and operations.",
    },

    // Public assets use BASE_URL so their paths work when deployed in a subfolder.
    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },

    // Footer attribution is configured once instead of repeated in the layout.
    developer: {
        name: "Ashish Ranjan",
        portfolio: "https://www.ashishranjan.net",
    },

    navigation,

    // The same entries drive both sidebar navigation and page routing.
    routes: navigation,
};
