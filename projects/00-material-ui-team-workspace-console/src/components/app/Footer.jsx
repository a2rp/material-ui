// File: Footer.jsx
// Use: Show the project's copyright, author attribution, and personal links.
// Work: Renders the two-row footer and accessible React Icon link tooltips.
import { Box, IconButton, Typography } from "@mui/material";
import { LuExternalLink } from "react-icons/lu";
import { FaCodepen, FaCoffee, FaEnvelope, FaFacebook, FaGithub, FaGlobe, FaHeart, FaLinkedin, FaPatreon, FaYoutube } from "react-icons/fa";

import { config } from "../../config";

// Verified personal, social, and support links shown as accessible footer icons.
const footerLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FaGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FaGithub },
    { label: "GitHub repositories", href: "https://github.com/a2rp?tab=repositories", icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FaLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FaFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FaYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FaCodepen },
    { label: "Email Ashish", href: "mailto:ash.ranjan09@gmail.com", icon: FaEnvelope },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: FaHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FaCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FaPatreon },
];

// Show each link's label on hover and keyboard focus without adding visible text.
const footerLinkTooltipSx = {
    position: "relative",
    "&::after": {
        content: "attr(data-title)",
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: "calc(100% + 8px)",
        px: 1,
        py: 0.5,
        borderRadius: 1,
        bgcolor: "grey.900",
        color: "common.white",
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
        pointerEvents: "none",
        opacity: 0,
        visibility: "hidden",
        zIndex: 1500,
        transition: "opacity 120ms ease, visibility 120ms ease",
    },
    "&:hover::after, &:focus-visible::after": {
        opacity: 1,
        visibility: "visible",
    },
};

const Footer = () => (
    <Box
        component="footer"
        sx={{
            px: { xs: 2, sm: 3, lg: 4 },
            py: 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "stretch",
            gap: 2,
            flexWrap: "wrap",
        }}
    >
        {/* Keep copyright and author attribution together in the first row. */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
            <Typography variant="caption" color="text.secondary">
                Copyright © 2026. All rights reserved.
            </Typography>
            <Typography variant="caption" color="text.secondary">
                Built by{" "}
                <Box
                    component="a"
                    href={config.developer.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Ashish Ranjan's personal website"
                    data-title="Ashish Ranjan's personal website"
                    sx={{ ...footerLinkTooltipSx, color: "inherit" }}
                >
                    {config.developer.name} <LuExternalLink size={13} aria-hidden="true" />
                </Box>
            </Typography>
        </Box>
        {/* Keep all personal and support links together in a dedicated footer row. */}
        <Box component="nav" aria-label="Ashish Ranjan links" sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 0.75, pt: 1, borderTop: 1, borderColor: "divider" }}>
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={label}
                    data-title={label}
                    size="small"
                    sx={{
                        ...footerLinkTooltipSx,
                        color: "text.secondary",
                        transition: "box-shadow 160ms ease, color 160ms ease",
                        "&:hover": { color: "primary.main", boxShadow: 1 },
                    }}
                >
                    <Icon size={17} aria-hidden="true" />
                </IconButton>
            ))}
        </Box>
    </Box>
);

export default Footer;
