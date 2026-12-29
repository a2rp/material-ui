// File: config.js
// Purpose: Keep AwardPath navigation labels, paths, and icons in one small configuration.

import {
    FiBookOpen,
    FiCheckSquare,
    FiGrid,
    FiUsers,
} from "react-icons/fi";

export const appConfig = {
    name: "AwardPath",
    workspace: "Scholarship office",
    navigation: [
        { label: "Overview", path: "/", icon: FiGrid },
        { label: "Applications", path: "/applications", icon: FiUsers },
        { label: "Reviews", path: "/reviews", icon: FiCheckSquare },
        { label: "Project guide", path: "/guide", icon: FiBookOpen },
    ],
};
