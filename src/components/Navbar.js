import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import logo from "../Assets/logo.svg";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiUser, FiFolder, FiAward, FiFileText } from "react-icons/fi";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function scrollHandler() {
      updateNavbar(window.scrollY >= 20);
    }
    window.addEventListener("scroll", scrollHandler, { passive: true });
    scrollHandler();
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  const navItems = [
    { path: "/", label: "Home", icon: <FiHome size={16} /> },
    { path: "/about", label: "About", icon: <FiUser size={16} /> },
    { path: "/project", label: "Projects", icon: <FiFolder size={16} /> },
    { path: "/certificates", label: "Certificates", icon: <FiAward size={16} /> },
    { path: "/resume", label: "Resume", icon: <FiFileText size={16} /> },
  ];

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={`site-navbar ${navColour ? "sticky" : ""}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center" aria-label="Karim Ehab Home">
          <img src={logo} className="logo" alt="KE" />
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
          <Nav className="ms-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Nav.Item key={item.path}>
                  <Nav.Link
                    as={Link}
                    to={item.path}
                    className={isActive ? "active" : ""}
                    onClick={() => updateExpanded(false)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
