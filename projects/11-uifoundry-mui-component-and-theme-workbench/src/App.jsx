// App.jsx: Owns the editable theme tokens and shared workbench shell.
import { useMemo, useState } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";

import AppRoutes from "./AppRoutes.jsx";
import AppShell from "./components/app/AppShell.jsx";
import { createAppTheme } from "./theme.js";

const initialThemeSettings = {
    primary: "#2d6c5b",
    spacing: 8,
    radius: 10,
};

const App = () => {
    const [themeSettings, setThemeSettings] = useState(initialThemeSettings);
    const theme = useMemo(() => createAppTheme(themeSettings), [themeSettings]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppShell>
                <AppRoutes
                    themeSettings={themeSettings}
                    onThemeSettingsChange={setThemeSettings}
                />
            </AppShell>
        </ThemeProvider>
    );
};

export default App;
