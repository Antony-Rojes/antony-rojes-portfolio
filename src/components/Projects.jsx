import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Selected Work &bull; Timeline</p>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Chronological showcase of production platforms, edge infrastructure, and applied AI systems.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article className="project-card">
                <div className="project-main">
                  <div className="project-top">
                    <span className="project-num">Project {project.number}</span>
                    <span className="exp-meta">{project.period}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-badge">{project.badge}</span>
                  <p className="project-desc">{project.description}</p>

                  {project.metrics && (
                    <div className="project-metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="project-metric-item">
                          <span className="project-metric-val">{metric.value}</span>
                          <span className="project-metric-lbl">{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="project-side">
                  <div className="chip-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-card btn-card-primary"
                        >
                          Live Platform <ArrowUpRight size={15} />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-card btn-card-secondary"
                        >
                          <Github size={15} /> Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
