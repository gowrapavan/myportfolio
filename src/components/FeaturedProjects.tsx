import { featuredProjects } from '../data/projects';
import ProjectShowcase from './ProjectShowcase';

// The wrapping <section id="projects"> lives in pages/Home.tsx (navbar anchor target).
const FeaturedProjects = () => (
  <ProjectShowcase
    projects={featuredProjects}
    heading="Featured"
    accent="projects"
    subtitle="A collection of real-world applications, automation tools and full-stack projects."
    githubCta
  />
);

export default FeaturedProjects;
