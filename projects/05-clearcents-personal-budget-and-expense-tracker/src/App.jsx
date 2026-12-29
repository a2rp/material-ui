// File: App.jsx
// Purpose: Connect shared demo state to the app shell and route pages.

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import useBudgetTrackerState from "./hooks/useBudgetTrackerState.js";

import "./components/app/app.css";

const App = () => {
    const budgetState = useBudgetTrackerState();

    return (
        <AppShell
            month={budgetState.month}
            onMonthChange={budgetState.setMonth}
            notice={budgetState.notice}
            onCloseNotice={budgetState.closeNotice}
        >
            <AppRoutes budgetState={budgetState} />
        </AppShell>
    );
};

export default App;
