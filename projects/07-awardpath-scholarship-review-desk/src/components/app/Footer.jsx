// File: Footer.jsx
// Purpose: Show the required two-row attribution and accessible personal, social, and support links.

import { Box, Link } from "@mui/material";
import {
    FiCoffee,
    FiCode,
    FiFacebook,
    FiGithub,
    FiGlobe,
    FiHeart,
    FiLinkedin,
    FiMail,
    FiYoutube,
} from "react-icons/fi";

const footerLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FiGithub },
    { label: "GitHub repositories", href: "https://github.com/a2rp?tab=repositories", icon: FiCode },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiCode },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiHeart },
];

const Footer = () => (
    <Box component="footer" className="app-footer">
        <Box className="footer-top-row">
            <span>Copyright © 2026. All rights reserved.</span>
            <Link
                href="https://www.ashishranjan.net/"
                target="_blank"
                rel="noreferrer"
                data-title="Visit Ashish Ranjan's personal website"
            >
                Built by Ashish Ranjan
            </Link>
        </Box>
        <Box className="footer-links" aria-label="Personal and social links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <Link
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={label}
                    data-title={label}
                >
                    <Icon aria-hidden="true" />
                </Link>
            ))}
        </Box>
    </Box>
);

export default Footer;
