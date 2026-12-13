import { ExternalLink, Medal, Trophy } from 'lucide-react';
import type { Achievement } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: Achievement[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <Trophy size={14} />
          <span>05 / Achievements</span>
        </span>
        <h2 className="section-title">Honors, Hackathons &amp; Milestones</h2>
        <p className="section-subtitle">
          Competitive engineering wins, open-source recognition, and measurable impact milestones.
        </p>

        {achievements.length === 0 ? (
          <div
            className="glass-card card-pad"
            style={{ marginTop: '2rem', textAlign: 'center', color: '#a5a0c0' }}
          >
            No achievements added yet.
          </div>
        ) : (
          <div className="cards-grid-2" style={{ marginTop: '2rem' }}>
            {achievements.map((item) => (
            <article key={item.id} className="glass-card card-pad">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="chip chip-accent">
                  <Medal size={13} />
                  {item.category}
                </span>

                {item.impact_metric && (
                  <span
                    className="chip font-mono"
                    style={{
                      background: 'rgba(16, 185, 129, 0.12)',
                      borderColor: 'rgba(52, 211, 153, 0.35)',
                      color: '#6ee7b7',
                      fontSize: '0.74rem',
                    }}
                  >
                    {item.impact_metric}
                  </span>
                )}
              </div>

              <h3 style={{ margin: 0, fontSize: '1.14rem', color: '#f8fafc' }}>{item.title}</h3>
              <p
                className="font-mono"
                style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: '#67e8f9' }}
              >
                {item.organization} &bull; {item.achieved_date}
              </p>

              <p style={{ margin: '0.8rem 0 0', color: '#94a3b8', fontSize: '0.92rem' }}>
                {item.description}
              </p>

              {item.link_url && (
                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={item.link_url}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill"
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                  >
                    <ExternalLink size={13} />
                    <span>View Highlight</span>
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
