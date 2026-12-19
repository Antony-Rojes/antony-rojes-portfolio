import { EDUCATION } from '../data/portfolio';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Background</p>
              <h2 className="section-title">About &amp; Education</h2>
            </div>
          </div>
        </Reveal>

        <div className="about-rows">
          <Reveal>
            <article className="about-row-card">
              <div className="about-row-aside">
                <span className="about-row-kicker">01 &bull; Profile</span>
                <h3 className="panel-title">Engineering Focus</h3>
              </div>
              <div className="about-row-body">
                <p className="about-copy">
                  I am a III Year Computer Science and Engineering student building end-to-end web
                  platforms and applied AI systems—combining React frontends, Node.js and Python
                  (FastAPI/Flask) backends, Java, PHP, and edge infrastructure like Cloudflare Workers &amp; KV.
                </p>
                <p className="about-copy">
                  Beyond shipping production software for thousands of users, I actively learning
                  Data Structures, Algorithms, OOP, and DBMS, and collaborate across
                  hackathons to turn ideas into reliable products. Open for internships and looking
                  for Full-Time Software Developer roles.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className="about-row-card">
              <div className="about-row-aside">
                <span className="about-row-kicker">02 &bull; Education</span>
                <h3 className="panel-title">Academic Foundation</h3>
              </div>
              <div className="about-row-body">
                <p className="edu-degree">{EDUCATION.degree}</p>
                <p className="edu-school">{EDUCATION.institution}</p>

                <div className="edu-meta-row">
                  <span className="edu-badge">{EDUCATION.period}</span>
                  <span className="edu-badge edu-badge-accent">CGPA: {EDUCATION.cgpa}</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
