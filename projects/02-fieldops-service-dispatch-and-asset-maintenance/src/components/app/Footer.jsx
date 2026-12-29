/* Footer.jsx - Shows project copyright and the user's exact personal and support links. */
import { Stack, Typography } from "@mui/material";
import { FiCoffee, FiFacebook, FiGithub, FiGlobe, FiHeart, FiLinkedin, FiMail, FiMonitor, FiYoutube } from "react-icons/fi";

// Keep the footer links in one list so the icon row stays consistent on every route.
const links = [
    ["Website", "https://www.ashishranjan.net/", FiGlobe], ["GitHub", "https://github.com/a2rp", FiGithub],
    ["Repositories", "https://github.com/a2rp?tab=repositories", FiGithub], ["LinkedIn", "https://www.linkedin.com/in/aashishranjan", FiLinkedin],
    ["Facebook", "https://www.facebook.com/theash.ashish/", FiFacebook], ["YouTube", "https://www.youtube.com/@ashishranjan-ashz", FiYoutube],
    ["CodePen", "https://codepen.io/ash1198", FiMonitor], ["Email", "mailto:ash.ranjan09@gmail.com", FiMail],
    ["Donate", "https://a2rp-donation-page.netlify.app/", FiHeart], ["Buy Me a Coffee", "https://buymeacoffee.com/a2rp", FiCoffee],
    ["Patreon", "https://www.patreon.com/a2rp", FiHeart],
];

const Footer = () => (
    <footer className="app-footer">
        <Stack className="footer-credit" direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between" }}>
            <Typography>Copyright © 2026. All rights reserved.</Typography>
            <Typography>Built by <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">Ashish Ranjan</a></Typography>
        </Stack>
        <Stack className="footer-links" direction="row" spacing={1.5} useFlexGap sx={{ justifyContent: "center", flexWrap: "wrap" }}>
            {links.map(([label, href, Icon]) => <a key={label} href={href} aria-label={label} data-title={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><Icon /></a>)}
        </Stack>
    </footer>
);

export default Footer;
