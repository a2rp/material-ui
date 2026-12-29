// File: ScrollToTopButton.jsx
// Purpose: Show one accessible control for returning to the top of a long page.

import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 420);

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) {
        return null;
    }

    const handleClick = () => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };

    return (
        <IconButton
            className="scroll-top-button"
            aria-label="Back to top"
            data-title="Back to top"
            onClick={handleClick}
        >
            <FiArrowUp aria-hidden="true" />
        </IconButton>
    );
};

export default ScrollToTopButton;
