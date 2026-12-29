// requests.js: Holds fictional queue records and simple in-memory preferences.
export const initialRequests = [
    {
        id: "QP-2048",
        title: "Access card not opening south entrance",
        requester: "Maya Chen",
        team: "Workplace",
        priority: "Urgent",
        status: "Needs review",
        owner: "Rohan Das",
        updated: "Today, 9:42 AM",
        description: "The south entrance card reader rejected two staff cards this morning.",
    },
    {
        id: "QP-2047",
        title: "Replace meeting room display cable",
        requester: "Leela Iyer",
        team: "Equipment",
        priority: "Normal",
        status: "In progress",
        owner: "Nina Patel",
        updated: "Today, 9:18 AM",
        description: "Room Cedar 2 has an intermittent display connection during calls.",
    },
    {
        id: "QP-2046",
        title: "Review visitor sign-in instructions",
        requester: "Kabir Shah",
        team: "Operations",
        priority: "Low",
        status: "Needs review",
        owner: "Unassigned",
        updated: "Yesterday, 4:30 PM",
        description: "Please check the new front desk steps before they are shared with the team.",
    },
    {
        id: "QP-2045",
        title: "Order replacement label rolls",
        requester: "Noah Williams",
        team: "Supplies",
        priority: "Normal",
        status: "Open",
        owner: "Nina Patel",
        updated: "Yesterday, 2:05 PM",
        description: "Two label printers need replacement rolls for the next intake cycle.",
    },
    {
        id: "QP-2044",
        title: "Update desk move checklist",
        requester: "Ishan Verma",
        team: "Workplace",
        priority: "Low",
        status: "Complete",
        owner: "Rohan Das",
        updated: "Mon, 3:22 PM",
        description: "The checklist now includes monitor, dock, and access card checks.",
    },
    {
        id: "QP-2043",
        title: "Check shared printer queue",
        requester: "Asha Mehta",
        team: "Equipment",
        priority: "Normal",
        status: "In progress",
        owner: "Rohan Das",
        updated: "Mon, 11:10 AM",
        description: "The second floor printer pauses after large jobs and needs a quick check.",
    },
];

export const initialPreferences = {
    updates: true,
    weeklySummary: false,
    compactRows: false,
    workdayStart: "09:00",
    defaultTeam: "Workplace",
    direction: "ltr",
    density: 40,
};

export const requestStatuses = ["All statuses", "Open", "Needs review", "In progress", "Complete"];
export const requestTeams = ["Workplace", "Equipment", "Operations", "Supplies"];
export const requestOwners = ["Rohan Das", "Nina Patel", "Maya Chen"];
