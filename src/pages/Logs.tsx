import EmbeddedApp from '../components/EmbeddedApp';
import { orient, siteHost } from '../lib/hosts';
import SEO from '../components/SEO';

export default function Logs() {
  return (
    <>
      <SEO title="Dev Logs" description="Automated developer logs: every push is summarised by an LLM." />
      <EmbeddedApp {...orient({ link: 'https://gowralogs.netlify.app/dashboard', mirror: 'https://gowralogs.vercel.app/dashboard' }, siteHost())} title="CI/CD Intelligence Logs" />
    </>
  );
}
