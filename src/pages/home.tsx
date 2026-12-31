import Contact from '../components/contact';
import Hero from '../components/hero';
import ProjectShowcase from '../components/project-showcase';
import WorkExperience from '../components/work-exp';

export function Home() {
  return (
    <>
      <Hero />
      <main>
        <WorkExperience />
        <ProjectShowcase />
        <Contact />
      </main>
    </>
  );
}
