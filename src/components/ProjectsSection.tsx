import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Project } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', 'Featured', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedCategory === 'All') return true;
      if (selectedCategory === 'Featured') return project.featured;
      return project.category === selectedCategory;
    });
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <FolderGit2 size={14} />
          <span>03 / Projects</span>
        </span>
        <h2 className="section-title">Featured Builds &amp; Case Studies</h2>
        <p className="section-subtitle">
          Production web applications, backend engines, and security tools.
        </p>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Project categories">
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
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card card-pad" style={{ textAlign: 'center', color: '#a5a0c0' }}>
            {projects.length === 0
              ? 'No projects added yet.'
              : `No projects matched "${selectedCategory}".`}
          </div>
        ) : (
          <div className="cards-grid-2">
            {filteredProjects.map((project) => (
              <article key={project.id} className="glass-card project-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <span className="chip">{project.category}</span>
                    {project.featured && (
                      <span className="chip chip-accent">
                        <Sparkles size={12} />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 style={{ margin: 0, fontSize: '1.22rem', color: '#f8fafc' }}>
                    {project.title}
                  </h3>
                  <p style={{ margin: '0.6rem 0 0', color: '#94a3b8', fontSize: '0.93rem' }}>
                    {project.summary}
                  </p>

                  <div className="tech-list">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="chip"
                        style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-footer">
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-pill"
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}
                      >
                        <ExternalLink size={13} />
                        <span>Live</span>
                      </a>
                    )}
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-pill"
                        style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}
                      >
                        <GitHubIcon size={13} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
                    onClick={() => setActiveProject(project)}
                  >
                    Case Study
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="chip">{activeProject.category}</span>
                  {activeProject.featured && <span className="chip chip-accent">Featured</span>}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.45rem', color: '#f8fafc' }}>
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={16} />
              </button>
            </div>

            <p style={{ margin: '0 0 1.15rem', color: '#cbd5e1', lineHeight: 1.7 }}>
              {activeProject.description}
            </p>

            {activeProject.highlights.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ margin: '0 0 0.65rem', fontSize: '0.95rem', color: '#67e8f9' }}>
                  Key Engineering Highlights
                </h4>
                <ul
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.55rem',
                  }}
                >
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.55rem',
                        color: '#e2e8f0',
                        fontSize: '0.9rem',
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="#34d399"
                        style={{ flexShrink: 0, marginTop: '0.18rem' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="tech-list" style={{ marginBottom: '1.4rem' }}>
              {activeProject.tech_stack.map((tech) => (
                <span key={tech} className="chip font-mono">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {activeProject.live_url && (
                <a
                  href={activeProject.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={15} />
                  <span>Open Live Demo</span>
                </a>
              )}
              {activeProject.repo_url && (
                <a
                  href={activeProject.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <GitHubIcon size={15} />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
