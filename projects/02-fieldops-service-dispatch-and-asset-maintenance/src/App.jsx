/* App.jsx - Owns temporary work-order data and places the routes inside the FieldOps shell. */
import { useMemo, useState } from "react";
import AppShell from "./components/app/AppShell.jsx";
import { initialWorkOrders } from "./data/fieldOpsSeed.js";

const App = () => {
    // Demo edits live in React state and intentionally reset when the browser reloads.
    const [workOrders, setWorkOrders] = useState(initialWorkOrders);
    const technicians = useMemo(() => [...new Set(workOrders.map((item) => item.technician))], [workOrders]);
    const saveWorkOrder = (workOrder) => setWorkOrders((items) => items.some((item) => item.id === workOrder.id)
        ? items.map((item) => item.id === workOrder.id ? workOrder : item)
        : [...items, workOrder]);
    const updateWorkOrder = (id, changes) => setWorkOrders((items) => items.map((item) => item.id === id ? { ...item, ...changes } : item));
    const removeWorkOrder = (id) => setWorkOrders((items) => items.filter((item) => item.id !== id));

    return <AppShell workOrders={workOrders} technicians={technicians} saveWorkOrder={saveWorkOrder} updateWorkOrder={updateWorkOrder} removeWorkOrder={removeWorkOrder} />;
};

export default App;
