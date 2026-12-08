import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

/** Text link that opens in a new tab (with an icon and screen-reader text) when external, or routes internally. */
export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith('/')) return <Link className="link" to={href}>{children}</Link>;
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}<ExternalLink className="ext" size={13} aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** "All repositories" link for section headers. */
export const GithubTool = () => <ExtLink href={profile.links.github}>All repositories</ExtLink>;
