import { Cpu, Database, Mail, MapPin, ShieldCheck, User } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface AboutSectionProps {
  profile: Profile;
}

const PILLARS = [
  {
    icon: Cpu,
    title: 'Full-Stack Craft',
    detail: 'Type-safe React interfaces backed by resilient Node.js, Python, and Java services.',
  },
  {
    icon: Database,
    title: 'Postgres & Supabase',
    detail: 'Schema modeling, Row Level Security policies, real-time channels, and low-latency queries.',
  },
  {
    icon: ShieldCheck,
    title: 'Cloud & Security',
    detail: 'Containerized deployments, IAM least-privilege design, and defensive engineering.',
  },
];

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <User size={14} />
          <span>01 / About</span>
        </span>
        <h2 className="section-title">Engineering systems with clarity and precision</h2>
        <p className="section-subtitle">
          A closer look at my background, architectural approach, and what drives my work.
        </p>

        <div className="about-grid">
          <div className="glass-card card-pad">
            <p style={{ margin: 0, color: '#e2e8f0', fontSize: '1.02rem', lineHeight: 1.75 }}>
              {profile.about_bio}
            </p>
            {profile.about_extended && (
              <p
                style={{
                  margin: '1rem 0 0',
                  color: '#94a3b8',
                  fontSize: '0.96rem',
                  lineHeight: 1.75,
                }}
              >
                {profile.about_extended}
              </p>
            )}

            <div className="pillars-grid">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    style={{
                      padding: '1rem',
                      borderRadius: '0.8rem',
                      background: 'rgba(7, 11, 20, 0.55)',
                      border: '1px solid rgba(148, 163, 184, 0.12)',
                    }}
                  >
                    <Icon size={18} color="#22d3ee" />
                    <h3
                      style={{
                        margin: '0.6rem 0 0.3rem',
                        fontSize: '0.95rem',
                        color: '#f8fafc',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#94a3b8' }}>
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc' }}>
              Quick Profile
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: '0.86rem' }}>Name</span>
                <span style={{ color: '#f8fafc', fontWeight: 500, fontSize: '0.9rem' }}>
                  {profile.full_name}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: '0.86rem' }}>Role</span>
                <span style={{ color: '#f8fafc', fontWeight: 500, fontSize: '0.9rem', textAlign: 'right' }}>
                  {profile.headline}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} /> Location
                </span>
                <span style={{ color: '#f8fafc', fontWeight: 500, fontSize: '0.9rem' }}>
                  {profile.location || 'Remote'}
                </span>
              </div>
              {profile.email && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                  }}
                >
                  <span style={{ color: '#94a3b8', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Mail size={14} /> Email
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    style={{ color: '#67e8f9', fontWeight: 500, fontSize: '0.88rem', textDecoration: 'none' }}
                  >
                    {profile.email}
                  </a>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.86rem' }}>Status</span>
                <span className="chip chip-accent">{profile.availability || 'Available'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
