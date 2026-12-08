import EmbeddedApp from '../components/EmbeddedApp';
import SEO from '../components/SEO';

export default function Logs() {
  return (
    <>
      <SEO title="Dev Logs" description="Automated developer logs: every push is summarised by an LLM." />
      <EmbeddedApp src="https://gowralogs.netlify.app/dashboard" title="CI/CD Intelligence Logs" />
    </>
  );
}
