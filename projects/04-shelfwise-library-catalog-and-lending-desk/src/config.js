// File: config.js
// Purpose: Keep the app name and route labels in one easy-to-find place.

export const appConfig = {
    name: "Shelfwise",
    description: "Library catalog and lending desk",
    routes: [
        {
            path: "/",
            label: "Overview",
            icon: "overview",
            load: () => import("./pages/OverviewPage.jsx"),
        },
        {
            path: "/catalog",
            label: "Catalog",
            icon: "catalog",
            load: () => import("./pages/CatalogPage.jsx"),
        },
        {
            path: "/loans",
            label: "Loans",
            icon: "loans",
            load: () => import("./pages/LoansPage.jsx"),
        },
        {
            path: "/guide",
            label: "Project guide",
            icon: "guide",
            load: () => import("./pages/GuidePage.jsx"),
        },
    ],
};
