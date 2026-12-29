// Starting sample records for this frontend demo. They reset when the page reloads.
export const seedWorkspace = {
    // Member records power the Team table and the dashboard counts.
    members: [
        { id: "mem-1001", name: "Maya Chen", email: "maya@workloom.demo", team: "Product", role: "Admin", status: "Active", joined: "2026-01-12" },
        { id: "mem-1002", name: "Theo Martin", email: "theo@workloom.demo", team: "Engineering", role: "Manager", status: "Active", joined: "2026-02-03" },
        { id: "mem-1003", name: "Ava Patel", email: "ava@workloom.demo", team: "Design", role: "Member", status: "Active", joined: "2026-02-18" },
        { id: "mem-1004", name: "Noah Williams", email: "noah@workloom.demo", team: "Engineering", role: "Member", status: "Invited", joined: "2026-03-02" },
        { id: "mem-1005", name: "Sofia Garcia", email: "sofia@workloom.demo", team: "Customer success", role: "Manager", status: "Active", joined: "2026-03-06" },
        { id: "mem-1006", name: "Ethan Brooks", email: "ethan@workloom.demo", team: "Product", role: "Member", status: "Suspended", joined: "2026-03-08" },
        { id: "mem-1007", name: "Zara Khan", email: "zara@workloom.demo", team: "Design", role: "Member", status: "Active", joined: "2026-03-10" },
        { id: "mem-1008", name: "Leo Fischer", email: "leo@workloom.demo", team: "Customer success", role: "Viewer", status: "Active", joined: "2026-03-11" },
    ],
    // Each role stores one true/false value for every access permission.
    roles: [
        { id: "role-admin", name: "Admin", description: "Full workspace access", permissions: { members: true, projects: true, billing: true, settings: true } },
        { id: "role-manager", name: "Manager", description: "Manage team work and people", permissions: { members: true, projects: true, billing: false, settings: false } },
        { id: "role-member", name: "Member", description: "Collaborate on assigned work", permissions: { members: false, projects: true, billing: false, settings: false } },
        { id: "role-viewer", name: "Viewer", description: "View shared workspace information", permissions: { members: false, projects: false, billing: false, settings: false } },
    ],
    // These values fill in the workspace profile and preference controls.
    settings: {
        name: "Workloom Studio",
        domain: "workloom.demo",
        description: "A calm space for our product team to plan and do focused work.",
        allowInvites: true,
        weeklyDigest: true,
    },
    // Recent sample events give the activity page content on its first load.
    activity: [
        { id: "evt-1", actor: "Maya Chen", action: "updated workspace access settings", target: "Workspace settings", time: "2026-03-12T09:40:00", kind: "settings" },
        { id: "evt-2", actor: "Theo Martin", action: "invited Noah Williams", target: "Engineering", time: "2026-03-12T08:25:00", kind: "member" },
        { id: "evt-3", actor: "Ava Patel", action: "updated the product handoff", target: "Design team", time: "2026-03-11T16:10:00", kind: "team" },
        { id: "evt-4", actor: "Maya Chen", action: "changed a role permission", target: "Manager role", time: "2026-03-11T13:05:00", kind: "role" },
        { id: "evt-5", actor: "Sofia Garcia", action: "joined the workspace", target: "Customer success", time: "2026-03-10T10:15:00", kind: "member" },
    ],
};
