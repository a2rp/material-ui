// File: main.jsx
// Purpose: Start React, apply MUI's browser reset, and enable app routes.

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* CssBaseline resets browser defaults so MUI and the app share a clean starting point. */}
        <CssBaseline />
        {/* App contains the shared navigation, page routes, and footer. */}
        <App />
    </BrowserRouter>,
);
