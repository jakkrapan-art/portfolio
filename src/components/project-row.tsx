import { useEffect, useRef, useState } from 'react';

export interface Project {
  id: number;
  project_name: string;
  engine: string;
  cover: string;
  screenshots?: string[];
  description?: string;
  my_responsibility?: string[];
  play?: {
    type: 'game' | 'video' | 'download';
    url: string;
    page_url?: string; // where "Open in a new tab" goes, when it differs from url
    note?: string;
  };
}

interface ProjectRowProps {
  project: Project;
  playing: boolean;
  onPlay: (id: number) => void;
  onClose: () => void;
}

const ProjectRow = ({ project, playing, onPlay, onClose }: ProjectRowProps) => {
  const [picture, setPicture] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const { project_name: name, play } = project;
  const pictures = [project.cover, ...(project.screenshots ?? [])];
  const titleId = `project-${project.id}`;

  // Runs after the row has expanded, so the scroll uses the final size.
  useEffect(() => {
    if (playing) screenRef.current?.scrollIntoView?.({ block: 'center' });
  }, [playing]);

  return (
    <article className={`project ${playing ? 'project-playing' : ''}`} aria-labelledby={titleId}>
      <div className="project-media">
        <div className="screen" ref={screenRef}>
          {playing && play ? (
            <iframe
              src={play.url}
              title={name}
              allow="autoplay; fullscreen; gamepad; encrypted-media; picture-in-picture"
              allowFullScreen
              onLoad={(event) => event.currentTarget.focus()}
            />
          ) : (
            <img
              src={pictures[picture]}
              alt={picture === 0 ? name : `${name}, picture ${picture + 1}`}
              loading="lazy"
            />
          )}
        </div>

        {playing && play && (
          <div className="actions screen-controls">
            {document.fullscreenEnabled && (
              <button type="button" className="button" onClick={() => screenRef.current?.requestFullscreen()}>
                Full screen
              </button>
            )}
            <button type="button" className="button button-light" onClick={onClose} aria-label={`Close ${name}`}>
              Close
            </button>
            <a href={play.page_url ?? play.url} target="_blank" rel="noreferrer" onClick={onClose}>
              Open in a new tab
            </a>
          </div>
        )}

        {!playing && pictures.length > 1 && (
          <div className="shots">
            {pictures.map((src, index) => (
              <button
                type="button"
                key={src}
                aria-label={`Show picture ${index + 1} of ${name}`}
                aria-pressed={index === picture}
                onClick={() => setPicture(index)}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="project-info">
        <h3 id={titleId}>{name}</h3>
        <p className="project-engine">Made with {project.engine}</p>
        {project.description && <p>{project.description}</p>}
        {project.my_responsibility && (
          <>
            <h4>What I did</h4>
            <ul>
              {project.my_responsibility.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </>
        )}

        {play && !playing && (
          play.type === 'download' ? (
            <a
              className="button"
              href={play.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Download ${name} for Windows`}
            >
              Download for Windows
            </a>
          ) : (
            <button type="button" className="button" onClick={() => onPlay(project.id)} aria-label={play.type === 'video' ? `Watch ${name} video` : `Play ${name}`}>
              {play.type === 'video' ? 'Watch video' : 'Play here'}
            </button>
          )
        )}
        {play?.note && <p className="project-note">{play.note}</p>}
      </div>
    </article>
  );
};

export default ProjectRow;
