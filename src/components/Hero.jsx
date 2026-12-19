import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <Reveal>
          <div className="hero-stage">
            <span className="hero-greeting">HI, I AM</span>
            <h1 className="hero-display-name">{PROFILE.name}</h1>
            <p className="hero-role-italic">{PROFILE.role}</p>

            <div className="hero-bio-card">
              <p className="hero-lead">{PROFILE.subheadline}</p>
              <div className="aurora-wave-wrap" aria-hidden="true">
                <svg
                  className="aurora-wave-svg"
                  viewBox="0 0 1200 44"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="auroraGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff6b2b" stopOpacity="0.15" />
                      <stop offset="28%" stopColor="#ff8a4c" stopOpacity="0.95" />
                      <stop offset="52%" stopColor="#ffb076" stopOpacity="1" />
                      <stop offset="76%" stopColor="#ff6b2b" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#ff6b2b" stopOpacity="0.15" />
                    </linearGradient>
                    <linearGradient id="auroraGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff6b2b" stopOpacity="0" />
                      <stop offset="35%" stopColor="#ff6b2b" stopOpacity="0.7" />
                      <stop offset="68%" stopColor="#ff9e66" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ff6b2b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    className="aurora-path aurora-path-1"
                    d="M0,32 C180,10 340,42 540,22 C740,2 940,38 1200,18 L1200,44 L0,44 Z"
                    fill="url(#auroraGrad2)"
                  />
                  <path
                    className="aurora-path aurora-path-2"
                    d="M0,36 C220,18 420,40 660,24 C880,10 1040,34 1200,26"
                    fill="none"
                    stroke="url(#auroraGrad1)"
                    strokeWidth="2.2"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>

        <nav className="hero-social-bar" aria-label="Social and contact links">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="hero-social-item"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hero-social-item"
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="hero-social-item"
          >
            <Code2 size={16} />
            <span>LeetCode</span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hero-social-item">
            <Mail size={16} />
            <span>Email</span>
          </a>
        </nav>
      </div>

      <div className="hero-aurora-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none">
          <path
            d="M0,14 C240,2 480,22 720,12 C960,2 1200,20 1440,10"
            fill="none"
            stroke="url(#auroraGrad1)"
            strokeWidth="1.6"
          />
        </svg>
      </div>
    </section>
  );
}
