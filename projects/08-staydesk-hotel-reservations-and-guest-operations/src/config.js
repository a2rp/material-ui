// Keeps the app name, property details, and navigation labels in one easy-to-update place.
export const appConfig = {
    name: "StayDesk",
    description: "Hotel reservations and guest operations",
    propertyName: "Willow Creek Hotel",
    navigation: [
        { path: "/", label: "Overview", icon: "overview" },
        { path: "/reservations", label: "Reservations", icon: "reservations" },
        { path: "/rooms", label: "Rooms", icon: "rooms" },
        { path: "/guide", label: "Project guide", icon: "guide" },
    ],
};
