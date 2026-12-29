// ScrollToTopButton.jsx: Offers one accessible way back to the page top.
import { useEffect, useState } from "react";
import { Fab, Fade } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 360);

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    const scrollToTop = () => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    };

    return (
        <Fade in={isVisible} unmountOnExit>
            <Fab
                className="back-to-top"
                color="primary"
                size="small"
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                <FiArrowUp aria-hidden="true" />
            </Fab>
        </Fade>
    );
};

export default ScrollToTopButton;
