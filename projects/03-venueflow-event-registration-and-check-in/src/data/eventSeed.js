// eventSeed.js
// Use: Provide fictional events, sessions, and attendees for the frontend demo.
export const events = [
    {
        id: "designing-for-community-2027",
        title: "Designing for Community",
        category: "Community conference",
        date: "2027-01-16",
        startTime: "09:00",
        endTime: "17:00",
        venue: "Riverside Convention Hall",
        city: "Pune",
        capacity: 180,
        description: "A practical day for people building useful services with their communities.",
        sessions: [
            { id: "community-research", title: "Listening before designing", time: "10:00 AM" },
            { id: "service-blueprints", title: "Mapping a better service", time: "11:30 AM" },
            { id: "inclusive-workshops", title: "Inclusive workshop practice", time: "2:00 PM" },
        ],
    },
    {
        id: "open-source-weekend-2027",
        title: "Open Source Weekend",
        category: "Developer meetup",
        date: "2027-02-06",
        startTime: "10:00",
        endTime: "16:00",
        venue: "Foundry Workspaces",
        city: "Bengaluru",
        capacity: 120,
        description: "Meet maintainers, join a small project, and share what you learn.",
        sessions: [
            { id: "maintainer-stories", title: "Stories from maintainers", time: "10:30 AM" },
            { id: "first-contribution", title: "Finding a first contribution", time: "12:00 PM" },
            { id: "project-showcase", title: "Community project showcase", time: "2:30 PM" },
        ],
    },
    {
        id: "civic-tech-showcase-2026",
        title: "Civic Tech Showcase",
        category: "Public interest technology",
        date: "2026-12-10",
        startTime: "09:30",
        endTime: "15:30",
        venue: "City Library Auditorium",
        city: "Jaipur",
        capacity: 140,
        description: "Local teams shared small digital tools that make public services easier to use.",
        sessions: [],
    },
    {
        id: "makers-day-2026",
        title: "Local Makers Day",
        category: "Workshop day",
        date: "2026-11-22",
        startTime: "10:00",
        endTime: "16:00",
        venue: "The Workshop Room",
        city: "Mumbai",
        capacity: 90,
        description: "A friendly day of small demonstrations, hands-on tables, and new connections.",
        sessions: [],
    },
];

export const initialRegistrations = [
    { id: "attendee-101", name: "Amara Johnson", email: "amara@example.com", organization: "Civic Design Lab", eventId: "designing-for-community-2027", sessionIds: ["community-research", "inclusive-workshops"], checkedIn: true },
    { id: "attendee-102", name: "Ethan Miller", email: "ethan@example.com", organization: "Open Door Collective", eventId: "designing-for-community-2027", sessionIds: ["service-blueprints"], checkedIn: false },
    { id: "attendee-103", name: "Sofia Garcia", email: "sofia@example.com", organization: "Common Ground Studio", eventId: "designing-for-community-2027", sessionIds: ["community-research"], checkedIn: false },
    { id: "attendee-104", name: "Noah Williams", email: "noah@example.com", organization: "People First Network", eventId: "designing-for-community-2027", sessionIds: ["service-blueprints", "inclusive-workshops"], checkedIn: true },
    { id: "attendee-105", name: "Maya Chen", email: "maya@example.com", organization: "North Hill Library", eventId: "designing-for-community-2027", sessionIds: ["inclusive-workshops"], checkedIn: false },
    { id: "attendee-106", name: "Leo Fischer", email: "leo@example.com", organization: "Open Source Neighbours", eventId: "open-source-weekend-2027", sessionIds: ["maintainer-stories", "first-contribution"], checkedIn: false },
    { id: "attendee-107", name: "Ava Patel", email: "ava@example.com", organization: "Code Commons", eventId: "open-source-weekend-2027", sessionIds: ["project-showcase"], checkedIn: false },
    { id: "attendee-108", name: "Theo Martin", email: "theo@example.com", organization: "Tiny Tools Club", eventId: "open-source-weekend-2027", sessionIds: ["first-contribution"], checkedIn: false },
];

// Use local midday when formatting dates so timezone conversion does not shift the day.
export const formatEventDate = (date, options = { weekday: "short", month: "short", day: "numeric", year: "numeric" }) =>
    new Intl.DateTimeFormat("en-IN", options).format(new Date(`${date}T12:00:00`));

export const getEventById = (eventId) => events.find((event) => event.id === eventId);
