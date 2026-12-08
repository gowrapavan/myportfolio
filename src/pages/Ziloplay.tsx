import EmbeddedApp from '../components/EmbeddedApp';
import SEO from '../components/SEO';

export default function Ziloplay() {
  return (
    <>
      <SEO title="ZiloPlay" description="ZiloPlay movie discovery app, embedded." />
      <EmbeddedApp src="https://ziloplay.netlify.app/" title="ZiloPlay Movie Discovery" />
    </>
  );
}
