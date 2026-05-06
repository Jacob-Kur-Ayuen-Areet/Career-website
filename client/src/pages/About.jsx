/* About Page */
import './About.css';

const EDUCATION = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'Africa University (Mutare)-Zimbabwe',
    period: '2023 – Present',
    gpa: '3.5 / 4.0',
    icon: '🎓',
  },
  {
    degree: 'BRILLIANT ACADEMY (Science)',
    school: 'Secondary School Leaving Certificate (SSCSE)',
    period: '2017 – 2021',
    gpa: 'Valedictorian',
    icon: '📚',
  },
];

const INTERESTS = [
  { icon: '🤖', label: 'Artificial Intelligence' },
  { icon: '🌐', label: 'Web Development' },
  { icon: '🔐', label: 'Cybersecurity' },
  { icon: '📱', label: 'Mobile Apps' },
  { icon: '🎮', label: 'Game Development' },
  { icon: '📊', label: 'Data Science' },
  { icon: '☁️', label: 'Cloud Computing' },
  { icon: '🎨', label: 'UI/UX Design' },
];

const About = () => (
  <section id="about" className="about section">
    <div className="container">
      <div className="section-header">
        <span className="section-tag">About Me</span>
        <h2 className="section-title">My Background &amp; Story</h2>
        <p className="section-subtitle">
          A curious mind driven by problem-solving and clean code.
        </p>
      </div>

      <div className="about__grid">
        {/* Left — bio */}
        <div className="about__bio card">
          <h3 className="about__bio-title">Who I Am</h3>
          <p>
            I'm a third-year Computer Science student with a deep passion for
            building software that makes a real difference. I thrive at the
            intersection of <strong>creativity</strong> and{' '}
            <strong>engineering</strong> — turning complex problems into
            intuitive, elegant solutions.
          </p>
          <p style={{ marginTop: '1rem' }}>
            When I'm not coding, you'll find me contributing to open-source
            projects, mentoring junior students in my university's CS club, or
            exploring the latest research in machine learning. I believe great
            software is as much about the{' '}
            <em>experience</em> as it is the logic behind it.
          </p>
          <p style={{ marginTop: '1rem' }}>
            I'm actively seeking <strong>internships</strong> and{' '}
            <strong>junior developer roles</strong> where I can grow alongside
            experienced engineers and contribute to meaningful products.
          </p>

          <div className="about__quick-facts">
            <div className="about__fact">
              <span className="about__fact-icon">📍</span>
              <span>Mutare, Zimbabwe</span>
            </div>
            <div className="about__fact">
              <span className="about__fact-icon">📧</span>
              <a href="mailto:kurjacobayuen@email.com">kurjacobayuen@email.com</a>
            </div>
            <div className="about__fact">
              <span className="about__fact-icon">💼</span>
              <span>Open to opportunities</span>
            </div>
            <div className="about__fact">
              <span className="about__fact-icon">🌐</span>
              <a href="https://github.com/Jacob-Kur-Ayuen-Areet" target="_blank" rel="noreferrer">https://github.com/Jacob-Kur-Ayuen-Areet</a>
            </div>
          </div>
        </div>

        {/* Right — education + interests */}
        <div className="about__right">
          {/* Education Timeline */}
          <div className="about__education">
            <h3 className="about__section-label">🎓 Education</h3>
            <div className="about__timeline">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="about__timeline-item card">
                  <div className="about__timeline-icon">{edu.icon}</div>
                  <div>
                    <h4 className="about__timeline-degree">{edu.degree}</h4>
                    <p className="about__timeline-school">{edu.school}</p>
                    <div className="about__timeline-meta">
                      <span className="badge">{edu.period}</span>
                      <span className="badge">{edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="about__interests">
            <h3 className="about__section-label">💡 Interests</h3>
            <div className="about__interests-grid">
              {INTERESTS.map(({ icon, label }) => (
                <div key={label} className="about__interest-chip">
                  <span>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
