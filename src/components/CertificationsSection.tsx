import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import type { Certification } from '../types/portfolio';

interface CertificationsSectionProps {
  certifications: Certification[];
}

function isImageUrl(url: string | null): boolean {
  if (!url) return false;
  if (url.startsWith('data:image/')) return true;
  return /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(url);
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section id="certifications" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <Award size={14} />
          <span>04 / Certifications</span>
        </span>
        <h2 className="section-title">Verified Credentials &amp; Certifications</h2>
        <p className="section-subtitle">
          Industry-recognized cloud, database, and security certifications—including certificates hosted on external platforms.
        </p>

        {certifications.length === 0 ? (
          <div
            className="glass-card card-pad"
            style={{ marginTop: '2rem', textAlign: 'center', color: '#a5a0c0' }}
          >
            No certifications added yet.
          </div>
        ) : (
          <div className="cards-grid-2" style={{ marginTop: '2rem' }}>
            {certifications.map((cert) => {
            const accent = cert.badge_color || '#a855f7';
            const showThumb = isImageUrl(cert.credential_url);

            return (
              <article key={cert.id} className="glass-card cert-card">
                <div className="cert-accent-bar" style={{ background: accent }} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    {cert.issuer && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: accent,
                        }}
                      >
                        <ShieldCheck size={15} />
                        {cert.issuer}
                      </span>
                    )}
                    <h3 style={{ margin: '0.4rem 0 0', fontSize: '1.12rem', color: '#faf5ff' }}>
                      {cert.title}
                    </h3>
                  </div>

                  {cert.issue_date && (
                    <span
                      className="chip font-mono"
                      style={{ fontSize: '0.73rem', whiteSpace: 'nowrap' }}
                    >
                      <Calendar size={12} />
                      {cert.issue_date}
                    </span>
                  )}
                </div>

                {showThumb && cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      marginTop: '0.9rem',
                      borderRadius: '0.65rem',
                      overflow: 'hidden',
                      border: '1px solid rgba(168, 85, 247, 0.25)',
                      background: '#05040b',
                      cursor: 'pointer',
                      height: '260px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={cert.credential_url}
                      alt={cert.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  </a>
                )}

                {cert.credential_id && (
                  <p
                    className="font-mono"
                    style={{ margin: '0.75rem 0 0', fontSize: '0.78rem', color: '#a5a0c0' }}
                  >
                    Credential ID: {cert.credential_id}
                  </p>
                )}

                {cert.skills_covered.length > 0 && (
                  <div className="tech-list">
                    {cert.skills_covered.map((item) => (
                      <span key={item} className="chip" style={{ fontSize: '0.72rem' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {cert.credential_url && (
                  <div style={{ marginTop: '1.1rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <a
                      href={cert.credential_url}
                      target="_blank"
                      rel="noreferrer"
                      className="social-pill"
                      style={{ padding: '0.38rem 0.78rem', fontSize: '0.8rem' }}
                    >
                      <ExternalLink size={13} />
                      <span>Open Source</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
          </div>
        )}
      </div>
    </section>
  );
}
