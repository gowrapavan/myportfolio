import SEO from '../components/SEO';
import ProjectList from '../components/ProjectList';
import { GithubTool } from '../components/ExtLink';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <div className="page">
      <SEO
        title="Projects"
        description="Full-stack applications, data pipelines and AI automation projects by Gowra Pavan Kumar: Goal4U, AI Twin, Gowra Studio, PNP and more."
      />
      <section className="wrap sec" aria-labelledby="projects-h">
        <div className="sec-head">
          <h1 id="projects-h">Projects</h1>
          <div className="sec-tools"><GithubTool /></div>
        </div>
        <ProjectList projects={projects} filter />
      </section>
    </div>
  );
}
