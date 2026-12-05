import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import Reveal from '../common/Reveal';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const CATEGORY_ACCENTS = ['icon-primary', 'icon-violet', 'icon-teal'];

/**
 * Categorized technical skills section rendered as responsive interactive
 * icon-badge tiles across mobile, tablet, and desktop viewports.
 */
export default function SkillsSection() {
  return (
    <section id="skills" className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &"
          highlight="Core Technologies"
          subtitle="A practical toolkit refined across production mobile applications, real-time messaging systems, payment gateways, and responsive React dashboards."
        />

        <Row className="g-3 g-md-4">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const accentClass =
              CATEGORY_ACCENTS[catIndex % CATEGORY_ACCENTS.length];
            const columnVariant =
              catIndex === 0
                ? 'fadeRight'
                : catIndex === 2
                  ? 'fadeLeft'
                  : 'fadeUp';

            return (
              <Col xs={12} md={6} lg={4} key={category.id}>
                <Reveal
                  variant={columnVariant}
                  delay={catIndex * 0.08}
                  className="h-100"
                >
                  <div className="glass-card glass-card-hover p-3 p-sm-4 h-100 d-flex flex-column">
                    <div className="d-flex align-items-center gap-3 mb-3 mb-sm-4 pb-3 border-bottom border-secondary-subtle">
                      <div className={`icon-badge flex-shrink-0 ${accentClass}`}>
                        <i className={`bi ${category.icon}`} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="h5 fw-bold mb-0">{category.title}</h3>
                        <div className="small text-body-secondary">
                          {category.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2 flex-grow-1">
                      {category.skills.map((skill, idx) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{
                            duration: 0.55,
                            delay: 0.03 + idx * 0.04,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileHover={{ x: 5 }}
                          whileTap={{ scale: 0.985 }}
                          className="skill-chip-card d-flex flex-wrap align-items-center justify-content-between gap-2"
                        >
                          <div className="d-flex align-items-center gap-2 skill-chip-label">
                            <span className={`skill-mini-icon ${accentClass}`}>
                              <i className={`bi ${skill.icon}`} aria-hidden="true" />
                            </span>
                            <span className="fw-semibold small lh-sm">
                              {skill.name}
                            </span>
                          </div>
                          <span className="skill-tag-pill">{skill.tag}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}
