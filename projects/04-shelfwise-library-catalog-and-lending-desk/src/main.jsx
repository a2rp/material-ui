// File: main.jsx
// Purpose: Mount React and provide the router and MUI's browser reset.

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* MUI's reset keeps browser defaults consistent across the app. */}
        <CssBaseline />
        {/* App contains the shared layout and all URL-based pages. */}
        <App />
    </BrowserRouter>,
);
