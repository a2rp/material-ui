// File: ScrollToTopButton.jsx
// Purpose: Offer one accessible button for returning to the start of a long page.

import { useEffect, useState } from "react";
import { Fab } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 420);
        window.addEventListener("scroll", updateVisibility, { passive: true });
        updateVisibility();
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!visible) return null;

    return (
        <Fab
            className="back-to-top"
            size="medium"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            <FiArrowUp aria-hidden="true" />
        </Fab>
    );
};

export default ScrollToTopButton;
