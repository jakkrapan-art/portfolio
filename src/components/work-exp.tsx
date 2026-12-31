import { useEffect, useState } from 'react';
import '../css/work-exp.css';
import { formatDate, formatDuration } from '../utils/date';
import { loadYaml } from '../utils/load-yaml';

interface WorkExperienceData {
  organization: string;
  start: string;
  end?: string;
  position: string;
  detail: string[];
}

interface WorkExperienceList {
  current: WorkExperienceData;
  other: WorkExperienceData[];
}

const WorkExperience = () => {
  const [jobs, setJobs] = useState<WorkExperienceData[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadYaml<WorkExperienceList>('./files/datas/work-exp.yaml')
      .then(({ current, other }) => setJobs([current, ...(other ?? [])]))
      .catch((error) => {
        console.error(error);
        setFailed(true);
      });
  }, []);

  return (
    <section className="work" id="work">
      <div className="wrap">
        <h2>Work experience</h2>
        {failed && <p role="alert">My work experience could not be loaded. Please refresh the page.</p>}
        {jobs.map((job) => (
          <article className="job" key={`${job.organization}-${job.start}`}>
            <div>
              <h3>{job.organization}</h3>
              <p>{job.position}</p>
              <p>{formatDate(job.start)} to {job.end ? formatDate(job.end) : 'now'}</p>
              <p>{formatDuration(job.start, job.end ? new Date(job.end) : undefined)}</p>
            </div>
            <ul>
              {job.detail.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
