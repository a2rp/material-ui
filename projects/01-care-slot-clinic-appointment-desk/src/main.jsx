// main.jsx - Starts React and gives internal pages browser-based URL navigation.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// BrowserRouter lets each CareSlot workflow have a bookmarkable route.
createRoot(document.getElementById("root")).render(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* App provides the shared clinic shell and MUI X date localization. */}
        <App />
    </BrowserRouter>,
);
