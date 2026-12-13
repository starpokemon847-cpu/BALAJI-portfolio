import { Calendar, ExternalLink, FileBadge2 } from 'lucide-react';
import type { OfferLetter } from '../types/portfolio';

interface OfferLettersSectionProps {
  offerLetters: OfferLetter[];
}

export function OfferLettersSection({ offerLetters }: OfferLettersSectionProps) {
  return (
    <section id="offer-letters" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <FileBadge2 size={14} />
          <span>07 / Offer Letters</span>
        </span>
        <h2 className="section-title">Offer Letters</h2>
        <p className="section-subtitle">
          Official internship and job offer letters.
        </p>

        {offerLetters.length === 0 ? (
          <div
            className="glass-card card-pad"
            style={{ marginTop: '2rem', textAlign: 'center', color: '#a5a0c0' }}
          >
            No offer letters added yet.
          </div>
        ) : (
          <div className="cards-grid-2" style={{ marginTop: '2rem' }}>
            {offerLetters.map((offer) => (
              <article key={offer.id} className="glass-card card-pad">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#d8b4fe' }}>
                      {offer.company}
                    </span>
                    <h3 style={{ margin: '0.35rem 0 0', fontSize: '1.12rem', color: '#faf5ff' }}>
                      {offer.title}
                    </h3>
                    <p style={{ margin: '0.3rem 0 0', color: '#a5a0c0', fontSize: '0.9rem' }}>
                      {offer.role}
                    </p>
                  </div>
                  {offer.issue_date && (
                    <span className="chip font-mono" style={{ fontSize: '0.73rem', whiteSpace: 'nowrap' }}>
                      <Calendar size={12} />
                      {offer.issue_date}
                    </span>
                  )}
                </div>

                {offer.file_url && (
                  <div className="offer-letter-preview">
                    <a
                      href={offer.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="offer-letter-image-link"
                      aria-label={`View ${offer.company} offer letter`}
                    >
                      <img
                        src={offer.file_url}
                        alt={`${offer.company} - ${offer.title}`}
                        className="offer-letter-image"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <a
                      href={offer.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="social-pill"
                      style={{ marginTop: '0.8rem', padding: '0.38rem 0.78rem', fontSize: '0.8rem' }}
                    >
                      <ExternalLink size={13} />
                      <span>View Offer Letter</span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
