// File: main.jsx
// Purpose: Mount the React app, reset browser defaults, and enable client-side routes.

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";

import "./index.css";
import "./components/app/app.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* CssBaseline gives MUI components a consistent browser starting point. */}
        <CssBaseline />
        {/* App owns the shared inventory state, navigation, routes, and footer. */}
        <App />
    </BrowserRouter>,
);
