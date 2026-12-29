// File: config.js
// Purpose: Keep Stockwise's small set of shared labels and navigation routes together.

export const appConfig = {
    name: "Stockwise",
    workspace: "Northline Supply",
    description: "A practical inventory desk for a small supply business.",
    navigation: [
        { label: "Overview", path: "/", icon: "overview" },
        { label: "Inventory", path: "/inventory", icon: "inventory" },
        { label: "Project guide", path: "/guide", icon: "guide" },
    ],
};

export const inventoryCategories = [
    "Packaging",
    "Office supplies",
    "Safety",
    "Hardware",
    "Electronics",
];
