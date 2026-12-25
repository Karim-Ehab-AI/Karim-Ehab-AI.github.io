import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import homeLogo from "../../Assets/home-main.svg";
import Home2 from "./Home2";
import Type from "./Type";
import {
  AiFillGithub,
  AiFillYoutube,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiFileText } from "react-icons/fi";

function Home() {
  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/karim-ehab-b221a22a3/",
      label: "LinkedIn",
      icon: <FaLinkedinIn size={16} />,
    },
    {
      href: "mailto:karim.ehab.ai@gmail.com",
      label: "Email",
      icon: <AiOutlineMail size={16} />,
    },
    {
      href: "https://github.com/Karim-Ehab-AI",
      label: "GitHub",
      icon: <AiFillGithub size={16} />,
    },
    {
      href: "https://www.youtube.com/@Karim-Ehab-AI",
      label: "YouTube",
      icon: <AiFillYoutube size={16} />,
    },
    {
      href: "https://wa.me/Karim.Ehab.AI",
      label: "WhatsApp",
      title: "WhatsApp: @Karim.Ehab.AI",
      icon: <FaWhatsapp size={16} />,
    },
  ];

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container>
          <Row className="align-items-center hero-enter">
            <Col lg={7} md={7}>
              <div className="home-eyebrow">AI Engineer · Cairo, Egypt</div>
              <h1 className="home-title">Karim Ehab</h1>
              <div className="home-type-row">
                <Type />
              </div>
              <p className="home-subhead">
                Building production RAG systems, hybrid retrieval pipelines, and
                evaluation-driven multi-agent workflows.
              </p>
              <div className="home-actions">
                <Link to="/project" className="btn-unslop-primary btn-hero">
                  <span>View projects</span>
                  <FiArrowRight size={16} />
                </Link>
                <Link to="/resume" className="btn-unslop-secondary btn-hero">
                  <FiFileText size={16} />
                  <span>Resume</span>
                </Link>
              </div>
            </Col>

            <Col lg={5} md={5} className="home-visual-wrap">
              <img
                src={homeLogo}
                alt="Illustration of a developer working at a dark desk"
                className="home-visual-img"
              />
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />

      <Container className="home-connect-section">
        <h2 className="home-connect-title">Connect</h2>
        <p className="home-connect-subtitle">
          Reach out for AI engineering roles, technical speaking, or collaboration
        </p>
        <ul className="social-link-list">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title={item.title || item.label}
                aria-label={item.title || item.label}
                className="social-link-btn"
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Home;
