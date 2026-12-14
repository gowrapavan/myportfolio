import EmbeddedApp from '../components/EmbeddedApp';
import { orient, siteHost } from '../lib/hosts';
import SEO from '../components/SEO';

export default function Ziloplay() {
  return (
    <>
      <SEO title="ZiloPlay" description="ZiloPlay movie discovery app, embedded." />
      <EmbeddedApp {...orient({ link: 'https://ziloplay.netlify.app/', mirror: 'https://ziloplay.vercel.app/' }, siteHost())} title="ZiloPlay Movie Discovery" />
    </>
  );
}
