// Footer.jsx
// Use: Show the project copyright and the author's social, personal, and support links.
import { Box, IconButton, Typography } from "@mui/material";
import {
    FaCodepen,
    FaCoffee,
    FaEnvelope,
    FaFacebook,
    FaGithub,
    FaGlobe,
    FaHeart,
    FaLinkedin,
    FaPatreon,
    FaYoutube,
} from "react-icons/fa";

import { appConfig } from "../../config.js";

const socialIcons = {
    website: FaGlobe,
    github: FaGithub,
    repositories: FaGithub,
    linkedin: FaLinkedin,
    facebook: FaFacebook,
    youtube: FaYoutube,
    codepen: FaCodepen,
    email: FaEnvelope,
    donate: FaHeart,
    coffee: FaCoffee,
    patreon: FaPatreon,
};

const Footer = () => (
    <Box component="footer" className="app-footer">
        {/* Keep the copyright and author credit in one readable line. */}
        <Box className="footer-credit-row">
            <Typography>Copyright © 2026. All rights reserved.</Typography>
            <Typography>
                Built by <a href={appConfig.developer.website} target="_blank" rel="noreferrer" data-title="Ashish Ranjan's website" className="footer-credit-link">Ashish Ranjan</a>
            </Typography>
        </Box>
        {/* Each icon link gets an accessible name and a CSS tooltip label. */}
        <Box className="footer-social-row" aria-label="Ashish Ranjan links">
            {appConfig.developer.links.map(({ label, href, icon }) => {
                const SocialIcon = socialIcons[icon];
                return (
                    <IconButton
                        key={label}
                        component="a"
                        href={href}
                        target={href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                        aria-label={label}
                        data-title={label}
                        className="footer-link"
                        size="small"
                    >
                        <SocialIcon aria-hidden="true" />
                    </IconButton>
                );
            })}
        </Box>
    </Box>
);

export default Footer;
