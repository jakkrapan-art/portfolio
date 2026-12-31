import '../css/hero.css';
import profileImg from '../images/me-profile.webp';
import { formatDuration } from '../utils/date';

const CAREER_START = '2022-06-12';

const Hero = () => (
  <header className="hero">
    <nav className="wrap hero-nav" aria-label="Main">
      <a href="#work">Work</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>

    <div className="wrap hero-content">
      <div className="hero-text">
        <h1>Jakkrapan Thongphet</h1>
        <p>Game Developer ({formatDuration(CAREER_START)})</p>
        <div className="actions">
          <a className="button" href="#projects">See projects</a>
          <a className="button button-light" href="./files/resume.pdf" download="jakkrapan-resume.pdf">
            Download resume
          </a>
        </div>
      </div>
      <img className="hero-photo" src={profileImg} width={800} height={840} alt="Jakkrapan Thongphet" />
    </div>

    <div className="hill hill-back" aria-hidden="true" />
    <div className="hill hill-front" aria-hidden="true" />
  </header>
);

export default Hero;
