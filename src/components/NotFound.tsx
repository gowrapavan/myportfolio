import { Link, useLocation } from 'react-router-dom';
import SEO from './SEO';

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <div className="wrap" style={{ paddingTop: 'var(--s-8)' }}>
      <SEO title="Page not found" noindex />
      <h1 style={{ fontSize: 'var(--fs-6)' }}>No page at {pathname}</h1>
      <p style={{ marginTop: 'var(--s-3)', maxWidth: '56ch', color: 'var(--muted)' }}>
        The address may be mistyped or the page may have moved. Press <kbd className="kbd">Ctrl K</kbd> to search every project and post, or go back to the <Link className="link" to="/">overview</Link>.
      </p>
    </div>
  );
}
