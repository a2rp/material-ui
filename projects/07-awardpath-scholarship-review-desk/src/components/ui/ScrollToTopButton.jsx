// File: ScrollToTopButton.jsx
// Purpose: Offer one accessible, reduced-motion-aware way to return to the top of a long page.

import { useEffect, useState } from "react";
import { Fab } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 360);

        window.addEventListener("scroll", updateVisibility, { passive: true });
        updateVisibility();

        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <Fab
            className="scroll-top-button"
            size="medium"
            aria-label="Scroll to top"
            data-title="Scroll to top"
            onClick={() => {
                const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth";

                window.scrollTo({ top: 0, behavior });
            }}
        >
            <FiArrowUp aria-hidden="true" />
        </Fab>
    );
};

export default ScrollToTopButton;
