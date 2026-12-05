import { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_METRICS, PERSONAL_INFO } from '../../data/portfolioData';

/**
 * Asymmetric 2-column hero section with animated role switcher,
 * portrait showcase card, floating tech badges, and key metrics.
 */
export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rolesCycle.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={7} className="order-2 order-lg-1">
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="availability-pill mb-4">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>

              <h1 className="hero-headline mb-3">
                Hi, I&apos;m{' '}
                <span className="text-gradient">{PERSONAL_INFO.name}</span>
              </h1>

              <div className="hero-role-rotator mb-3 d-flex align-items-center gap-2 overflow-hidden">
                <i className="bi bi-terminal-fill fs-5" aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.rolesCycle[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    {PERSONAL_INFO.rolesCycle[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="lead text-body-secondary mb-4 pe-lg-4">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">
                <Button
                  href="#projects"
                  className="btn-gradient d-inline-flex align-items-center gap-2"
                >
                  <span>Explore Projects</span>
                  <i className="bi bi-grid-fill" aria-hidden="true" />
                </Button>
                <Button
                  href="#contact"
                  className="btn-outline-glass d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-chat-dots-fill" aria-hidden="true" />
                  <span>Let&apos;s Connect</span>
                </Button>
                <Button
                  href={PERSONAL_INFO.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-glass d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-file-earmark-pdf-fill text-accent-primary" aria-hidden="true" />
                  <span>View Resume</span>
                </Button>
                <Button
                  href={PERSONAL_INFO.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-glass d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-linkedin" aria-hidden="true" />
                  <span>LinkedIn</span>
                </Button>
              </div>

              <Row className="g-3 pt-2">
                {HERO_METRICS.map((metric, idx) => (
                  <Col sm={4} key={metric.label}>
                    <motion.div
                      className="glass-card p-3 h-100"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.25 + idx * 0.1 }}
                    >
                      <div className="d-flex align-items-center gap-2 mb-1 text-accent-primary">
                        <i className={`bi ${metric.icon}`} aria-hidden="true" />
                        <span className="fw-bold font-display fs-5 text-body-emphasis">
                          {metric.value}
                        </span>
                      </div>
                      <div className="small text-body-secondary">{metric.label}</div>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </Col>

          <Col lg={5} className="order-1 order-lg-2">
            <motion.div
              className="portrait-stage"
              initial={{ opacity: 0, x: 36, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
            >
              <motion.div
                className="portrait-backdrop-glow"
                animate={{ scale: [1, 1.06, 1], opacity: [0.75, 0.95, 0.75] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />

              <motion.div
                className="floating-tech-chip chip-top-left"
                animate={{ y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.08 }}
              >
                <i className="bi bi-phone-fill text-accent-primary" aria-hidden="true" />
                <span>React Native</span>
              </motion.div>

              <motion.div
                className="floating-tech-chip chip-bottom-right"
                animate={{ y: [0, 10, 0], rotate: [1.5, -1.5, 1.5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                whileHover={{ scale: 1.08 }}
              >
                <i className="bi bi-lightning-charge-fill text-accent-secondary" aria-hidden="true" />
                <span>React.js &amp; Socket.IO</span>
              </motion.div>

              <motion.div
                className="portrait-frame"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <div className="portrait-image-wrap">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={`${PERSONAL_INFO.name} — React Developer`}
                    className="portrait-image"
                  />
                </div>
                <div className="d-flex align-items-center justify-content-between pt-3 px-2 pb-1">
                  <div>
                    <div className="fw-bold font-display">{PERSONAL_INFO.name}</div>
                    <div className="small text-body-secondary">
                      <i className="bi bi-geo-alt-fill text-accent-primary me-1" aria-hidden="true" />
                      Kolhapur, India
                    </div>
                  </div>
                  <span className="section-eyebrow">
                    Web &amp; Mobile
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
