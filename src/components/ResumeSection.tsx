import { Briefcase, Download, FileText, GraduationCap } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Profile, ResumeEntry } from '../types/portfolio';

interface ResumeSectionProps {
  profile: Profile;
  entries: ResumeEntry[];
}

export function ResumeSection({ profile, entries }: ResumeSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education'>('all');

  const filteredEntries = useMemo(() => {
    if (activeTab === 'all') return entries;
    return entries.filter((entry) => entry.entry_type === activeTab);
  }, [entries, activeTab]);

  return (
    <section id="resume" className="section-block">
      <div className="container-shell">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="section-kicker">
              <FileText size={14} />
              <span>06 / Resume</span>
            </span>
            <h2 className="section-title">Experience &amp; Education</h2>
            <p className="section-subtitle">
              Career timeline, engineering deliverables, and academic foundation.
            </p>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <a
              href={profile.resume_url || '/Balaji_L.pdf'}
              download="Balaji_L.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="filter-bar no-print">
          <div className="filter-tabs" role="tablist" aria-label="Resume sections">
            {(['all', 'experience', 'education'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'all' ? 'All Timeline' : tab === 'experience' ? 'Experience' : 'Education'}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline-list">
          {filteredEntries.length === 0 ? (
            <div className="glass-card card-pad" style={{ textAlign: 'center', color: '#a5a0c0' }}>
              No {activeTab === 'all' ? 'resume' : activeTab} entries added yet.
            </div>
          ) : (
            filteredEntries.map((entry) => {
            const isExp = entry.entry_type === 'experience';
            return (
              <article key={entry.id} className="glass-card timeline-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <span
                      className={`chip ${isExp ? 'chip-accent' : ''}`}
                      style={{ marginBottom: '0.55rem' }}
                    >
                      {isExp ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                      {isExp ? 'Experience' : 'Education'}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.14rem', color: '#f8fafc' }}>
                      {entry.title}
                    </h3>
                    <p style={{ margin: '0.25rem 0 0', color: '#cbd5e1', fontSize: '0.92rem' }}>
                      {entry.organization}
                      {entry.location ? ` • ${entry.location}` : ''}
                    </p>
                  </div>

                  <span className="chip font-mono" style={{ fontSize: '0.78rem' }}>
                    {entry.period}
                  </span>
                </div>

                <p style={{ margin: '0.85rem 0 0', color: '#94a3b8', fontSize: '0.93rem' }}>
                  {entry.description}
                </p>

                {entry.highlights.length > 0 && (
                  <ul
                    style={{
                      margin: '0.85rem 0 0',
                      paddingLeft: '1.15rem',
                      color: '#cbd5e1',
                      fontSize: '0.88rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    {entry.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })
          )}
        </div>
      </div>
    </section>
  );
}
