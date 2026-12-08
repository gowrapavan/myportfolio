import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import './embedded.css';

/**
 * Embedded app (/logs, /goal4u, /ziloplay) filling the work area. A slim header carries the title and an
 * "open in new tab" link, because some browsers and sites refuse to render inside frames.
 */
export default function EmbeddedApp({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  // Free-tier hosts can take a while to wake; after 8 seconds say so and offer the direct link.
  useEffect(() => {
    if (loaded) return;
    const t = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(t);
  }, [loaded]);
  return (
    <div className="embed">
      <div className="embed-bar">
        <h1 className="embed-title">{title}</h1>
        <a className="link" href={src} target="_blank" rel="noopener noreferrer">
          Open in new tab<ExternalLink className="ext" size={13} aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <div className="embed-body">
        {!loaded && (
          <p className="embed-status" role="status">
            {slow ? 'Still loading. The site may be waking up.' : `Loading ${title}…`}
            {slow && <a className="link" href={src} target="_blank" rel="noopener noreferrer">Open it directly</a>}
          </p>
        )}
        <iframe src={src} title={title} onLoad={() => setLoaded(true)} referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </div>
  );
}
