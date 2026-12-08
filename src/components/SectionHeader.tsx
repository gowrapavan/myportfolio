import type { ReactNode } from 'react';
import './SectionHeader.css';

interface Props {
  /** Kept so existing callers compile; the heading no longer shows a pill or icon. */
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  /** Appended to the title in the same colour (no highlighted word). */
  accent?: string;
  sub?: string;
  as?: 'h1' | 'h2';
  /** Optional controls shown on the right (filters, "view all" link). */
  actions?: ReactNode;
}

/** The one heading used by every section and page: solid title, muted one-line subtitle, hairline divider. */
export default function SectionHeader({ title, accent, sub, as: Heading = 'h2', actions }: Props) {
  return (
    <header className="sec-head">
      <div className="sec-text">
        <Heading className="sec-title">{accent ? `${title} ${accent}` : title}</Heading>
        {sub && <p className="sec-sub">{sub}</p>}
      </div>
      {actions && <div className="sec-actions">{actions}</div>}
    </header>
  );
}
