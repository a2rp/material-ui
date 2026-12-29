// File: main.jsx
// Purpose: Mount the React application, provide route handling, and load global styles.

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";
import "./App.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        {/* CssBaseline normalizes browser defaults for the Material UI layout. */}
        <CssBaseline />
        <App />
    </BrowserRouter>,
);
