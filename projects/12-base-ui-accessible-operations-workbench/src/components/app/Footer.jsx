// Footer.jsx: Shows the required two-row project credit and accessible link set.
import {
  FiCoffee,
  FiGithub,
  FiGlobe,
  FiHeart,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
  FiYoutube,
} from "react-icons/fi";

const footerLinks = [
  {
    label: "Personal website",
    href: "https://www.ashishranjan.net/",
    icon: FiGlobe,
  },
  { label: "GitHub profile", href: "https://github.com/a2rp", icon: FiGithub },
  {
    label: "GitHub repositories",
    href: "https://github.com/a2rp?tab=repositories",
    icon: FiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aashishranjan",
    icon: FiLinkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/theash.ashish/",
    icon: FiMessageCircle,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ashishranjan-ashz",
    icon: FiYoutube,
  },
  { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiHeart },
  { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
  {
    label: "Donation page",
    href: "https://a2rp-donation-page.netlify.app/",
    icon: FiHeart,
  },
  {
    label: "Buy Me a Coffee",
    href: "https://buymeacoffee.com/a2rp",
    icon: FiCoffee,
  },
  { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiHeart },
];

const Footer = () => (
  <footer className="footer">
    <div className="footer-main">
      <span>Copyright © 2026. All rights reserved.</span>
      <span>
        Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
      </span>
    </div>
    <nav className="footer-links" aria-label="Personal and support links">
      {footerLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          data-title={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  </footer>
);

export default Footer;
