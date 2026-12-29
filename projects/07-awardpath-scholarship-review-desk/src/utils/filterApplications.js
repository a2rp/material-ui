// File: filterApplications.js
// Purpose: Apply URL-backed search, program, and status filters to the demo application list.

export const filterApplications = (applications, filters) => {
    const normalizedQuery = filters.query.trim().toLowerCase();

    return applications.filter((application) => {
        const searchableText = [
            application.name,
            application.email,
            application.program,
            application.school,
            application.reviewer,
        ]
            .join(" ")
            .toLowerCase();

        const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
        const matchesStatus = filters.status === "All statuses" || application.status === filters.status;
        const matchesProgram = filters.program === "All programs" || application.program === filters.program;

        return matchesQuery && matchesStatus && matchesProgram;
    });
};
