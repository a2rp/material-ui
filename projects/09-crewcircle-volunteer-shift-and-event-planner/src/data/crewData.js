/* crewData.js - Holds fictional demo records and generated volunteer portraits. */
import { Avatar as DiceBearAvatar, Style } from "@dicebear/core";
import notionistsDefinition from "@dicebear/styles/notionists.json";

const portraitStyle = new Style(notionistsDefinition);

// Seeded portraits stay consistent for the same person without loading remote images.
export const createVolunteerPortrait = (seed) =>
    new DiceBearAvatar(portraitStyle, { seed }).toDataUri();

export const createId = (prefix) =>
    `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

export const volunteerRoles = [
    "Event support",
    "Welcome desk",
    "Food service",
    "Setup and safety",
    "Activity lead",
];

export const initialVolunteers = [
    {
        id: "vol-kavya-shah",
        name: "Kavya Shah",
        email: "kavya.shah@example.com",
        phone: "+91 98765 24018",
        role: "Welcome desk",
        availability: "Weekends",
        weeklyHours: 8,
        note: "Enjoys helping first-time visitors feel welcome.",
        avatar: createVolunteerPortrait("Kavya Shah"),
    },
    {
        id: "vol-omar-lewis",
        name: "Omar Lewis",
        email: "omar.lewis@example.com",
        phone: "+91 98765 24029",
        role: "Setup and safety",
        availability: "Flexible",
        weeklyHours: 12,
        note: "Can bring basic setup tools for outdoor events.",
        avatar: createVolunteerPortrait("Omar Lewis"),
    },
    {
        id: "vol-priya-nair",
        name: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "+91 98765 24031",
        role: "Activity lead",
        availability: "Weekends",
        weeklyHours: 6,
        note: "Available for family and children's activities.",
        avatar: createVolunteerPortrait("Priya Nair"),
    },
    {
        id: "vol-arjun-mehta",
        name: "Arjun Mehta",
        email: "arjun.mehta@example.com",
        phone: "+91 98765 24042",
        role: "Food service",
        availability: "Weekdays",
        weeklyHours: 10,
        note: "Prefers meal preparation and service shifts.",
        avatar: createVolunteerPortrait("Arjun Mehta"),
    },
    {
        id: "vol-isla-morgan",
        name: "Isla Morgan",
        email: "isla.morgan@example.com",
        phone: "+91 98765 24053",
        role: "Event support",
        availability: "Flexible",
        weeklyHours: 14,
        note: "Happy to help wherever an event needs another person.",
        avatar: createVolunteerPortrait("Isla Morgan"),
    },
    {
        id: "vol-rohan-das",
        name: "Rohan Das",
        email: "rohan.das@example.com",
        phone: "+91 98765 24064",
        role: "Setup and safety",
        availability: "Weekends",
        weeklyHours: 5,
        note: "Can arrive early for setup and safety checks.",
        avatar: createVolunteerPortrait("Rohan Das"),
    },
    {
        id: "vol-zara-khan",
        name: "Zara Khan",
        email: "zara.khan@example.com",
        phone: "+91 98765 24075",
        role: "Food service",
        availability: "Flexible",
        weeklyHours: 9,
        note: "Enjoys coordinating food and refreshment stations.",
        avatar: createVolunteerPortrait("Zara Khan"),
    },
    {
        id: "vol-mateo-ruiz",
        name: "Mateo Ruiz",
        email: "mateo.ruiz@example.com",
        phone: "+91 98765 24086",
        role: "Welcome desk",
        availability: "Weekdays",
        weeklyHours: 7,
        note: "Comfortable answering visitor questions.",
        avatar: createVolunteerPortrait("Mateo Ruiz"),
    },
];

export const initialEvents = [
    {
        id: "event-community-garden",
        title: "Community Garden Day",
        location: "Riverside Community Garden, Pune",
        date: "2027-01-16",
        description: "A neighbourhood day for planting, learning, and sharing a meal.",
        shifts: [
            {
                id: "shift-garden-setup",
                role: "Setup and safety",
                start: "2027-01-16T08:00:00",
                durationHours: 2,
                capacity: 4,
                notes: "Set up tables and mark the tool return point.",
                volunteerIds: ["vol-omar-lewis", "vol-rohan-das"],
            },
            {
                id: "shift-garden-welcome",
                role: "Welcome desk",
                start: "2027-01-16T09:30:00",
                durationHours: 3,
                capacity: 4,
                notes: "Keep the printed garden map at the desk.",
                volunteerIds: ["vol-kavya-shah"],
            },
            {
                id: "shift-garden-meal",
                role: "Food service",
                start: "2027-01-16T12:00:00",
                durationHours: 2,
                capacity: 3,
                notes: "Label vegetarian and allergy-aware servings.",
                volunteerIds: ["vol-zara-khan", "vol-arjun-mehta"],
            },
            {
                id: "shift-garden-activities",
                role: "Activity lead",
                start: "2027-01-16T10:00:00",
                durationHours: 2,
                capacity: 3,
                notes: "Prepare seed packets for the children's table.",
                volunteerIds: [],
            },
        ],
    },
    {
        id: "event-open-source-weekend",
        title: "Open Source Weekend",
        location: "Civic Learning Hall, Pune",
        date: "2027-02-06",
        description: "A two-day community event with talks, workshops, and shared meals.",
        shifts: [
            {
                id: "shift-open-source-welcome",
                role: "Welcome desk",
                start: "2027-02-06T08:30:00",
                durationHours: 3,
                capacity: 4,
                notes: "Help attendees find their workshop rooms.",
                volunteerIds: ["vol-mateo-ruiz", "vol-kavya-shah"],
            },
            {
                id: "shift-open-source-activity",
                role: "Activity lead",
                start: "2027-02-06T11:00:00",
                durationHours: 2,
                capacity: 3,
                notes: "Help the workshop host keep the materials organised.",
                volunteerIds: ["vol-priya-nair"],
            },
            {
                id: "shift-open-source-meal",
                role: "Food service",
                start: "2027-02-06T12:30:00",
                durationHours: 2,
                capacity: 3,
                notes: "Keep the water station filled during lunch.",
                volunteerIds: ["vol-zara-khan"],
            },
        ],
    },
    {
        id: "event-neighbourhood-cleanup",
        title: "Neighbourhood Clean-up",
        location: "Aundh Community Park, Pune",
        date: "2026-11-21",
        description: "A completed community clean-up with a short volunteer thank-you gathering.",
        shifts: [
            {
                id: "shift-cleanup-checkin",
                role: "Welcome desk",
                start: "2026-11-21T08:00:00",
                durationHours: 2,
                capacity: 3,
                notes: "Return the attendance sheet to the organiser.",
                volunteerIds: ["vol-isla-morgan", "vol-rohan-das", "vol-mateo-ruiz"],
            },
        ],
    },
];
