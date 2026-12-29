// File: ScrollToTopButton.jsx
// Purpose: Offer a small back-to-top control on longer pages.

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

    const scrollToTop = () => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    };

    if (!isVisible) return null;

    return (
        <Fab
            className="back-to-top"
            size="medium"
            color="primary"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-title="Back to top"
        >
            <FiArrowUp aria-hidden="true" />
        </Fab>
    );
};

export default ScrollToTopButton;
