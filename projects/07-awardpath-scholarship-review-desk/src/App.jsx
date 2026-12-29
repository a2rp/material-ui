// File: App.jsx
// Purpose: Own the shared in-memory scholarship records and hand them to route pages.

import { useState } from "react";

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import { initialApplications } from "./data/applications.js";

const App = () => {
    const [applications, setApplications] = useState(initialApplications);

    // Review decisions update one shared list so every route shows the same demo data.
    const updateApplication = (applicationId, updates) => {
        setApplications((currentApplications) =>
            currentApplications.map((application) =>
                application.id === applicationId
                    ? { ...application, ...updates }
                    : application,
            ),
        );
    };

    return (
        <AppShell>
            <AppRoutes
                applications={applications}
                onUpdateApplication={updateApplication}
            />
        </AppShell>
    );
};

export default App;
