import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { hostLabel } from '../lib/hosts';
import './embedded.css';

/**
 * Embedded app (/logs, /goal4u, /ziloplay) filling the work area. A slim header carries the title and an
 * "open in new tab" link, because some browsers and sites refuse to render inside frames.
 */
export default function EmbeddedApp({ link: src, title, mirror }: { link: string; title: string; mirror?: string }) {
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
        <span className="embed-links">
          <a className="link" href={src} target="_blank" rel="noopener noreferrer">
            Open<span className="hide-sm"> in new tab</span><ExternalLink className="ext" size={13} aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
          </a>
          {mirror && (
            <a className="link" href={mirror} target="_blank" rel="noopener noreferrer">
              Backup<span className="hide-sm"> on {hostLabel(mirror)}</span><ExternalLink className="ext" size={13} aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </span>
      </div>
      <div className="embed-body">
        {!loaded && (
          <p className="embed-status" role="status">
            {slow ? 'Still loading. The site may be waking up.' : `Loading ${title}…`}
            {slow && <a className="link" href={src} target="_blank" rel="noopener noreferrer">Open it directly</a>}
            {slow && mirror && <a className="link" href={mirror} target="_blank" rel="noopener noreferrer">or the {hostLabel(mirror)} copy</a>}
          </p>
        )}
        <iframe src={src} title={title} onLoad={() => setLoaded(true)} referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </div>
  );
}
