import { Container, Row, Col } from 'react-bootstrap';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

/**
 * Responsive Bootstrap footer with quick links, direct contact, and scroll-to-top button.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-top border-secondary-subtle py-5 mt-4">
      <Container>
        <Row className="gy-4 align-items-center justify-content-between">
          <Col lg={5}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="brand-mark">{PERSONAL_INFO.initials}</span>
              <span className="fw-bold fs-5 font-display">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-body-secondary small mb-0">
              {PERSONAL_INFO.role} • Building responsive React.js web apps and
              cross-platform React Native mobile products from{' '}
              {PERSONAL_INFO.locationShort}.
            </p>
          </Col>

          <Col lg={4}>
            <ul className="list-unstyled d-flex flex-wrap gap-3 mb-0 justify-content-lg-center">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-decoration-none text-body-secondary small fw-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          <Col lg={3} className="d-flex align-items-center gap-2 justify-content-lg-end">
            <a
              href={PERSONAL_INFO.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="icon-link-btn text-decoration-none"
              aria-label="View Resume PDF"
              title="View Resume PDF"
            >
              <i className="bi bi-file-earmark-pdf-fill" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="icon-link-btn text-decoration-none"
              aria-label="LinkedIn Profile"
            >
              <i className="bi bi-linkedin" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.emailHref}
              className="icon-link-btn text-decoration-none"
              aria-label="Send Email"
            >
              <i className="bi bi-envelope-fill" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="icon-link-btn text-decoration-none"
              aria-label="Call Phone"
            >
              <i className="bi bi-telephone-fill" aria-hidden="true" />
            </a>
            <a
              href="#home"
              className="btn btn-outline-glass btn-sm px-3 py-2 ms-1 text-decoration-none"
              aria-label="Back to top"
            >
              <i className="bi bi-arrow-up" aria-hidden="true" /> Top
            </a>
          </Col>
        </Row>

        <hr className="border-secondary-subtle my-4 opacity-50" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-body-secondary">
          <span>
            © {currentYear} {PERSONAL_INFO.name}. Built with React.js &amp; Bootstrap.
          </span>
          <span>Kolhapur, Maharashtra, India</span>
        </div>
      </Container>
    </footer>
  );
}
