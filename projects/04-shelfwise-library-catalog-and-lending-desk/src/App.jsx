// File: App.jsx
// Purpose: Own the shared demo state and connect it to the app shell and routes.

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import useLibraryDeskState from "./hooks/useLibraryDeskState.js";

import "./components/app/app.css";

const App = () => {
    const desk = useLibraryDeskState();

    return (
        <AppShell notice={desk.notice} onCloseNotice={desk.closeNotice}>
            <AppRoutes desk={desk} />
        </AppShell>
    );
};

export default App;
