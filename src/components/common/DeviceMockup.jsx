/**
 * Reusable smartphone bezel frame that renders portrait mobile videos and
 * screenshots completely uncropped (object-fit: contain).
 */
export function PhoneMockup({
  type = 'image',
  src,
  alt,
  size = 'card',
  autoPlay = false,
  controls = true,
}) {
  const sizeClass = size === 'modal' ? 'phone-modal-size' : '';

  return (
    <div className={`phone-device-frame ${sizeClass}`}>
      <div className="phone-device-notch" aria-hidden="true" />
      <div className="phone-device-screen">
        {type === 'video' ? (
          <video
            key={src}
            src={src}
            controls={controls}
            autoPlay={autoPlay}
            muted={size === 'card'}
            loop={size === 'card'}
            playsInline
            preload="metadata"
            aria-label={alt}
          />
        ) : (
          <img src={src} alt={alt} loading="lazy" />
        )}
      </div>
    </div>
  );
}

/**
 * Reusable browser window frame for React.js web application screenshots.
 */
export function BrowserMockup({
  src,
  alt,
  urlLabel = 'app.sayalishinde.dev',
  size = 'card',
}) {
  const sizeClass = size === 'modal' ? 'browser-modal-size' : '';

  return (
    <div className={`browser-device-frame ${sizeClass}`}>
      <div className="browser-device-topbar">
        <span className="browser-dot red" aria-hidden="true" />
        <span className="browser-dot yellow" aria-hidden="true" />
        <span className="browser-dot green" aria-hidden="true" />
        <span className="browser-url-pill">{urlLabel}</span>
      </div>
      <div className="browser-device-screen">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}
