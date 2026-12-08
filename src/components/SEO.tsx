import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { profile, SITE_URL } from '../data/profile';

interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  /** Path override, e.g. "/posts/my-post". Defaults to the current route (no query/hash). */
  path?: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
}

const SITE_NAME = `${profile.name} — Portfolio`;
const DEFAULT_DESCRIPTION = `${profile.name}: ${profile.headline}. Selected projects, an AI-powered developer log and technical writing.`;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const SEO = ({ title, description, image, path, type = 'website', jsonLd, noindex }: SEOProps) => {
  const { pathname } = useLocation();
  const canonicalPath = (path ?? pathname).replace(/\/+$/, '') || '/';
  const url = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const fullTitle = canonicalPath === '/' ? `${profile.name} | ${profile.roleShort}` : `${title} | ${profile.name}`;
  const desc = (description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim().slice(0, 300);
  const img = image || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default SEO;
