// File: Footer.jsx
// Purpose: Display the required creator, social, email, and support links in two rows.

import { Box, Typography } from "@mui/material";
import {
    FaCoffee,
    FaCodepen,
    FaFacebookF,
    FaGithub,
    FaGlobe,
    FaHeart,
    FaHandHoldingHeart,
    FaLinkedinIn,
    FaEnvelope,
    FaYoutube,
} from "react-icons/fa";

const footerLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FaGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FaGithub },
    {
        label: "GitHub repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: FaGithub,
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FaLinkedinIn },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FaFacebookF },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FaYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FaCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FaEnvelope },
    {
        label: "Donation page",
        href: "https://a2rp-donation-page.netlify.app/",
        icon: FaHandHoldingHeart,
    },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FaCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FaHeart },
];

const Footer = () => (
    <Box component="footer" className="app-footer">
        <Box className="app-footer__top">
            <Typography>Copyright © 2026. All rights reserved.</Typography>
            <Typography>
                Built by{" "}
                <a
                    className="text-link"
                    href="https://www.ashishranjan.net/"
                    target="_blank"
                    rel="noreferrer"
                    data-title="Open Ashish Ranjan's website"
                >
                    Ashish Ranjan
                </a>
            </Typography>
        </Box>
        <Box className="app-footer__links" aria-label="Ashish Ranjan links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <a
                    key={label}
                    className="icon-link"
                    href={href}
                    aria-label={label}
                    data-title={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </Box>
    </Box>
);

export default Footer;
