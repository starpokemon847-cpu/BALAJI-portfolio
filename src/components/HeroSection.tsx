import {
  ArrowRight,
  FileText,
  Mail,
} from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons';

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({
  profile,
}: HeroSectionProps) {

  return (
    <section id="home" className="section-block hero-section">
      <div className="container-shell hero-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            {profile.avatar_url && (
              <div className="avatar-ring">
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="avatar-img"
                  draggable={false}
                />
              </div>
            )}
            <div>
              <h1 className="hero-title">
                Hi, I&apos;m <span className="gradient-text">{profile.full_name}</span>
              </h1>
              <p className="hero-role">{profile.headline}</p>
            </div>
          </div>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </a>
            <a href="#resume" className="btn-secondary">
              <FileText size={16} />
              <span>View Resume</span>
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="social-row">
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <GitHubIcon size={15} />
                <span>GitHub</span>
              </a>
            )}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <LinkedInIcon size={15} />
                <span>LinkedIn</span>
              </a>
            )}
            {profile.instagram_url && (
              <a
                href={profile.instagram_url}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <InstagramIcon size={15} />
                <span>Instagram</span>
              </a>
            )}
            {profile.whatsapp_url && (
              <a
                href={profile.whatsapp_url}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <WhatsAppIcon size={15} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="terminal-card">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span style={{ background: '#fb7185' }} />
              <span style={{ background: '#fbbf24' }} />
              <span style={{ background: '#34d399' }} />
            </div>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              portfolio.supabase.ts
            </span>
          </div>

          <div
            className="font-mono"
            style={{
              marginBottom: '0.7rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            <span className="rainbow-text">BALAJI</span>
            <span style={{ color: '#94a3b8', fontWeight: 400 }}>@cybersec:~$ whoami</span>
          </div>

          <pre
            className="font-mono"
            style={{
              margin: 0,
              fontSize: '0.8rem',
              lineHeight: 1.65,
              color: '#cbd5e1',
              overflowX: 'auto',
            }}
          >
            <code>{`const engineer = {
  name: "${profile.full_name}",
  location: "${profile.location || 'Remote'}",
  backend: "Supabase + PostgreSQL",
  tools: ["Burp Suite", "Nmap", "Ghidra"],
  focus: ["Cyber Security", "Full-Stack", "CTFs"]
};`}</code>
          </pre>

          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-value">{profile.years_experience}+</span>
              <span className="stat-label">Years Exp.</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{profile.projects_completed}</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{profile.certifications_count}</span>
              <span className="stat-label">Certifications</span>
            </div>
          </div>

          <div
            className="font-mono"
            style={{
              marginTop: '1rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid rgba(168, 85, 247, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              flexWrap: 'wrap',
              fontSize: '0.78rem',
            }}
          >
            <span style={{ color: '#a5a0c0' }}>
              <span className="rainbow-text" style={{ fontWeight: 700 }}>
                BALAJI
              </span>
              @cybersec:~$ <span style={{ color: '#e9d5ff' }}>./portfolio --ready</span>
            </span>
            <span style={{ color: '#34d399' }}>● online</span>
          </div>
        </div>
      </div>
    </section>
  );
}
