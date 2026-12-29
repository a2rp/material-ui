// App.jsx - Wraps CareSlot in the localization support needed by MUI X pickers.
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AppRoutes from "./AppRoutes";
import AppShell from "./components/app/AppShell";
import useClinicState from "./hooks/useClinicState";

function App() {
    // One shared owner keeps demo edits available when a visitor moves between pages.
    const clinicState = useClinicState();

    return (
        // The picker provider supplies date parsing and formatting to appointment forms.
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <AppShell>
                <AppRoutes clinicState={clinicState} />
            </AppShell>
        </LocalizationProvider>
    );
}

export default App;
