import { useState } from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

/**
 * Sticky responsive Bootstrap navbar with light glassmorphism scroll state
 * and active section indicator.
 */
export default function SiteNavbar({ activeSection, scrolled }) {
  const [expanded, setExpanded] = useState(false);

  const handleLinkClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={(next) => setExpanded(next)}
      className={`site-navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      aria-label="Primary Navigation"
    >
      <Container>
        <Navbar.Brand
          href="#home"
          className="d-flex align-items-center gap-2 text-decoration-none"
          onClick={handleLinkClick}
        >
          <span className="brand-mark">{PERSONAL_INFO.initials}</span>
          <span className="fw-bold fs-5 font-display text-body-emphasis">
            Sayali <span className="text-gradient">Shinde</span>
          </span>
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-lg-3">
          <Button
            href="#contact"
            className="btn-gradient d-none d-sm-inline-flex align-items-center gap-2 btn-sm px-3 py-2"
            onClick={handleLinkClick}
          >
            <span>Hire Me</span>
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </Button>

          <Navbar.Toggle
            aria-controls="main-navbar-nav"
            className="border-0 shadow-none"
          />
        </div>

        <Navbar.Collapse id="main-navbar-nav" className="order-lg-2 mt-3 mt-lg-0">
          <Nav className="mx-auto gap-1 gap-lg-2 align-items-lg-center mobile-nav-panel">
            {NAV_LINKS.map((link) => (
              <Nav.Link
                key={link.id}
                href={`#${link.id}`}
                onClick={handleLinkClick}
                className={`nav-link-custom ${
                  activeSection === link.id ? 'active' : ''
                }`}
              >
                {link.label}
              </Nav.Link>
            ))}
            <div className="d-sm-none pt-2 mt-1 border-top border-secondary-subtle">
              <Button
                href="#contact"
                className="btn-gradient w-100 d-inline-flex align-items-center justify-content-center gap-2 btn-sm py-2"
                onClick={handleLinkClick}
              >
                <span>Hire Me</span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </Button>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
