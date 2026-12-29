// File: App.jsx
// Purpose: Create the shared inventory state and pass it into the app shell.

import AppShell from "./components/app/AppShell.jsx";
import useInventoryState from "./hooks/useInventoryState.js";

const App = () => {
    // The parent keeps inventory in memory so every route sees the same demo records.
    const inventory = useInventoryState();

    return <AppShell inventory={inventory} />;
};

export default App;
