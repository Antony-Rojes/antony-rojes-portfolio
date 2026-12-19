import { useEffect, useId, useRef, useState } from 'react';
import { BadgeCheck, ExternalLink, X } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolio';
import Reveal from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Certification', label: 'Certifications' },
  { id: 'Achievement', label: 'Achievements' },
  { id: 'Participation', label: 'Participations' },
];

export default function Credentials() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const titleId = useId();

  const visibleItems =
    filter === 'all'
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.status === filter);

  const openPreview = (item) => {
    setSelected(item);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selected) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelected(null);
    };

    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without native closedby support
    let cleanupFallback = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, []);

  return (
    <section id="credentials" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Recognition &amp; Credentials</p>
              <h2 className="section-title">Achievements &amp; Certifications</h2>
              <p className="section-subtitle">
                Verified credentials featured first, followed by hackathon honors, certifications, and participations.
              </p>
            </div>

            <div className="filter-tabs" role="group" aria-label="Filter credentials">
              {FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="credentials-grid">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 4) * 55}>
              <article className={`cred-card ${item.verified ? 'cred-card-verified' : ''}`}>
                <button
                  type="button"
                  className="cred-media-btn"
                  onClick={() => openPreview(item)}
                  aria-label={`Open ${item.title} preview`}
                >
                  <img src={item.asset} alt={item.alt} loading="lazy" />
                  {item.verified && (
                    <span className="cred-verified-pill">
                      <BadgeCheck size={12} /> Verified
                    </span>
                  )}
                </button>

                <div className="cred-status-bar">
                  <span>{item.status}</span>
                </div>

                <div className="cred-body">
                  <h3 className="cred-title" title={item.title}>
                    {item.title}
                  </h3>
                  <p className="cred-issuer">{item.issuer}</p>
                  <p className="cred-year">{item.year}</p>
                  <p className="cred-desc">{item.description}</p>

                  {item.verifyUrl && (
                    <div className="cred-actions">
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-card btn-card-primary cred-verify-full"
                      >
                        Verify Credential <ExternalLink size={13} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="cred-dialog"
        closedby="any"
        aria-labelledby={titleId}
      >
        {selected && (
          <>
            <div className="dialog-header">
              <div className="dialog-title-group">
                <span className="dialog-status-pill">{selected.status}</span>
                <h1 id={titleId} className="dialog-title">
                  {selected.title}
                </h1>
                <p className="dialog-meta">
                  {selected.issuer} &bull; {selected.year}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  className="icon-btn"
                  aria-label="Close preview"
                  autoFocus
                >
                  <X size={18} />
                </button>
              </form>
            </div>

            <div className="dialog-body">
              <div className="dialog-img-wrap">
                <img src={selected.asset} alt={selected.alt} />
              </div>

              <p className="dialog-desc">{selected.description}</p>

              {selected.verifyUrl && (
                <div className="dialog-footer">
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Verify Credential <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
