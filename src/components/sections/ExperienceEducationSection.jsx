import { Container, Row, Col, Button } from 'react-bootstrap';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import {
  AWARDS_CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_HIGHLIGHTS,
  PERSONAL_INFO,
} from '../../data/portfolioData';

/**
 * Education timeline, industry experience highlight, and awards/certifications.
 */
export default function ExperienceEducationSection() {
  return (
    <section id="journey" className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="Background & Credentials"
          title="Education, Experience &"
          highlight="Achievements"
          subtitle="Strong computer science fundamentals combined with hands-on product delivery and technical presentation honors."
        />

        <Row className="g-4">
          <Col lg={7}>
            <Reveal variant="fadeRight" className="mb-4">
              <div className="glass-card p-4">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                  <span className="section-eyebrow">Industry Experience</span>
                  <span className="badge rounded-pill text-bg-success bg-opacity-25 text-success px-3 py-2">
                    Production Delivery
                  </span>
                </div>
                {EXPERIENCE_HIGHLIGHTS.map((exp) => (
                  <div key={exp.organization}>
                    <h3 className="h5 fw-bold mb-1">{exp.role}</h3>
                    <div className="text-accent-primary fw-semibold small mb-2">
                      {exp.organization} • {exp.project}
                    </div>
                    <p className="small text-body-secondary mb-0 lh-base">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="fadeRight" delay={0.1}>
              <div className="glass-card p-4">
                <h3 className="h5 fw-bold mb-4 d-flex align-items-center gap-2">
                  <i className="bi bi-mortarboard-fill text-accent-primary" aria-hidden="true" />
                  <span>Academic Timeline</span>
                </h3>

                <div className="timeline-stack d-flex flex-column gap-4">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="timeline-node">
                      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                        <span className="section-eyebrow">
                          {edu.badge}
                        </span>
                        <span className="font-mono fw-semibold small text-accent-primary">
                          Score: {edu.score}
                        </span>
                      </div>
                      <h4 className="h6 fw-bold mb-1">{edu.degree}</h4>
                      <div className="small text-body-secondary">
                        <i className="bi bi-building me-1" aria-hidden="true" />
                        {edu.institution}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </Col>

          <Col lg={5}>
            <Reveal variant="fadeLeft" className="h-100">
              <div className="glass-card p-4 h-100 d-flex flex-column">
                <h3 className="h5 fw-bold mb-4 d-flex align-items-center gap-2">
                  <i className="bi bi-trophy-fill text-warning" aria-hidden="true" />
                  <span>Awards &amp; Certifications</span>
                </h3>

                <div className="d-flex flex-column gap-3 flex-grow-1">
                  {AWARDS_CERTIFICATIONS.map((item) => (
                    <div
                      key={item.title}
                      className="p-3 rounded-4 border border-secondary-subtle bg-body-tertiary bg-opacity-25"
                    >
                      <div className="d-flex align-items-start gap-3">
                        <div className="icon-badge icon-amber flex-shrink-0">
                          <i className={`bi ${item.icon}`} aria-hidden="true" />
                        </div>
                        <div>
                          <span className="badge rounded-pill text-bg-warning bg-opacity-25 text-warning mb-1">
                            {item.highlight}
                          </span>
                          <h4 className="h6 fw-bold mb-1">{item.title}</h4>
                          <div className="small text-body-secondary">
                            {item.issuer}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </Col>
        </Row>

        <Reveal variant="fadeUp" delay={0.12} className="mt-4">
          <div className="glass-card p-4 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="icon-badge icon-primary flex-shrink-0">
                <i className="bi bi-file-earmark-person-fill" aria-hidden="true" />
              </div>
              <div>
                <h3 className="h5 fw-bold mb-1">Curriculum Vitae / Resume</h3>
                <p className="small text-body-secondary mb-0">
                  View or download my complete resume PDF with project experience, skills, and academic credentials.
                </p>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 flex-shrink-0">
              <Button
                as="a"
                href={PERSONAL_INFO.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-glass d-inline-flex align-items-center gap-2"
              >
                <i className="bi bi-eye-fill" aria-hidden="true" />
                <span>View PDF</span>
              </Button>
              <Button
                as="a"
                href={PERSONAL_INFO.resumePdf}
                download={PERSONAL_INFO.resumeFileName}
                className="btn-gradient d-inline-flex align-items-center gap-2"
              >
                <i className="bi bi-download" aria-hidden="true" />
                <span>Download Resume</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
