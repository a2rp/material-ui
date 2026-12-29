/* ScrollToTopButton.jsx - Reveals one accessible smooth-scroll control on long pages. */
import { useEffect, useState } from "react";
import { Fade, Fab } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 360);

        window.addEventListener("scroll", updateVisibility, { passive: true });
        updateVisibility();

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
        <Fade in={visible} unmountOnExit>
            <Fab
                className="scroll-to-top"
                size="medium"
                color="primary"
                aria-label="Scroll to top"
                onClick={scrollToTop}
            >
                <FiArrowUp aria-hidden="true" />
            </Fab>
        </Fade>
    );
};

export default ScrollToTopButton;
