// src/components/app/Footer.jsx renders the shared credits and social links.
import {
    FiBookOpen,
    FiCoffee,
    FiCodepen,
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
    { label: "GitHub", href: "https://github.com/a2rp", icon: FiGithub },
    {
        label: "GitHub repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: FiBookOpen,
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    {
        label: "Donation page",
        href: "https://a2rp-donation-page.netlify.app/",
        icon: FiMessageCircle,
    },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiHeart },
];

const Footer = () => (
    <footer className="app-footer">
        <div className="footer-credit">
            <span>Copyright © 2026. All rights reserved.</span>
            <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                Built by Ashish Ranjan
            </a>
        </div>
        <div className="footer-links" aria-label="Social and project links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    data-title={label}
                    aria-label={label}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </div>
    </footer>
);

export default Footer;
