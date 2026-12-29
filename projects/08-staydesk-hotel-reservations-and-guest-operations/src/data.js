// This is sample hotel data for the front-end demo. Changes stay in memory and reset on refresh.
export const initialRooms = [
    { number: "101", type: "Classic Queen", floor: 1, capacity: 2, rate: 149, status: "Ready" },
    { number: "102", type: "Classic Queen", floor: 1, capacity: 2, rate: 149, status: "Cleaning" },
    { number: "103", type: "King Studio", floor: 1, capacity: 2, rate: 189, status: "Ready" },
    { number: "201", type: "Deluxe King", floor: 2, capacity: 2, rate: 229, status: "Occupied" },
    { number: "202", type: "Deluxe King", floor: 2, capacity: 2, rate: 229, status: "Ready" },
    { number: "203", type: "Family Suite", floor: 2, capacity: 4, rate: 279, status: "Cleaning" },
    { number: "301", type: "River Suite", floor: 3, capacity: 3, rate: 319, status: "Ready" },
    { number: "302", type: "River Suite", floor: 3, capacity: 3, rate: 319, status: "Maintenance" },
];

export const initialReservations = [
    {
        id: "ST-2048",
        guest: "Maya Thompson",
        email: "maya.thompson@example.com",
        room: "201",
        roomType: "Deluxe King",
        checkIn: "2026-12-27",
        checkOut: "2026-12-29",
        guests: 2,
        rate: 229,
        status: "Checked in",
    },
    {
        id: "ST-2049",
        guest: "Daniel Kim",
        email: "daniel.kim@example.com",
        room: "101",
        roomType: "Classic Queen",
        checkIn: "2026-12-28",
        checkOut: "2026-12-30",
        guests: 1,
        rate: 149,
        status: "Confirmed",
    },
    {
        id: "ST-2050",
        guest: "Priya Shah",
        email: "priya.shah@example.com",
        room: "301",
        roomType: "River Suite",
        checkIn: "2026-12-28",
        checkOut: "2026-12-31",
        guests: 2,
        rate: 319,
        status: "Confirmed",
    },
    {
        id: "ST-2051",
        guest: "Oliver Bennett",
        email: "oliver.bennett@example.com",
        room: "202",
        roomType: "Deluxe King",
        checkIn: "2026-12-28",
        checkOut: "2026-12-29",
        guests: 2,
        rate: 229,
        status: "Confirmed",
    },
    {
        id: "ST-2052",
        guest: "Amara Johnson",
        email: "amara.johnson@example.com",
        room: "103",
        roomType: "King Studio",
        checkIn: "2026-12-28",
        checkOut: "2026-12-30",
        guests: 2,
        rate: 189,
        status: "Confirmed",
    },
    {
        id: "ST-2053",
        guest: "Theo Martin",
        email: "theo.martin@example.com",
        room: "203",
        roomType: "Family Suite",
        checkIn: "2026-12-26",
        checkOut: "2026-12-28",
        guests: 3,
        rate: 279,
        status: "Checked out",
    },
    {
        id: "ST-2054",
        guest: "Nina Patel",
        email: "nina.patel@example.com",
        room: "102",
        roomType: "Classic Queen",
        checkIn: "2026-12-29",
        checkOut: "2027-01-02",
        guests: 2,
        rate: 149,
        status: "Confirmed",
    },
    {
        id: "ST-2055",
        guest: "Lucas Reed",
        email: "lucas.reed@example.com",
        room: "301",
        roomType: "River Suite",
        checkIn: "2026-12-22",
        checkOut: "2026-12-25",
        guests: 2,
        rate: 319,
        status: "Cancelled",
    },
];

export const formatDate = (value, options = { month: "short", day: "numeric", year: "numeric" }) => {
    if (!value) return "Not set";
    return new Intl.DateTimeFormat("en-US", options).format(new Date(`${value}T12:00:00`));
};

export const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

export const getNights = (checkIn, checkOut) => {
    const start = new Date(`${checkIn}T12:00:00`);
    const end = new Date(`${checkOut}T12:00:00`);
    return Math.max(1, Math.round((end - start) / 86400000));
};
