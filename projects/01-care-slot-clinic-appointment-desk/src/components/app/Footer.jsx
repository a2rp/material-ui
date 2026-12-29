// Footer.jsx - Shows project ownership and personal, social, contact, and support links.
import { Box, Typography } from "@mui/material";
import {
    TbBrandCodepen,
    TbBrandFacebook,
    TbBrandGithub,
    TbBrandLinkedin,
    TbBrandPatreon,
    TbBrandYoutube,
    TbClipboardList,
    TbCoffee,
    TbHeart,
    TbMail,
    TbWorld,
} from "react-icons/tb";

const footerLinks = [
    { label: "Website", href: "https://www.ashishranjan.net/", icon: TbWorld },
    { label: "GitHub", href: "https://github.com/a2rp", icon: TbBrandGithub },
    { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", icon: TbClipboardList },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: TbBrandLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: TbBrandFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: TbBrandYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: TbBrandCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: TbMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: TbHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: TbCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: TbBrandPatreon },
];

function Footer() {
    return (
        <Box component="footer" className="app-footer">
            {/* Copyright and project credit stay on their own first row. */}
            <Box className="footer-credit">
                <Typography>Copyright {"\u00A9"} 2026. All rights reserved.</Typography>
                <Typography>
                    Built by <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer" data-title="Ashish Ranjan website">Ashish Ranjan</a>
                </Typography>
            </Box>

            {/* Icon links use one centered, wrapping row with CSS hover and focus labels. */}
            <Box className="footer-links" aria-label="Personal and support links">
                {footerLinks.map(({ label, href, icon: Icon }) => {
                    const isEmail = href.startsWith("mailto:");
                    return (
                        <a
                            key={label}
                            href={href}
                            aria-label={label}
                            data-title={label}
                            target={isEmail ? undefined : "_blank"}
                            rel={isEmail ? undefined : "noreferrer"}
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    );
                })}
            </Box>
        </Box>
    );
}

export default Footer;
