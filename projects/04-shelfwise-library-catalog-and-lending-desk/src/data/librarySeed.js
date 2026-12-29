// File: librarySeed.js
// Purpose: Hold fictional books, patrons, and starter loans for the local demo.

const shiftDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString();
};

export const libraryBooks = [
    {
        id: "BK-1041",
        title: "The Quiet Atlas",
        author: "Mara Ellison",
        category: "Fiction",
        year: 2022,
        isbn: "978-1-4028-1041-6",
        summary:
            "A cartographer returns to her coastal hometown and finds a map that records the places people miss most.",
        color: "#496d63",
        motif: "sun",
    },
    {
        id: "BK-1042",
        title: "Small Gardens, Long Seasons",
        author: "Iris Bell",
        category: "Nature",
        year: 2021,
        isbn: "978-1-4028-1042-3",
        summary: "A practical and gentle guide to growing food and flowers in compact city spaces.",
        color: "#76965f",
        motif: "leaves",
    },
    {
        id: "BK-1043",
        title: "The River Between Us",
        author: "Dev Patel",
        category: "Fiction",
        year: 2024,
        isbn: "978-1-4028-1043-0",
        summary:
            "Two siblings rebuild a footbridge and, with it, a relationship changed by years apart.",
        color: "#52748a",
        motif: "river",
    },
    {
        id: "BK-1044",
        title: "Patterns of Light",
        author: "Nina Okafor",
        category: "Science",
        year: 2023,
        isbn: "978-1-4028-1044-7",
        summary:
            "An illustrated introduction to the surprising ways light shapes what we see and measure.",
        color: "#b37b50",
        motif: "sun",
    },
    {
        id: "BK-1045",
        title: "Tiny Networks",
        author: "Jules Mercer",
        category: "Technology",
        year: 2025,
        isbn: "978-1-4028-1045-4",
        summary:
            "A plain-language tour of the small systems and connections that keep the internet moving.",
        color: "#6c6590",
        motif: "dots",
    },
    {
        id: "BK-1046",
        title: "Bread and Belonging",
        author: "Lena Brooks",
        category: "Cooking",
        year: 2020,
        isbn: "978-1-4028-1046-1",
        summary:
            "Recipes and stories from neighborhood kitchens, community tables, and family traditions.",
        color: "#ad7054",
        motif: "arches",
    },
    {
        id: "BK-1047",
        title: "A Map of the Night Sky",
        author: "Theo Lin",
        category: "Science",
        year: 2022,
        isbn: "978-1-4028-1047-8",
        summary:
            "A welcoming field guide to finding constellations and noticing the changing night sky.",
        color: "#384e75",
        motif: "stars",
    },
    {
        id: "BK-1048",
        title: "Letters from Winter",
        author: "Ruth Calder",
        category: "Fiction",
        year: 2019,
        isbn: "978-1-4028-1048-5",
        summary: "A box of old letters brings a small mountain town together during a long winter.",
        color: "#8299a1",
        motif: "lines",
    },
    {
        id: "BK-1049",
        title: "The Kitchen Garden",
        author: "Amir Shah",
        category: "Nature",
        year: 2024,
        isbn: "978-1-4028-1049-2",
        summary:
            "Seasonal planting plans and simple recipes for making the most of a home harvest.",
        color: "#788c47",
        motif: "leaves",
    },
    {
        id: "BK-1050",
        title: "City of Paper",
        author: "Clara Wren",
        category: "History",
        year: 2018,
        isbn: "978-1-4028-1050-8",
        summary:
            "The story of the print shops, libraries, and small presses that shaped a growing city.",
        color: "#a45f5d",
        motif: "arches",
    },
    {
        id: "BK-1051",
        title: "Quiet Spaces",
        author: "Milo James",
        category: "Wellbeing",
        year: 2023,
        isbn: "978-1-4028-1051-5",
        summary:
            "Short, practical ideas for creating calmer routines and more thoughtful places to rest.",
        color: "#77928b",
        motif: "lines",
    },
    {
        id: "BK-1052",
        title: "Field Notes for Tomorrow",
        author: "Asha Reed",
        category: "Nature",
        year: 2025,
        isbn: "978-1-4028-1052-2",
        summary:
            "A notebook-style collection of observations about local wildlife and changing seasons.",
        color: "#b1874c",
        motif: "dots",
    },
];

export const libraryPatrons = [
    { id: "PT-201", name: "Maya Chen", email: "maya.chen@example.org" },
    { id: "PT-202", name: "Ethan Brooks", email: "ethan.brooks@example.org" },
    { id: "PT-203", name: "Sofia Martinez", email: "sofia.martinez@example.org" },
    { id: "PT-204", name: "Noah Williams", email: "noah.williams@example.org" },
    { id: "PT-205", name: "Ava Thompson", email: "ava.thompson@example.org" },
    { id: "PT-206", name: "Leo Fischer", email: "leo.fischer@example.org" },
];

export const initialLoans = [
    {
        id: "LN-3801",
        bookId: "BK-1041",
        patronId: "PT-201",
        checkedOutAt: shiftDate(-18),
        dueAt: shiftDate(-4),
        status: "active",
        renewals: 0,
    },
    {
        id: "LN-3802",
        bookId: "BK-1043",
        patronId: "PT-202",
        checkedOutAt: shiftDate(-12),
        dueAt: shiftDate(2),
        status: "active",
        renewals: 0,
    },
    {
        id: "LN-3803",
        bookId: "BK-1045",
        patronId: "PT-203",
        checkedOutAt: shiftDate(-10),
        dueAt: shiftDate(4),
        status: "active",
        renewals: 1,
    },
    {
        id: "LN-3804",
        bookId: "BK-1047",
        patronId: "PT-204",
        checkedOutAt: shiftDate(-20),
        dueAt: shiftDate(-2),
        status: "active",
        renewals: 0,
    },
    {
        id: "LN-3805",
        bookId: "BK-1048",
        patronId: "PT-205",
        checkedOutAt: shiftDate(-6),
        dueAt: shiftDate(8),
        status: "active",
        renewals: 0,
    },
    {
        id: "LN-3806",
        bookId: "BK-1042",
        patronId: "PT-206",
        checkedOutAt: shiftDate(-30),
        dueAt: shiftDate(-16),
        returnedAt: shiftDate(-17),
        status: "returned",
        renewals: 0,
    },
    {
        id: "LN-3807",
        bookId: "BK-1044",
        patronId: "PT-201",
        checkedOutAt: shiftDate(-25),
        dueAt: shiftDate(-11),
        returnedAt: shiftDate(-12),
        status: "returned",
        renewals: 1,
    },
    {
        id: "LN-3808",
        bookId: "BK-1050",
        patronId: "PT-203",
        checkedOutAt: shiftDate(-21),
        dueAt: shiftDate(-7),
        status: "active",
        renewals: 0,
    },
];
