// src/components/ui/ScrollToTopButton.jsx shows a small return-to-top control.
import { useEffect, useState } from "react";
import { Fab, Fade } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 440);
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    return (
        <Fade in={visible}>
            <Fab
                className="scroll-top-button"
                size="medium"
                color="primary"
                aria-label="Scroll to top"
                data-title="Scroll to top"
                onClick={() => {
                    const reducedMotion = window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                    ).matches;
                    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
                }}
                sx={{
                    position: "fixed",
                    right: { xs: 18, md: 26 },
                    bottom: { xs: 82, md: 28 },
                    zIndex: 1200,
                }}
            >
                <FiArrowUp aria-hidden="true" />
            </Fab>
        </Fade>
    );
};

export default ScrollToTopButton;
