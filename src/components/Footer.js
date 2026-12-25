import React from "react";
import { Container } from "react-bootstrap";
import {
  AiFillGithub,
  AiFillYoutube,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

function Footer() {
  const links = [
    {
      href: "https://www.linkedin.com/in/karim-ehab-b221a22a3/",
      label: "LinkedIn",
      icon: <FaLinkedinIn />,
    },
    {
      href: "mailto:karim.ehab.ai@gmail.com",
      label: "Email",
      icon: <AiOutlineMail />,
    },
    {
      href: "https://github.com/Karim-Ehab-AI",
      label: "GitHub",
      icon: <AiFillGithub />,
    },
    {
      href: "https://www.youtube.com/@Karim-Ehab-AI",
      label: "YouTube",
      icon: <AiFillYoutube />,
    },
    {
      href: "https://wa.me/Karim.Ehab.AI",
      label: "WhatsApp (@Karim.Ehab.AI)",
      icon: <FaWhatsapp />,
    },
  ];

  return (
    <footer className="footer">
      <Container>
        <div className="footer-inner">
          <p className="footer-brand">Karim Ehab · AI Engineer</p>
          <ul className="footer-icons">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="footer-icon-link"
                >
                  {item.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
