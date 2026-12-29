// File: applications.js
// Purpose: Provide fictional scholarship applications for the frontend-only review demo.

export const initialApplications = [
    {
        id: "ap-1048",
        name: "Aarav Mehta",
        email: "aarav.mehta@example.test",
        program: "STEM Futures Award",
        school: "Pune Institute of Technology",
        submitted: "2026-12-18",
        requestedAmount: 80000,
        status: "In review",
        reviewer: "Maya Kapoor",
        gpa: "3.8 / 4.0",
        essay:
            "I want to build low-cost water quality sensors for small communities. " +
            "This award would help me complete the field testing and share the design with local schools.",
        scores: { impact: 4, readiness: 4, clarity: 5, alignment: 4 },
    },
    {
        id: "ap-1049",
        name: "Nisha Rao",
        email: "nisha.rao@example.test",
        program: "Community Leaders Grant",
        school: "Mysuru College of Social Work",
        submitted: "2026-12-17",
        requestedAmount: 60000,
        status: "Pending",
        reviewer: "Unassigned",
        gpa: "3.7 / 4.0",
        essay:
            "My project pairs first-generation college students with trained peer mentors. " +
            "The grant would fund accessible materials and a small pilot across two campuses.",
        scores: { impact: 0, readiness: 0, clarity: 0, alignment: 0 },
    },
    {
        id: "ap-1050",
        name: "Kabir Shah",
        email: "kabir.shah@example.test",
        program: "STEM Futures Award",
        school: "National Design and Engineering College",
        submitted: "2026-12-16",
        requestedAmount: 95000,
        status: "Shortlisted",
        reviewer: "Rohan Das",
        gpa: "3.9 / 4.0",
        essay:
            "I am prototyping an affordable assistive reading device with open-source parts. " +
            "The funding covers user testing and a first small production run.",
        scores: { impact: 5, readiness: 4, clarity: 4, alignment: 5 },
    },
    {
        id: "ap-1051",
        name: "Leela Iyer",
        email: "leela.iyer@example.test",
        program: "Arts & Culture Fellowship",
        school: "Chennai School of Visual Arts",
        submitted: "2026-12-15",
        requestedAmount: 50000,
        status: "Pending",
        reviewer: "Unassigned",
        gpa: "3.6 / 4.0",
        essay:
            "I plan to document neighborhood craftspeople through a short illustrated archive. " +
            "The fellowship would help pay participants and print a community copy.",
        scores: { impact: 0, readiness: 0, clarity: 0, alignment: 0 },
    },
    {
        id: "ap-1052",
        name: "Devika Nair",
        email: "devika.nair@example.test",
        program: "Community Leaders Grant",
        school: "Kochi School of Public Health",
        submitted: "2026-12-14",
        requestedAmount: 72000,
        status: "In review",
        reviewer: "Maya Kapoor",
        gpa: "3.9 / 4.0",
        essay:
            "This project brings practical nutrition workshops to community kitchens. " +
            "The grant would support translation, travel, and reusable teaching kits.",
        scores: { impact: 4, readiness: 3, clarity: 4, alignment: 4 },
    },
    {
        id: "ap-1053",
        name: "Ishan Verma",
        email: "ishan.verma@example.test",
        program: "STEM Futures Award",
        school: "Delhi School of Computing",
        submitted: "2026-12-12",
        requestedAmount: 88000,
        status: "Awarded",
        reviewer: "Rohan Das",
        gpa: "3.8 / 4.0",
        essay:
            "A neighborhood energy dashboard can help residents understand daily use. " +
            "I want to test the prototype with three local housing groups.",
        scores: { impact: 5, readiness: 5, clarity: 4, alignment: 5 },
        awardAmount: 75000,
    },
    {
        id: "ap-1054",
        name: "Sara Fernandes",
        email: "sara.fernandes@example.test",
        program: "Arts & Culture Fellowship",
        school: "Goa Institute of Performing Arts",
        submitted: "2026-12-11",
        requestedAmount: 45000,
        status: "Pending",
        reviewer: "Unassigned",
        gpa: "3.5 / 4.0",
        essay:
            "I am creating free weekend music sessions for young people. " +
            "The fellowship would provide accessible instruments and transport support.",
        scores: { impact: 0, readiness: 0, clarity: 0, alignment: 0 },
    },
    {
        id: "ap-1055",
        name: "Ritwik Sen",
        email: "ritwik.sen@example.test",
        program: "Community Leaders Grant",
        school: "Kolkata University",
        submitted: "2026-12-10",
        requestedAmount: 68000,
        status: "Declined",
        reviewer: "Maya Kapoor",
        gpa: "3.4 / 4.0",
        essay:
            "The proposed project collects oral histories from a changing market district " +
            "and makes a public learning resource for local students.",
        scores: { impact: 3, readiness: 3, clarity: 4, alignment: 3 },
    },
];

export const reviewerOptions = ["Maya Kapoor", "Rohan Das", "Ananya Bose"];

export const reviewCriteria = [
    { key: "impact", label: "Community impact" },
    { key: "readiness", label: "Project readiness" },
    { key: "clarity", label: "Application clarity" },
    { key: "alignment", label: "Program alignment" },
];

export const programOptions = [
    "All programs",
    "STEM Futures Award",
    "Community Leaders Grant",
    "Arts & Culture Fellowship",
];
