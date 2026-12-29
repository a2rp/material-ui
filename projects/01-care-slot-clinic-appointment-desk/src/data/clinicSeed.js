// clinicSeed.js - Supplies realistic clinic records that reset when the page reloads.
import dayjs from "dayjs";

export const patients = [
    // These fictional demo portraits use Faker's free AI-generated person portrait assets.
    { id: "p-101", name: "Amara Johnson", email: "amara.j@example.test", phone: "(503) 555-0141", birthDate: "1987-03-12", visits: 8, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/128/12.jpg" },
    { id: "p-102", name: "Ethan Miller", email: "ethan.m@example.test", phone: "(503) 555-0178", birthDate: "1994-07-21", visits: 3, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/128/27.jpg" },
    { id: "p-103", name: "Sofia Garcia", email: "sofia.g@example.test", phone: "(503) 555-0182", birthDate: "1979-11-05", visits: 12, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/128/35.jpg" },
    { id: "p-104", name: "Noah Williams", email: "noah.w@example.test", phone: "(503) 555-0126", birthDate: "2001-01-28", visits: 2, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/128/51.jpg" },
    { id: "p-105", name: "Maya Chen", email: "maya.c@example.test", phone: "(503) 555-0114", birthDate: "1990-09-16", visits: 6, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/128/68.jpg" },
    { id: "p-106", name: "Leo Fischer", email: "leo.f@example.test", phone: "(503) 555-0169", birthDate: "1968-06-02", visits: 15, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/128/73.jpg" },
    { id: "p-107", name: "Zara Khan", email: "zara.k@example.test", phone: "(503) 555-0193", birthDate: "1997-12-30", visits: 4, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/128/82.jpg" },
    { id: "p-108", name: "Theo Martin", email: "theo.m@example.test", phone: "(503) 555-0135", birthDate: "1982-04-09", visits: 9, avatarUrl: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/128/91.jpg" },
];

export const providers = [
    { id: "d-1", name: "Dr. Olivia Bennett", specialty: "Primary care", color: "#5146d8", initials: "OB" },
    { id: "d-2", name: "Dr. Marcus Reed", specialty: "Cardiology", color: "#0c8b83", initials: "MR" },
    { id: "d-3", name: "Dr. Priya Nair", specialty: "Dermatology", color: "#d77942", initials: "PN" },
    { id: "d-4", name: "Dr. James Park", specialty: "Pediatrics", color: "#3878bd", initials: "JP" },
];

export const services = [
    { name: "Primary care visit", duration: 30, fee: 95 },
    { name: "Follow-up visit", duration: 20, fee: 65 },
    { name: "Cardiology consultation", duration: 45, fee: 160 },
    { name: "Skin consultation", duration: 30, fee: 120 },
    { name: "Child wellness visit", duration: 30, fee: 110 },
];

const appointmentSeed = [
    ["p-101", "d-1", 0, "09:00", "Primary care visit", "Confirmed"],
    ["p-102", "d-4", 0, "09:30", "Child wellness visit", "Checked in"],
    ["p-103", "d-2", 0, "10:15", "Cardiology consultation", "Confirmed"],
    ["p-104", "d-4", 0, "11:00", "Follow-up visit", "Confirmed"],
    ["p-105", "d-3", 0, "13:30", "Skin consultation", "Confirmed"],
    ["p-106", "d-1", 1, "09:15", "Follow-up visit", "Completed"],
    ["p-107", "d-2", 1, "11:30", "Cardiology consultation", "Confirmed"],
    ["p-108", "d-3", 2, "14:00", "Skin consultation", "Cancelled"],
    ["p-101", "d-1", 3, "10:00", "Follow-up visit", "Confirmed"],
    ["p-103", "d-2", 4, "15:00", "Follow-up visit", "Completed"],
    ["p-105", "d-1", 5, "09:45", "Primary care visit", "Confirmed"],
    ["p-106", "d-2", 6, "13:00", "Cardiology consultation", "Confirmed"],
];

export const createInitialAppointments = () => appointmentSeed.map(([patientId, providerId, dayOffset, time, service, status], index) => ({
    id: `apt-${index + 1}`,
    patientId,
    providerId,
    date: dayjs().add(dayOffset, "day").format("YYYY-MM-DD"),
    time,
    service,
    status,
    reason: "",
}));
