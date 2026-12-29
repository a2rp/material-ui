/* ScrollToTopButton.jsx - Shows an accessible shortcut after the visitor scrolls down the page. */
import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // The button only appears after the visitor has moved away from the page top.
        const updateVisibility = () => setIsVisible(window.scrollY > 400);
        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) return null;

    // The page's CSS smooth-scroll rule handles motion and respects reduced-motion settings.
    return <IconButton className="scroll-top-button" aria-label="Back to top" data-title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}>
        <FiArrowUp aria-hidden="true" />
    </IconButton>;
};

export default ScrollToTopButton;
