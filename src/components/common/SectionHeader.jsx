import Reveal from './Reveal';

/**
 * Consistent Bootstrap-friendly section header with eyebrow pill, title, and subtitle.
 */
export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
}) {
  const alignmentClass =
    align === 'center' ? 'text-center mx-auto' : 'text-start';

  return (
    <Reveal
      variant="fadeUp"
      className={`section-header mb-5 ${alignmentClass}`}
    >
      {eyebrow && (
        <span className="section-eyebrow d-inline-flex align-items-center gap-2 mb-3">
          <span className="eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title fw-bold mb-3">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="section-subtitle text-body-secondary mb-0">{subtitle}</p>
      )}
    </Reveal>
  );
}
