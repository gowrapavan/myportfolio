import Intro from '../components/Intro';
import ProjectList from '../components/ProjectList';
import Skills from '../components/Skills';
import Career from '../components/Career';
import WritingSection from '../components/WritingSection';
import Certificates from '../components/Certificates';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/projects';

// Section ids (home, projects, skills, experience, posts, accomplishments) are the top bar's scroll targets.
// Order is by what a reader needs first: who, what was built, with what, since when, what was written, proof.
const Home = () => (
  <>
    <SEO
      title="Home"
      description="Full-Stack Developer and AI Automation Engineer building complete web apps, data pipelines and LLM-powered tools. Explore selected projects, the AI Twin and technical writing."
    />
    <Intro />
    <section id="projects" className="wrap sec" aria-labelledby="projects-h">
      <div className="sec-head">
        <h2 id="projects-h">Selected projects</h2>
        <div className="sec-tools"><Link className="link" to="/projects">View all projects</Link></div>
      </div>
      <ProjectList projects={featuredProjects} />
    </section>
    <Skills />
    <Career />
    <WritingSection />
    <Certificates />
  </>
);

export default Home;
