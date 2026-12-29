/* fieldOpsSeed.js - Supplies realistic demo technicians, assets, and service jobs for FieldOps. */
const dateAt = (dayOffset, hour, minute = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
};

export const technicians = [
    { id: "tech-olivia", name: "Olivia Bennett", specialty: "Electrical", color: "#5367df" },
    { id: "tech-marcus", name: "Marcus Reed", specialty: "HVAC", color: "#079789" },
    { id: "tech-priya", name: "Priya Nair", specialty: "Equipment", color: "#db7b42" },
    { id: "tech-james", name: "James Park", specialty: "Facilities", color: "#367fc2" },
];

export const initialWorkOrders = [
    { id: "WO-2048", title: "Quarterly HVAC inspection", site: "Riverside Plant", asset: "Air handler AH-04", technician: "Marcus Reed", priority: "High", status: "Scheduled", start: dateAt(0, 9), end: dateAt(0, 10, 30), description: "Inspect filters, fan belts, and cooling performance." },
    { id: "WO-2049", title: "Replace loading bay light", site: "North Warehouse", asset: "Light bank LB-12", technician: "Olivia Bennett", priority: "Normal", status: "In progress", start: dateAt(0, 11), end: dateAt(0, 12), description: "Replace the failed light and test the bay circuit." },
    { id: "WO-2050", title: "Conveyor vibration check", site: "Riverside Plant", asset: "Conveyor CV-03", technician: "Priya Nair", priority: "Urgent", status: "Needs parts", start: dateAt(0, 13), end: dateAt(0, 14, 30), description: "Check the drive bearing and document vibration readings." },
    { id: "WO-2051", title: "Fire panel test", site: "Central Office", asset: "Fire panel FP-01", technician: "James Park", priority: "Normal", status: "Scheduled", start: dateAt(1, 9, 30), end: dateAt(1, 11), description: "Run the monthly panel test and record results." },
    { id: "WO-2052", title: "Pump seal replacement", site: "North Warehouse", asset: "Water pump WP-02", technician: "Priya Nair", priority: "High", status: "Scheduled", start: dateAt(1, 13), end: dateAt(1, 15), description: "Replace a leaking seal and confirm pressure." },
    { id: "WO-2053", title: "Generator service", site: "Central Office", asset: "Generator GN-01", technician: "Marcus Reed", priority: "Normal", status: "Completed", start: dateAt(-1, 10), end: dateAt(-1, 12), description: "Service completed, next review due in 90 days." },
];

export const assetTree = [
    { id: "riverside", label: "Riverside Plant", children: [
        { id: "riverside-production", label: "Production floor", children: [
            { id: "asset-cv03", label: "Conveyor CV-03" },
            { id: "asset-ah04", label: "Air handler AH-04" },
        ] },
    ] },
    { id: "north", label: "North Warehouse", children: [
        { id: "north-loading", label: "Loading bay", children: [{ id: "asset-lb12", label: "Light bank LB-12" }] },
        { id: "asset-wp02", label: "Water pump WP-02" },
    ] },
    { id: "central", label: "Central Office", children: [
        { id: "asset-fp01", label: "Fire panel FP-01" },
        { id: "asset-gn01", label: "Generator GN-01" },
    ] },
];
