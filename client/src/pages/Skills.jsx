/* Skills Page */
import { useMemo } from 'react';
import useFetch from '../hooks/useFetch';
import './Skills.css';

// Category icons map
const CATEGORY_ICONS = {
  Languages:  '💻',
  Frameworks: '⚛️',
  Tools:      '🔧',
};

// Color per proficiency level
const getLevelColor = (level) => {
  if (level >= 85) return 'var(--success)';
  if (level >= 65) return 'var(--accent)';
  return 'var(--accent-2)';
};

const SkillBar = ({ name, level }) => (
  <div className="skill-bar">
    <div className="skill-bar__header">
      <span className="skill-bar__name">{name}</span>
      <span className="skill-bar__level" style={{ color: getLevelColor(level) }}>
        {level}%
      </span>
    </div>
    <div className="skill-bar__track">
      <div
        className="skill-bar__fill"
        style={{ width: `${level}%`, background: getLevelColor(level) }}
      />
    </div>
  </div>
);

const Skills = () => {
  const { data: skills, loading, error } = useFetch('/api/skills');

  // Group skills by category
  const grouped = useMemo(() => {
    if (!skills) return {};
    return skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});
  }, [skills]);

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">Technologies I Work With</h2>
          <p className="section-subtitle">
            A curated set of tools and languages I've built real projects with.
          </p>
        </div>

        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" />
          </div>
        )}

        {error && (
          <div className="error-box">
            <p>⚠️ {error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="skills__grid">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="skills__group card">
                <h3 className="skills__group-title">
                  {CATEGORY_ICONS[category] || '🔹'} {category}
                </h3>
                <div className="skills__bars">
                  {items.map((skill) => (
                    <SkillBar
                      key={skill.id}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
