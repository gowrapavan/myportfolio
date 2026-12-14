import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { rememberVisit } from '../lib/hosts';

interface Props {
  title: string;
  link: string;
  /** The copy on the other host, offered later if `link` did not load. */
  mirror?: string;
  variant?: 'link' | 'button';
  children: ReactNode;
}

/** "Live site" link. The visit is remembered for this tab, so VisitFeedback can ask "did it open?" on return. */
export default function LiveSiteLink({ title, link, mirror, variant = 'link', children }: Props) {
  return (
    <a
      className={variant === 'button' ? 'btn btn-primary' : 'link'}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => rememberVisit({ title, url: link, alt: mirror })}
    >
      {children}
      {variant === 'link' && <ExternalLink className="ext" size={13} aria-hidden />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
