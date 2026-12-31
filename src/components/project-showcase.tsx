import { useEffect, useState } from 'react';
import '../css/project-showcase.css';
import { loadYaml } from '../utils/load-yaml';
import ProjectRow, { Project } from './project-row';

const ProjectShowcase = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [failed, setFailed] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);

  useEffect(() => {
    loadYaml<Project[]>('./files/project-data/project-detail.yaml')
      .then(setProjects)
      .catch((error) => {
        console.error(error);
        setFailed(true);
      });
  }, []);

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <h2>My projects</h2>
        {failed && (
          <p role="alert">
            My projects could not be loaded. Please refresh the page, or see them
            on <a href="https://github.com/jakkrapan-art">GitHub</a>.
          </p>
        )}
        {projects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            playing={project.id === playingId}
            onPlay={setPlayingId}
            onClose={() => setPlayingId(null)}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectShowcase;
