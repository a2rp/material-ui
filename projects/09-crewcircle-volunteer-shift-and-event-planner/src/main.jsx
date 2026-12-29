/* main.jsx - Mounts CrewCircle with routing, the shared theme, and date localization. */
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import App from "./App.jsx";
import { appTheme } from "./theme.js";
import "./index.css";

// Providers are mounted once so every route shares the same Material UI and date settings.
createRoot(document.getElementById("root")).render(
    <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </LocalizationProvider>
    </ThemeProvider>,
);
