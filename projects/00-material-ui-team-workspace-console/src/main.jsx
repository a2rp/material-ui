// File: main.jsx
// Use: Start the React application in the root element from index.html.
// Work: Applies MUI's global reset and sets up browser routing around App.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        {/* MUI's baseline resets browser defaults, similar to global reset rules in CSS. */}
        <CssBaseline />
        {/* BrowserRouter reads the URL and lets App show the matching page. */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            {/* App contains the shared layout and the current route's page. */}
            <App />
        </BrowserRouter>
    </>,
);
