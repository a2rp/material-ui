// main.jsx
// Use: Create the React root and install the shared MUI baseline and router.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";

import "./index.css";

// CssBaseline gives MUI components consistent browser defaults at the document level.
createRoot(document.getElementById("root")).render(
    <>
        {/* BrowserRouter enables the internal NavLinks and route pages in VenueFlow. */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            {/* CssBaseline resets common browser defaults before app content appears. */}
            <CssBaseline />
            {/* App owns shared event data, route content, dialogs, and notifications. */}
            <App />
        </BrowserRouter>
    </>,
);
