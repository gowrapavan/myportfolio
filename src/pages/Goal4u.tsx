import EmbeddedApp from '../components/EmbeddedApp';
import SEO from '../components/SEO';

export default function Goal4u() {
  return (
    <>
      <SEO title="Goal4U" description="Goal4U football scores and match centre, embedded." />
      <EmbeddedApp src="https://goal4u.netlify.app/" title="Goal4U Football Analytics" />
    </>
  );
}
