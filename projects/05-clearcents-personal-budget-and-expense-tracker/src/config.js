// File: config.js
// Purpose: Keep ClearCents' name and navigation routes together.

export const appConfig = {
    name: "ClearCents",
    description: "Personal budget and expense tracker",
    routes: [
        {
            path: "/",
            label: "Overview",
            icon: "overview",
            load: () => import("./pages/OverviewPage.jsx"),
        },
        {
            path: "/transactions",
            label: "Transactions",
            icon: "transactions",
            load: () => import("./pages/TransactionsPage.jsx"),
        },
        {
            path: "/budgets",
            label: "Budgets",
            icon: "budgets",
            load: () => import("./pages/BudgetsPage.jsx"),
        },
        {
            path: "/guide",
            label: "Project guide",
            icon: "guide",
            load: () => import("./pages/GuidePage.jsx"),
        },
    ],
};
