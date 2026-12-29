// File: useWorkspaceState.js
// Use: Keep the workspace's shared, in-memory data and update actions together.
// Work: Lets App pass the same members, roles, settings, and activity to every route.
import { useState } from "react";

import { seedWorkspace } from "../data/seed";

// Build one activity record whenever a visitor changes the demo workspace.
const createActivity = (actor, action, target, kind) => ({
    id: `evt-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
    actor,
    action,
    target,
    time: new Date().toISOString(),
    kind,
});

// App calls this hook once so its state stays available while routes change.
const useWorkspaceState = () => {
    // Sample data is kept in memory and returns to its starting values on refresh.
    const [workspace, setWorkspace] = useState(seedWorkspace);

    const addActivity = (entry) => {
        setWorkspace((current) => ({
            ...current,
            activity: [createActivity("You", entry.action, entry.target, entry.kind), ...current.activity],
        }));
    };

    const addMember = (member) => {
        const newMember = {
            ...member,
            id: `mem-${Date.now()}`,
            status: "Invited",
            joined: new Date().toISOString().slice(0, 10),
        };
        setWorkspace((current) => ({
            ...current,
            members: [newMember, ...current.members],
            activity: [createActivity("You", `invited ${newMember.name}`, newMember.team, "member"), ...current.activity],
        }));
    };

    const updateMember = (member) => {
        setWorkspace((current) => ({
            ...current,
            members: current.members.map((item) => item.id === member.id ? member : item),
            activity: [createActivity("You", `updated ${member.name}'s profile`, member.team, "member"), ...current.activity],
        }));
    };

    const removeMember = (member) => {
        setWorkspace((current) => ({
            ...current,
            members: current.members.filter((item) => item.id !== member.id),
            activity: [createActivity("You", `removed ${member.name}`, member.team, "member"), ...current.activity],
        }));
    };

    const updatePermission = (roleId, permission, value) => {
        setWorkspace((current) => {
            const role = current.roles.find((item) => item.id === roleId);
            return {
                ...current,
                roles: current.roles.map((item) => item.id === roleId
                    ? { ...item, permissions: { ...item.permissions, [permission]: value } }
                    : item),
                activity: [createActivity("You", `changed ${permission} access`, `${role?.name ?? "Role"} role`, "role"), ...current.activity],
            };
        });
    };

    const saveSettings = (settings) => {
        setWorkspace((current) => ({
            ...current,
            settings,
            activity: [createActivity("You", "saved workspace preferences", settings.name, "settings"), ...current.activity],
        }));
    };

    // Return the data and update functions together so App can pass them to routes.
    return {
        ...workspace,
        addActivity,
        addMember,
        updateMember,
        removeMember,
        updatePermission,
        saveSettings,
    };
};

export default useWorkspaceState;
