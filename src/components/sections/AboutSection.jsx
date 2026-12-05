import { Container, Row, Col } from 'react-bootstrap';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import { CORE_PILLARS, PERSONAL_INFO } from '../../data/portfolioData';

/**
 * About section showcasing engineering background and 4 core capabilities.
 */
export default function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="About Me"
          title="Crafting Resilient"
          highlight="Web & Mobile Experiences"
          subtitle={PERSONAL_INFO.bio}
        />

        <Row className="gy-4 align-items-stretch">
          <Col lg={5}>
            <Reveal variant="fadeRight" className="h-100">
              <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="section-eyebrow d-inline-block mb-3">
                    Engineering Focus
                  </span>
                  <h3 className="h4 fw-bold mb-3">
                    From Real-Time Mobile Apps to Full Admin Dashboards
                  </h3>
                  <p className="text-body-secondary mb-4">
                    {PERSONAL_INFO.experienceNote}
                  </p>
                </div>

                <div className="border-top border-secondary-subtle pt-4">
                  <Row className="g-3 small">
                    <Col sm={6}>
                      <div className="text-body-secondary">Location</div>
                      <div className="fw-semibold">Kolhapur, Maharashtra</div>
                    </Col>
                    <Col sm={6}>
                      <div className="text-body-secondary">Degree</div>
                      <div className="fw-semibold">B.Tech CSE (75.05%)</div>
                    </Col>
                    <Col sm={6}>
                      <div className="text-body-secondary">Primary Stack</div>
                      <div className="fw-semibold">React.js &amp; React Native</div>
                    </Col>
                    <Col sm={6}>
                      <div className="text-body-secondary">Integrations</div>
                      <div className="fw-semibold">Razorpay, Stripe, FCM</div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Reveal>
          </Col>

          <Col lg={7}>
            <Reveal variant="fadeLeft" delay={0.08} className="h-100">
              <Row className="g-4 h-100">
                {CORE_PILLARS.map((pillar, idx) => (
                  <Col md={6} key={pillar.title}>
                    <Reveal variant="fadeUp" delay={idx * 0.08} className="h-100">
                      <div className="glass-card glass-card-hover p-4 h-100">
                        <div className={`icon-badge icon-${pillar.accent} mb-3`}>
                          <i className={`bi ${pillar.icon}`} aria-hidden="true" />
                        </div>
                        <h3 className="h5 fw-bold mb-2">{pillar.title}</h3>
                        <p className="text-body-secondary small mb-0 lh-base">
                          {pillar.description}
                        </p>
                      </div>
                    </Reveal>
                  </Col>
                ))}
              </Row>
            </Reveal>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
