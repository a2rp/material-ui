// ScrollToTopButton.jsx
// Use: Offer one shared control for returning to the top of a long page.
import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Watch scroll position and clean up the listener when the shared button unmounts.
    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 400);
        window.addEventListener("scroll", updateVisibility, { passive: true });
        updateVisibility();
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    // Respect reduced-motion settings when returning to the page top.
    const returnToTop = () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    };

    if (!isVisible) return null;

    return (
        <IconButton className="scroll-top-button" aria-label="Back to top" data-title="Back to top" onClick={returnToTop}>
            <FiArrowUp aria-hidden="true" />
        </IconButton>
    );
};

export default ScrollToTopButton;
