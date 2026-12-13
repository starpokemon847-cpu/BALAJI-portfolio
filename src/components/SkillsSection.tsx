import {
  Box,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Skill } from '../types/portfolio';

function renderSkillIcon(iconName: string | null, category: string) {
  const key = (iconName || category).toLowerCase();
  if (key.includes('layer') || key.includes('react')) return <Layers size={16} />;
  if (key.includes('palette') || key.includes('css')) return <Palette size={16} />;
  if (key.includes('server') || key.includes('node')) return <Server size={16} />;
  if (key.includes('terminal') || key.includes('python')) return <Terminal size={16} />;
  if (key.includes('cpu') || key.includes('java')) return <Cpu size={16} />;
  if (key.includes('database') || key.includes('postgres')) return <Database size={16} />;
  if (key.includes('cloud') || key.includes('aws')) return <Cloud size={16} />;
  if (key.includes('box') || key.includes('docker')) return <Box size={16} />;
  if (key.includes('shield') || key.includes('security')) return <ShieldCheck size={16} />;
  return <Code2 size={16} />;
}

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ['All', ...unique];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <Code2 size={14} />
          <span>02 / Skills</span>
        </span>
        <h2 className="section-title skill-flip-text">Technical Stack &amp; Capabilities</h2>
        <p className="section-subtitle">
          Core languages, frameworks, database technologies, and infrastructure tools I use to ship production software.
        </p>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Skill categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="font-mono" style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
            Showing {filteredSkills.length} of {skills.length} skills
          </span>
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.id} className="glass-card card-pad" style={{ padding: '1.2rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className="skill-icon-badge" aria-hidden="true">
                    {renderSkillIcon(skill.icon, skill.category)}
                  </span>
                  <span
                    className="skill-flip-text"
                    style={{ fontWeight: 600, color: '#f8fafc', fontSize: '0.96rem' }}
                  >
                    {skill.name}
                  </span>
                </div>
                <span
                  className="font-mono"
                  style={{ fontSize: '0.82rem', color: '#d8b4fe', fontWeight: 600 }}
                >
                  {skill.proficiency}%
                </span>
              </div>
              <div style={{ marginTop: '0.35rem' }}>
                <span className="chip" style={{ fontSize: '0.7rem', padding: '0.18rem 0.55rem' }}>
                  {skill.category}
                </span>
              </div>
              <div className="skill-bar-track" aria-label={`${skill.name} proficiency`}>
                <div
                  className="skill-bar-fill"
                  style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
