import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { BrowserMockup, PhoneMockup } from '../common/DeviceMockup';

/**
 * Interactive modal presenting full project architecture details,
 * completely uncropped video demos, and switchable screenshot gallery.
 */
export default function ProjectModal({
  project,
  initialMediaIndex = 0,
  show,
  onHide,
}) {
  const [activeMediaIndex, setActiveMediaIndex] = useState(initialMediaIndex);

  if (!project) return null;

  const mediaList = project.media || [];
  const activeMedia = mediaList[activeMediaIndex];

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      className="modal-glass"
      aria-labelledby="project-modal-title"
    >
      <Modal.Header closeButton className="border-secondary-subtle px-4 py-3">
        <div>
          <span className="section-eyebrow d-inline-block mb-2">
            {project.categoryLabel} • {project.company}
          </span>
          <Modal.Title id="project-modal-title" className="h4 fw-bold mb-0">
            {project.title}
          </Modal.Title>
        </div>
      </Modal.Header>

      <Modal.Body className="p-4">
        {mediaList.length > 0 && activeMedia && (
          <div className="mb-4">
            <div className="modal-media-stage mb-3">
              {activeMedia.aspect === 'portrait' ? (
                <PhoneMockup
                  type={activeMedia.type}
                  src={activeMedia.src}
                  alt={`${project.shortTitle} — ${activeMedia.label}`}
                  size="modal"
                  autoPlay={activeMedia.type === 'video'}
                  controls
                />
              ) : (
                <BrowserMockup
                  src={activeMedia.src}
                  alt={`${project.shortTitle} — ${activeMedia.label}`}
                  urlLabel={project.urlLabel}
                  size="modal"
                />
              )}
            </div>

            {mediaList.length > 1 && (
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                {mediaList.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`media-thumb-btn d-inline-flex align-items-center gap-2 ${
                      idx === activeMediaIndex ? 'active' : ''
                    }`}
                  >
                    <i
                      className={`bi ${
                        item.type === 'video' ? 'bi-play-circle-fill' : 'bi-image'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="text-body-secondary mb-4">{project.summary}</p>

        <h4 className="h6 fw-bold text-uppercase font-mono text-accent-primary mb-3">
          Key Engineering Contributions
        </h4>
        <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
          {project.highlights.map((point) => (
            <li key={point} className="d-flex align-items-start gap-2 small lh-base">
              <i
                className="bi bi-check2-circle text-accent-primary mt-1 flex-shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <h4 className="h6 fw-bold text-uppercase font-mono text-accent-primary mb-2">
          Technologies Used
        </h4>
        <div className="d-flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </Modal.Body>

      <Modal.Footer className="border-secondary-subtle px-4 py-3 d-flex justify-content-between">
        <div>
          {project.liveUrl && (
            <Button
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gradient d-inline-flex align-items-center gap-2"
            >
              <span>Open Live Site</span>
              <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
            </Button>
          )}
        </div>
        <Button variant="outline-secondary" onClick={onHide} className="rounded-pill px-4">
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
