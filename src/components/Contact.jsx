import { ArrowUpRight, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-box">
            <div>
              <p className="section-eyebrow">Contact</p>
              <h2 className="section-title">Let&apos;s build something solid.</h2>
              <p className="section-subtitle">
                Open to full-stack engineering internships, AI/ML collaborations, and product teams.
                Based in {PROFILE.location} and open to remote or relocation.
              </p>

              <div style={{ marginTop: '1.5rem' }}>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Resume <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="contact-item">
                <span className="contact-item-left">
                  <Mail size={17} />
                  <span>Email</span>
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-item-left">
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-item-left">
                  <Github size={17} />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-item-left">
                  <Code2 size={17} />
                  <span>LeetCode</span>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
