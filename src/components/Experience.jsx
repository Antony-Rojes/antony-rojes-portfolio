import { Github } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Experience</p>
              <h2 className="section-title">Industry Internship</h2>
            </div>
          </div>
        </Reveal>

        {EXPERIENCE.map((item) => (
          <Reveal key={item.id} delay={60}>
            <article className="exp-card">
              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-company">{item.company}</p>
                </div>
                <span className="exp-meta">
                  {item.period} &bull; {item.mode}
                </span>
              </div>

              <ul className="exp-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="exp-footer">
                <div className="chip-row">
                  {item.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-card btn-card-secondary"
                  >
                    <Github size={15} /> Source Code
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
