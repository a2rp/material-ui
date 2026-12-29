// src/main.jsx mounts Frameboard with the shared theme and client-side routes.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";

import App from "./App.jsx";
import { frameboardTheme } from "./theme.js";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider theme={frameboardTheme}>
            <CssBaseline />
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <App />
            </BrowserRouter>
        </ThemeProvider>
    </StrictMode>,
);
