import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>&copy; {new Date().getFullYear()} {PROFILE.name}.</span>
        <span>Built with React &amp; Vite &bull; {PROFILE.location}</span>
      </div>
    </footer>
  );
}
