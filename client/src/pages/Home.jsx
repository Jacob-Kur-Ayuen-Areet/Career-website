/* Home — Hero Section */
import avatar from '../assets/avatar.png';
import './Home.css';

const Home = () => {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home section">
      {/* Animated background orbs */}
      <div className="home__orb home__orb--1" aria-hidden="true" />
      <div className="home__orb home__orb--2" aria-hidden="true" />

      <div className="container home__inner">
        {/* Text Side */}
        <div className="home__text">
          <span className="section-tag"> Welcome to my portfolio</span>

          <h1 className="home__title">
            Hi, I'm <span className="gradient-text">KUR JACOB</span>
          </h1>

          <p className="home__role">
            <span className="home__role-prefix">{'< '}</span>
            Computer Science Student &amp; Full-Stack Developer
            <span className="home__role-suffix">{' />'}</span>
          </p>

          <p className="home__bio">
            A passionate CS student at{' '}
            <strong>Africa University (Mutare)-Zimbabwe</strong>, building scalable
            web applications and exploring the intersection of software
            engineering and AI. I turn ideas into elegant, functional code.
          </p>

          <div className="home__cta">
            <button className="btn btn-primary" onClick={() => scrollTo('#projects')}>
              View Projects
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('#contact')}>
              ✉️ Contact Me
            </button>
          </div>

          {/* Quick stats */}
          <div className="home__stats">
            <div className="home__stat">
              <span className="home__stat-num gradient-text">10+</span>
              <span className="home__stat-label">Projects</span>
            </div>
            <div className="home__stat-divider" />
            <div className="home__stat">
              <span className="home__stat-num gradient-text">3+</span>
              <span className="home__stat-label">Years Coding</span>
            </div>
            <div className="home__stat-divider" />
            <div className="home__stat">
              <span className="home__stat-num gradient-text">10+</span>
              <span className="home__stat-label">Technologies</span>
            </div>
          </div>
        </div>

        {/* Avatar Side */}
        <div className="home__avatar-wrap">
          <div className="home__avatar-ring" aria-hidden="true" />
          <div className="home__avatar">
            <img src={avatar} alt="KUR JACOB" className="home__avatar-img" />
          </div>

          {/* Floating tech tags */}
          <span className="home__float-tag home__float-tag--1">⚛️ React</span>
          <span className="home__float-tag home__float-tag--2">🟢 Node.js</span>
          <span className="home__float-tag home__float-tag--3">🐘 PostgreSQL</span>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="home__scroll-hint">
        <span>Scroll down</span>
        <div className="home__scroll-arrow" />
      </div>
    </section>
  );
};

export default Home;
