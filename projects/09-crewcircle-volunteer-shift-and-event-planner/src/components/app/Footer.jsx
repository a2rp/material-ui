/* Footer.jsx - Renders the shared two-row project footer and accessible external links. */
import { Box, Typography } from "@mui/material";
import {
    FiCode,
    FiCodepen,
    FiCoffee,
    FiFacebook,
    FiGithub,
    FiGlobe,
    FiHeart,
    FiLinkedin,
    FiMail,
    FiMessageCircle,
    FiYoutube,
} from "react-icons/fi";

const footerLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FiGithub },
    { label: "GitHub repositories", href: "https://github.com/a2rp?tab=repositories", icon: FiCode },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiMessageCircle },
];

const Footer = () => (
    <Box component="footer" className="app-footer">
        <Box className="footer-main-row">
            <Typography variant="caption">
                Copyright © 2026. All rights reserved.
            </Typography>
            <Typography variant="caption">
                Built by{" "}
                <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                    Ashish Ranjan
                </a>
            </Typography>
        </Box>
        <nav className="footer-links" aria-label="Developer links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={label}
                    data-title={label}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </Box>
);

export default Footer;
