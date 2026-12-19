import { SKILL_GROUPS } from '../data/portfolio';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Capabilities</p>
              <h2 className="section-title">Technical Stack</h2>
              <p className="section-subtitle">
                Languages, frameworks, cloud platforms, and AI/ML tooling used in production.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="skills-rows">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 55}>
              <div className="skill-row">
                <div className="skill-row-meta">
                  <span className="skill-count">0{idx + 1}</span>
                  <div>
                    <h3 className="skill-category">{group.category}</h3>
                    <p className="skill-subtitle">{group.subtitle}</p>
                  </div>
                </div>
                <div className="chip-row">
                  {group.items.map((skill) => (
                    <span key={skill} className="chip skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
