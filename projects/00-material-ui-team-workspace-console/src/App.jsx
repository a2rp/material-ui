// File: App.jsx
// Use: Connect the app-wide layout, browser title, and route content.
// Work: Owns workspace state and passes its data and actions to the active page.
import { Box } from "@mui/material";

import AppRoutes from "./AppRoutes";
import AppShell from "./components/app/AppShell";
import DocumentTitle from "./components/app/DocumentTitle";
import useWorkspaceState from "./hooks/useWorkspaceState";

const App = () => {
    const workspaceState = useWorkspaceState();

    return (
        <Box sx={{ width: "100%", minWidth: 0, minHeight: "100vh", display: "flex" }}>
            <DocumentTitle />
            <AppShell>
                <AppRoutes workspaceState={workspaceState} />
            </AppShell>
        </Box>
    );
};

export default App;
