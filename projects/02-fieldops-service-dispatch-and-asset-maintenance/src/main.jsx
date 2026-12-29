/* main.jsx - Starts FieldOps and wraps every page in its router and MUI browser reset. */
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline } from "@mui/material";

import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        {/* CssBaseline gives the browser a consistent starting point for MUI layouts. */}
        <CssBaseline />
        {/* BrowserRouter reads the current URL and renders its matching FieldOps page. */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <App />
        </BrowserRouter>
    </>,
);
