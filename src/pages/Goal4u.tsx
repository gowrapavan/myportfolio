import EmbeddedApp from '../components/EmbeddedApp';
import { orient, siteHost } from '../lib/hosts';
import SEO from '../components/SEO';

export default function Goal4u() {
  return (
    <>
      <SEO title="Goal4U" description="Goal4U football scores and match centre, embedded." />
      <EmbeddedApp {...orient({ link: 'https://goal4u.netlify.app/', mirror: 'https://goal4u.vercel.app/' }, siteHost())} title="Goal4U Football Analytics" />
    </>
  );
}
