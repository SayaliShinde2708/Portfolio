import { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Button,
  Toast,
  ToastContainer,
} from 'react-bootstrap';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import { PERSONAL_INFO } from '../../data/portfolioData';

/**
 * Backend-free direct contact section where clicking Email, Phone, or LinkedIn
 * immediately launches the visitor's native client or profile.
 */
export default function ContactSection() {
  const [toastInfo, setToastInfo] = useState({ show: false, text: '' });

  const showToast = (text) => {
    setToastInfo({ show: true, text });
  };

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard!`);
    } catch {
      showToast(`Contact ${label}: ${value}`);
    }
  };

  return (
    <section id="contact" className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Together"
          subtitle="Looking for a React.js or React Native developer? Click my email below to send a message directly, or connect via phone or LinkedIn."
        />

        <Row className="g-4 justify-content-center">
          {/* Primary Clickable Email Card */}
          <Col lg={4} md={6}>
            <Reveal variant="fadeRight" delay={0.05} className="h-100">
              <div className="glass-card glass-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="icon-badge icon-primary">
                      <i className="bi bi-envelope-fill" aria-hidden="true" />
                    </div>
                    <Button
                      type="button"
                      variant="link"
                      className="text-accent-primary p-1 text-decoration-none small"
                      onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      <i className="bi bi-clipboard me-1" aria-hidden="true" />
                      Copy
                    </Button>
                  </div>

                  <h3 className="h5 fw-bold mb-1">Email Me</h3>
                  <p className="small text-body-secondary mb-3">
                    Click below to open your email app and reach me directly.
                  </p>

                  <a
                    href={`${PERSONAL_INFO.emailHref}?subject=Portfolio%20Inquiry`}
                    className="fw-semibold text-accent-primary text-decoration-none d-inline-block text-break mb-4"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <Button
                  as="a"
                  href={`${PERSONAL_INFO.emailHref}?subject=Portfolio%20Inquiry`}
                  className="btn-gradient w-100 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <i className="bi bi-send-fill" aria-hidden="true" />
                  <span>Contact via Email</span>
                </Button>
              </div>
            </Reveal>
          </Col>

          {/* Phone Card */}
          <Col lg={4} md={6}>
            <Reveal variant="fadeUp" delay={0.12} className="h-100">
              <div className="glass-card glass-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="icon-badge icon-teal">
                      <i className="bi bi-telephone-fill" aria-hidden="true" />
                    </div>
                    <Button
                      type="button"
                      variant="link"
                      className="text-accent-primary p-1 text-decoration-none small"
                      onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
                      aria-label="Copy phone number"
                      title="Copy phone number"
                    >
                      <i className="bi bi-clipboard me-1" aria-hidden="true" />
                      Copy
                    </Button>
                  </div>

                  <h3 className="h5 fw-bold mb-1">Phone</h3>
                  <p className="small text-body-secondary mb-3">
                    Available for calls regarding React.js &amp; React Native roles.
                  </p>

                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="fw-semibold text-body-emphasis text-decoration-none d-inline-block mb-4"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <Button
                  as="a"
                  href={PERSONAL_INFO.phoneHref}
                  className="btn-outline-glass w-100 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <i className="bi bi-telephone-outbound-fill" aria-hidden="true" />
                  <span>Call Now</span>
                </Button>
              </div>
            </Reveal>
          </Col>

          {/* LinkedIn Card */}
          <Col lg={4} md={12}>
            <Reveal variant="fadeLeft" delay={0.18} className="h-100">
              <div className="glass-card glass-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="icon-badge icon-violet">
                      <i className="bi bi-linkedin" aria-hidden="true" />
                    </div>
                    <span className="section-eyebrow">Profile</span>
                  </div>

                  <h3 className="h5 fw-bold mb-1">LinkedIn</h3>
                  <p className="small text-body-secondary mb-3">
                    Connect with me professionally and view updates on my work.
                  </p>

                  <a
                    href={PERSONAL_INFO.linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    className="fw-semibold text-body-emphasis text-decoration-none d-inline-block text-break mb-4"
                  >
                    {PERSONAL_INFO.linkedin}
                  </a>
                </div>

                <Button
                  as="a"
                  href={PERSONAL_INFO.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-glass w-100 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>Visit LinkedIn</span>
                  <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </Col>
        </Row>

        <Reveal variant="fadeUp" delay={0.22} className="mt-4">
          <div className="glass-card p-3 p-md-4 text-center">
            <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-2 gap-md-4 small text-body-secondary">
              <span>
                <i
                  className="bi bi-geo-alt-fill text-accent-primary me-1"
                  aria-hidden="true"
                />
                {PERSONAL_INFO.locationFull}
              </span>
              <span className="d-none d-md-inline">•</span>
              <span className="fw-semibold text-success">
                <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
                {PERSONAL_INFO.availability}
              </span>
            </div>
          </div>
        </Reveal>
      </Container>

      <ToastContainer position="bottom-end" className="p-3 position-fixed">
        <Toast
          onClose={() => setToastInfo((prev) => ({ ...prev, show: false }))}
          show={toastInfo.show}
          delay={3200}
          autohide
          bg="light"
          className="border border-danger-subtle shadow"
        >
          <Toast.Body className="text-dark d-flex align-items-center gap-2 fw-medium">
            <i className="bi bi-check-circle-fill text-accent-primary" aria-hidden="true" />
            <span>{toastInfo.text}</span>
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </section>
  );
}
