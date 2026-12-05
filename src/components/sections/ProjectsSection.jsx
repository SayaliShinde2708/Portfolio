import { useMemo, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../common/SectionHeader';
import { BrowserMockup, PhoneMockup } from '../common/DeviceMockup';
import ProjectModal from './ProjectModal';
import { PROJECTS } from '../../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All Projects', icon: 'bi-grid' },
  { id: 'mobile', label: 'Mobile Apps', icon: 'bi-phone' },
  { id: 'web', label: 'Web Apps', icon: 'bi-laptop' },
];

/**
 * Shared description column used by both mobile video and web dual-image rows.
 */
function ProjectDescriptionBody({ project, actionLabel, onOpenModal }) {
  return (
    <div className="p-2 p-md-3">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <span className="section-eyebrow">{project.categoryLabel}</span>
        <span className="small fw-semibold text-accent-secondary">
          <i className="bi bi-building me-1" aria-hidden="true" />
          {project.company}
        </span>
      </div>

      <h3 className="h3 fw-bold mb-3">{project.title}</h3>
      <p className="text-body-secondary mb-4 lh-base">{project.summary}</p>

      <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
        {project.highlights.map((point) => (
          <li
            key={point}
            className="d-flex align-items-start gap-2 small lh-base"
          >
            <i
              className="bi bi-check2-circle text-accent-primary mt-1 flex-shrink-0"
              aria-hidden="true"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {project.techStack.map((tech) => (
          <span key={tech} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>

      <div className="d-flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() => onOpenModal(project)}
          className="btn-gradient d-inline-flex align-items-center gap-2"
        >
          <span>{actionLabel}</span>
          <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
        </Button>

        {project.liveUrl && (
          <Button
            as="a"
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline-glass d-inline-flex align-items-center gap-2"
          >
            <span>Live Demo</span>
            <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}

/**
 * Alternating showcase row for Mobile Video Projects:
 * - Index 0 (MAXUNO): Description Left | Full Video Right
 * - Index 1 (Dating App): Full Video Left | Description Right
 */
function MobileVideoShowcaseRow({ project, index, onOpenModal }) {
  const videoItem = (project.media || []).find((m) => m.type === 'video');
  const screenshotItems = (project.media || [])
    .map((m, mediaIdx) => ({ ...m, mediaIdx }))
    .filter((m) => m.type === 'image');
  const isMediaRight = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="glass-card glass-card-hover p-3 p-md-4 mb-4 overflow-hidden"
    >
      <Row className="g-4 align-items-center">
        <Col
          lg={7}
          className={isMediaRight ? 'order-2 order-lg-1' : 'order-2 order-lg-2'}
        >
          <motion.div
            initial={{ opacity: 0, x: isMediaRight ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
          >
            <ProjectDescriptionBody
              project={project}
              actionLabel={
                project.media?.length > 1
                  ? `View Full Demo & ${project.media.length - 1} Screens`
                  : 'Expand Full Video View'
              }
              onOpenModal={(proj) => onOpenModal(proj, 0)}
            />
          </motion.div>
        </Col>

        <Col
          lg={5}
          className={isMediaRight ? 'order-1 order-lg-2' : 'order-1 order-lg-1'}
        >
          <motion.div
            initial={{ opacity: 0, x: isMediaRight ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="video-stage-backdrop"
            style={{ willChange: 'transform, opacity' }}
          >
            {videoItem && (
              <PhoneMockup
                type="video"
                src={videoItem.src}
                alt={`${project.shortTitle} complete mobile video demo`}
                size="card"
                autoPlay
                controls
              />
            )}
          </motion.div>
        </Col>
      </Row>

      {screenshotItems.length > 0 && (
        <div className="mt-4 pt-4 border-top border-secondary-subtle">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <span className="section-eyebrow">
              App Onboarding &amp; Auth Flow (1 → {screenshotItems.length})
            </span>
            <span className="small text-body-secondary">
              Tap any screen to view full size
            </span>
          </div>

          <div className="screenshot-flow-band p-3 p-md-4">
            <Row className="g-3 g-md-4 justify-content-center">
              {screenshotItems.map((shot, shotIdx) => {
                const [stepNum, stepTitle] = shot.label.split(' • ');
                return (
                  <Col xs={6} md={3} key={shot.label}>
                    <motion.button
                      type="button"
                      onClick={() => onOpenModal(project, shot.mediaIdx)}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 22,
                        delay: shotIdx * 0.08,
                      }}
                      whileHover={{ y: -7, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="screenshot-clean-trigger w-100 d-flex flex-column align-items-center bg-transparent border-0 p-0"
                    >
                      <img
                        src={shot.src}
                        alt={`${project.shortTitle} — ${shot.label}`}
                        className="screenshot-clean-img mb-2"
                        loading="lazy"
                      />
                      <div className="d-inline-flex align-items-center gap-1 mt-1">
                        <span className="screenshot-step-badge">{stepNum}</span>
                        <span className="small fw-semibold text-body-emphasis">
                          {stepTitle || shot.label}
                        </span>
                      </div>
                    </motion.button>
                  </Col>
                );
              })}
            </Row>
          </div>
        </div>
      )}
    </motion.article>
  );
}

/**
 * Alternating showcase row for Web Projects displaying BOTH screenshots:
 * - Index 0 (Dating App Admin Panel): Description Left | Both Images Right
 * - Index 1 (Tomato Food Delivery): Both Images Left | Description Right
 */
function WebDualImageShowcaseRow({ project, index, onOpenModal }) {
  const imageItems = (project.media || []).filter((m) => m.type === 'image');
  const isMediaRight = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="glass-card glass-card-hover p-3 p-md-4 mb-4 overflow-hidden"
    >
      <Row className="g-4 align-items-center">
        <Col
          lg={6}
          className={isMediaRight ? 'order-2 order-lg-1' : 'order-2 order-lg-2'}
        >
          <motion.div
            initial={{ opacity: 0, x: isMediaRight ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
          >
            <ProjectDescriptionBody
              project={project}
              actionLabel={`Inspect ${imageItems.length} Screenshots`}
              onOpenModal={onOpenModal}
            />
          </motion.div>
        </Col>

        <Col
          lg={6}
          className={isMediaRight ? 'order-1 order-lg-2' : 'order-1 order-lg-1'}
        >
          <motion.div
            initial={{ opacity: 0, x: isMediaRight ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="web-dual-stage"
            style={{ background: project.accentGradient, willChange: 'transform, opacity' }}
          >
            <div className="d-flex flex-column gap-3 w-100">
              {imageItems.map((item) => (
                <div
                  key={item.label}
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenModal(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenModal(project);
                    }
                  }}
                  aria-label={`Open ${project.shortTitle} — ${item.label}`}
                  className="web-dual-frame-item"
                >
                  <BrowserMockup
                    src={item.src}
                    alt={`${project.shortTitle} — ${item.label}`}
                    urlLabel={`${project.urlLabel} • ${item.label}`}
                    size="card"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </Col>
      </Row>
    </motion.article>
  );
}

/**
 * Projects section with alternating mobile video rows and alternating dual-image web rows.
 */
export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalState, setModalState] = useState({
    project: null,
    initialIndex: 0,
  });

  const handleOpenModal = (project, initialIndex = 0) => {
    setModalState({ project, initialIndex });
  };

  const handleCloseModal = () => {
    setModalState({ project: null, initialIndex: 0 });
  };

  const { mobileProjects, webProjects } = useMemo(() => {
    const mobile =
      activeFilter === 'web'
        ? []
        : PROJECTS.filter((project) => project.category === 'mobile');
    const web =
      activeFilter === 'mobile'
        ? []
        : PROJECTS.filter((project) => project.category === 'web');

    return { mobileProjects: mobile, webProjects: web };
  }, [activeFilter]);

  return (
    <section id="projects" className="section-pad">
      <Container>
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects &"
          highlight="Live Demos"
          subtitle="Real-world React Native mobile apps with complete uncropped video demos and responsive React.js web platforms."
        />

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`project-filter-btn d-inline-flex align-items-center gap-2 ${
                activeFilter === filter.id ? 'active' : ''
              }`}
            >
              <i className={`bi ${filter.icon}`} aria-hidden="true" />
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          {mobileProjects.map((project, index) => (
            <MobileVideoShowcaseRow
              key={project.id}
              project={project}
              index={index}
              onOpenModal={handleOpenModal}
            />
          ))}

          {webProjects.map((project, index) => (
            <WebDualImageShowcaseRow
              key={project.id}
              project={project}
              index={index}
              onOpenModal={(proj) => handleOpenModal(proj, 0)}
            />
          ))}
        </AnimatePresence>

        <ProjectModal
          key={`${modalState.project?.id || 'empty'}-${modalState.initialIndex}`}
          project={modalState.project}
          initialMediaIndex={modalState.initialIndex}
          show={Boolean(modalState.project)}
          onHide={handleCloseModal}
        />
      </Container>
    </section>
  );
}
