import type { Session } from '@supabase/supabase-js';
import { Lock, LogOut, Mail, Plus, Save, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import {
  createAchievement,
  createCertification,
  createProject,
  createResumeEntry,
  createSkill,
  deleteRow,
  fetchContactMessages,
  markMessageRead,
  upsertProfile,
} from '../services/portfolioService';
import type {
  Achievement,
  Certification,
  ContactMessage,
  Profile,
  Project,
  ResumeEntry,
  ResumeEntryType,
  Skill,
} from '../types/portfolio';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  resumeEntries: ResumeEntry[];
  onDataChanged: () => Promise<void>;
}

type AdminTab = 'profile' | 'skills' | 'projects' | 'certifications' | 'achievements' | 'resume' | 'messages';

export function AdminModal({
  open,
  onClose,
  profile,
  skills,
  projects,
  certifications,
  achievements,
  resumeEntries,
  onDataChanged,
}: AdminModalProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Profile form state (initialized per mount; key on AdminModal resets when profile updates)
  const [profileDraft, setProfileDraft] = useState<Profile>(profile);

  // Quick-add form states
  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState('Frontend');
  const [skillProficiency, setSkillProficiency] = useState(85);

  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState('Full-Stack');
  const [projSummary, setProjSummary] = useState('');
  const [projTech, setProjTech] = useState('React, TypeScript, Supabase');
  const [projRepo, setProjRepo] = useState('');
  const [projLive, setProjLive] = useState('');

  const [certTitle, setCertTitle] = useState('');
  const [certFile, setCertFile] = useState<File | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [achTitle, setAchTitle] = useState('');
  const [achOrg, setAchOrg] = useState('');
  const [achDate, setAchDate] = useState('2026-01');
  const [achCat, setAchCat] = useState('Award');
  const [achDesc, setAchDesc] = useState('');

  const [resType, setResType] = useState<ResumeEntryType>('experience');
  const [resTitle, setResTitle] = useState('');
  const [resOrg, setResOrg] = useState('');
  const [resPeriod, setResPeriod] = useState('2025 - Present');
  const [resDesc, setResDesc] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (open && session && activeTab === 'messages') {
      fetchContactMessages()
        .then(setMessages)
        .catch((err: Error) => setStatusMsg(err.message));
    }
  }, [open, session, activeTab]);

  if (!open) return null;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setStatusMsg(null);
  };

  const runAction = async (fn: () => Promise<void>, successText: string) => {
    setStatusMsg(null);
    try {
      await fn();
      await onDataChanged();
      setStatusMsg(successText);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Operation failed');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: '860px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="chip chip-accent" style={{ marginBottom: '0.45rem' }}>
              <Lock size={13} />
              Supabase Auth CMS
            </span>
            <h3 style={{ margin: 0, fontSize: '1.35rem', color: '#f8fafc' }}>
              Portfolio Content Manager
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {session && (
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}
                onClick={handleLogout}
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            )}
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close admin">
              <X size={16} />
            </button>
          </div>
        </div>

        {!session ? (
          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '0.95rem', maxWidth: '420px' }}>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.88rem' }}>
              Sign in with a Supabase Auth user (created in Supabase Dashboard &rarr; Authentication)
              to edit your portfolio and read contact messages.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="input-field"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="input-field"
            />
            {authError && (
              <div style={{ color: '#fda4af', fontSize: '0.84rem' }}>{authError}</div>
            )}
            <button type="submit" className="btn-primary" disabled={authLoading}>
              <Lock size={15} />
              <span>{authLoading ? 'Signing in...' : 'Sign In with Supabase'}</span>
            </button>
          </form>
        ) : (
          <div>
            <div className="filter-tabs" style={{ marginBottom: '1rem' }}>
              {(
                ['profile', 'skills', 'projects', 'certifications', 'achievements', 'resume', 'messages'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {statusMsg && (
              <div
                style={{
                  marginBottom: '1rem',
                  padding: '0.65rem 0.9rem',
                  borderRadius: '0.6rem',
                  background: 'rgba(34, 211, 238, 0.12)',
                  border: '1px solid rgba(34, 211, 238, 0.35)',
                  color: '#67e8f9',
                  fontSize: '0.84rem',
                }}
              >
                {statusMsg}
              </div>
            )}

            {activeTab === 'profile' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runAction(async () => {
                    let nextProfile = profileDraft;

                    if (resumeFile) {
                      if (resumeFile.type !== 'application/pdf') {
                        throw new Error('Resume must be a PDF file.');
                      }
                      if (resumeFile.size > 10 * 1024 * 1024) {
                        throw new Error('Resume file is larger than 10 MB.');
                      }

                      const safeName = resumeFile.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
                      const path = `${session?.user.id ?? 'anonymous'}/${Date.now()}-${safeName}`;
                      const { error: uploadError } = await supabase.storage
                        .from('resumes')
                        .upload(path, resumeFile, { contentType: resumeFile.type, upsert: false });
                      if (uploadError) throw uploadError;

                      const { data: urlData } = supabase.storage
                        .from('resumes')
                        .getPublicUrl(path);
                      nextProfile = { ...profileDraft, resume_url: urlData.publicUrl };
                    }

                    await upsertProfile(nextProfile);
                    setProfileDraft(nextProfile);
                    setResumeFile(null);
                    const fileInput = e.currentTarget.elements.namedItem('resumeFile') as HTMLInputElement | null;
                    if (fileInput) fileInput.value = '';
                  }, 'Profile and resume updated in Supabase.');
                }}
                style={{ display: 'grid', gap: '0.8rem' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <input
                    className="input-field"
                    value={profileDraft.full_name}
                    onChange={(e) => setProfileDraft({ ...profileDraft, full_name: e.target.value })}
                    placeholder="Full Name"
                  />
                  <input
                    className="input-field"
                    value={profileDraft.headline}
                    onChange={(e) => setProfileDraft({ ...profileDraft, headline: e.target.value })}
                    placeholder="Headline"
                  />
                </div>
                <input
                  className="input-field"
                  value={profileDraft.tagline}
                  onChange={(e) => setProfileDraft({ ...profileDraft, tagline: e.target.value })}
                  placeholder="Tagline"
                />
                <textarea
                  rows={3}
                  className="input-field"
                  value={profileDraft.about_bio}
                  onChange={(e) => setProfileDraft({ ...profileDraft, about_bio: e.target.value })}
                  placeholder="About Bio"
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <input
                    className="input-field"
                    value={profileDraft.email || ''}
                    onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                    placeholder="Email"
                  />
                  <div style={{ display: 'grid', gap: '0.35rem' }}>
                    <input
                      name="resumeFile"
                      className="input-field"
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                    />
                    {profileDraft.resume_url && (
                      <a
                        href={profileDraft.resume_url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#67e8f9', fontSize: '0.78rem' }}
                      >
                        Current resume
                      </a>
                    )}
                  </div>
                </div>
                <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
                  <Save size={15} />
                  <span>Save Profile</span>
                </button>
              </form>
            )}

            {activeTab === 'skills' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(async () => {
                      await createSkill({
                        name: skillName,
                        category: skillCategory,
                        proficiency: skillProficiency,
                        icon: null,
                        sort_order: skills.length + 1,
                      });
                      setSkillName('');
                    }, 'Skill added.');
                  }}
                  style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.6fr auto', gap: '0.6rem' }}
                >
                  <input
                    required
                    className="input-field"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    placeholder="Skill name"
                  />
                  <input
                    required
                    className="input-field"
                    value={skillCategory}
                    onChange={(e) => setSkillCategory(e.target.value)}
                    placeholder="Category"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="input-field"
                    value={skillProficiency}
                    onChange={(e) => setSkillProficiency(Number(e.target.value))}
                  />
                  <button type="submit" className="btn-primary">
                    <Plus size={15} /> Add
                  </button>
                </form>

                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  {skills.map((s) => (
                    <div
                      key={s.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.55rem 0.8rem',
                        borderRadius: '0.55rem',
                        background: 'rgba(15, 23, 42, 0.7)',
                      }}
                    >
                      <span style={{ fontSize: '0.88rem' }}>
                        {s.name} <span style={{ color: '#94a3b8' }}>({s.category} • {s.proficiency}%)</span>
                      </span>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => runAction(() => deleteRow('skills', s.id), 'Skill deleted.')}
                        aria-label={`Delete ${s.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(async () => {
                      await createProject({
                        title: projTitle,
                        slug: projTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now(),
                        category: projCategory,
                        summary: projSummary,
                        description: projSummary,
                        tech_stack: projTech.split(',').map((t) => t.trim()).filter(Boolean),
                        live_url: projLive || null,
                        repo_url: projRepo || null,
                        image_url: null,
                        featured: true,
                        highlights: [],
                        sort_order: projects.length + 1,
                      });
                      setProjTitle('');
                      setProjSummary('');
                    }, 'Project added.');
                  }}
                  style={{ display: 'grid', gap: '0.65rem' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '0.6rem' }}>
                    <input
                      required
                      className="input-field"
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      placeholder="Project title"
                    />
                    <input
                      required
                      className="input-field"
                      value={projCategory}
                      onChange={(e) => setProjCategory(e.target.value)}
                      placeholder="Category"
                    />
                  </div>
                  <input
                    required
                    className="input-field"
                    value={projSummary}
                    onChange={(e) => setProjSummary(e.target.value)}
                    placeholder="Short summary"
                  />
                  <input
                    className="input-field"
                    value={projTech}
                    onChange={(e) => setProjTech(e.target.value)}
                    placeholder="Tech stack (comma-separated)"
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.6rem' }}>
                    <input
                      className="input-field"
                      value={projLive}
                      onChange={(e) => setProjLive(e.target.value)}
                      placeholder="Live URL (optional)"
                    />
                    <input
                      className="input-field"
                      value={projRepo}
                      onChange={(e) => setProjRepo(e.target.value)}
                      placeholder="Repo URL (optional)"
                    />
                    <button type="submit" className="btn-primary">
                      <Plus size={15} /> Add
                    </button>
                  </div>
                </form>

                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.55rem 0.8rem',
                        borderRadius: '0.55rem',
                        background: 'rgba(15, 23, 42, 0.7)',
                      }}
                    >
                      <span style={{ fontSize: '0.88rem' }}>
                        {p.title} <span style={{ color: '#94a3b8' }}>({p.category})</span>
                      </span>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => runAction(() => deleteRow('projects', p.id), 'Project deleted.')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'certifications' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(async () => {
                      if (!certFile) throw new Error('Choose a certificate file.');
                      if (certFile.size > 10 * 1024 * 1024) throw new Error('File is larger than 10 MB.');
                      const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg'];
                      if (!allowedTypes.includes(certFile.type)) throw new Error('Only PDF, PNG and JPG files are allowed.');

                      const safeName = certFile.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
                      const path = `${session?.user.id ?? 'anonymous'}/${Date.now()}-${safeName}`;
                      const { error: uploadError } = await supabase.storage
                        .from('certificates')
                        .upload(path, certFile, { contentType: certFile.type, upsert: false });
                      if (uploadError) throw uploadError;

                      const { data: urlData } = supabase.storage
                        .from('certificates')
                        .getPublicUrl(path);

                      try {
                        await createCertification({
                          title: certTitle,
                          issuer: '',
                          issue_date: '',
                          expiry_date: null,
                          credential_id: null,
                          credential_url: urlData.publicUrl,
                          badge_color: '#22d3ee',
                          skills_covered: [],
                          sort_order: certifications.length + 1,
                        });
                        setCertTitle('');
                        setCertFile(null);
                        const fileInput = e.currentTarget.elements.namedItem('certificateFile') as HTMLInputElement | null;
                        if (fileInput) fileInput.value = '';
                      } catch (error) {
                        await supabase.storage.from('certificates').remove([path]);
                        throw error;
                      }
                    }, 'Certificate uploaded.');
                  }}
                  style={{ display: 'grid', gap: '0.6rem' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.6rem' }}>
                    <input required className="input-field" value={certTitle} onChange={(e) => setCertTitle(e.target.value)} placeholder="Certificate title" />
                    <input
                      name="certificateFile"
                      required
                      className="input-field"
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                      onChange={(e) => setCertFile(e.target.files?.[0] ?? null)}
                    />
                    <button type="submit" className="btn-primary"><Plus size={15} /> Upload</button>
                  </div>
                </form>

                {certifications.map((c) => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.55rem 0.8rem', borderRadius: '0.55rem', background: 'rgba(15, 23, 42, 0.7)' }}>
                    <span style={{ fontSize: '0.88rem' }}>{c.title} • {c.issuer}</span>
                    <button type="button" className="icon-btn" onClick={() => runAction(() => deleteRow('certifications', c.id), 'Certification deleted.')}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'achievements' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(async () => {
                      await createAchievement({
                        title: achTitle,
                        organization: achOrg,
                        achieved_date: achDate,
                        category: achCat,
                        description: achDesc,
                        impact_metric: null,
                        link_url: null,
                        sort_order: achievements.length + 1,
                      });
                      setAchTitle('');
                      setAchOrg('');
                      setAchDesc('');
                    }, 'Achievement added.');
                  }}
                  style={{ display: 'grid', gap: '0.6rem' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.7fr 0.7fr', gap: '0.6rem' }}>
                    <input required className="input-field" value={achTitle} onChange={(e) => setAchTitle(e.target.value)} placeholder="Achievement title" />
                    <input required className="input-field" value={achOrg} onChange={(e) => setAchOrg(e.target.value)} placeholder="Organization" />
                    <input required className="input-field" value={achDate} onChange={(e) => setAchDate(e.target.value)} placeholder="YYYY-MM" />
                    <input required className="input-field" value={achCat} onChange={(e) => setAchCat(e.target.value)} placeholder="Category" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.6rem' }}>
                    <input required className="input-field" value={achDesc} onChange={(e) => setAchDesc(e.target.value)} placeholder="Description" />
                    <button type="submit" className="btn-primary"><Plus size={15} /> Add</button>
                  </div>
                </form>

                {achievements.map((a) => (
                  <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.55rem 0.8rem', borderRadius: '0.55rem', background: 'rgba(15, 23, 42, 0.7)' }}>
                    <span style={{ fontSize: '0.88rem' }}>{a.title} • {a.organization}</span>
                    <button type="button" className="icon-btn" onClick={() => runAction(() => deleteRow('achievements', a.id), 'Achievement deleted.')}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'resume' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(async () => {
                      await createResumeEntry({
                        entry_type: resType,
                        title: resTitle,
                        organization: resOrg,
                        location: null,
                        period: resPeriod,
                        description: resDesc,
                        highlights: [],
                        sort_order: resumeEntries.length + 1,
                      });
                      setResTitle('');
                      setResOrg('');
                      setResDesc('');
                    }, 'Resume entry added.');
                  }}
                  style={{ display: 'grid', gap: '0.6rem' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '0.7fr 1fr 1fr 0.8fr', gap: '0.6rem' }}>
                    <select className="input-field" value={resType} onChange={(e) => setResType(e.target.value as ResumeEntryType)}>
                      <option value="experience">Experience</option>
                      <option value="education">Education</option>
                    </select>
                    <input required className="input-field" value={resTitle} onChange={(e) => setResTitle(e.target.value)} placeholder="Role / Degree" />
                    <input required className="input-field" value={resOrg} onChange={(e) => setResOrg(e.target.value)} placeholder="Company / University" />
                    <input required className="input-field" value={resPeriod} onChange={(e) => setResPeriod(e.target.value)} placeholder="Period" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.6rem' }}>
                    <input required className="input-field" value={resDesc} onChange={(e) => setResDesc(e.target.value)} placeholder="Summary description" />
                    <button type="submit" className="btn-primary"><Plus size={15} /> Add</button>
                  </div>
                </form>

                {resumeEntries.map((r) => (
                  <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.55rem 0.8rem', borderRadius: '0.55rem', background: 'rgba(15, 23, 42, 0.7)' }}>
                    <span style={{ fontSize: '0.88rem' }}>[{r.entry_type}] {r.title} @ {r.organization}</span>
                    <button type="button" className="icon-btn" onClick={() => runAction(() => deleteRow('resume_entries', r.id), 'Resume entry deleted.')}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'messages' && (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {messages.length === 0 ? (
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No contact messages yet.</p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        padding: '0.9rem',
                        borderRadius: '0.7rem',
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid rgba(148, 163, 184, 0.16)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <div>
                          <strong style={{ color: '#f8fafc' }}>{msg.subject}</strong>
                          <div style={{ fontSize: '0.8rem', color: '#67e8f9' }}>
                            <Mail size={12} style={{ display: 'inline', marginRight: '0.3rem' }} />
                            {msg.sender_name} ({msg.sender_email})
                          </div>
                        </div>
                        {msg.status === 'unread' && (
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ padding: '0.28rem 0.65rem', fontSize: '0.75rem' }}
                            onClick={async () => {
                              await markMessageRead(msg.id);
                              setMessages((prev) =>
                                prev.map((m) => (m.id === msg.id ? { ...m, status: 'read' } : m)),
                              );
                            }}
                          >
                            Mark Read
                          </button>
                        )}
                      </div>
                      <p style={{ margin: '0.55rem 0 0', color: '#cbd5e1', fontSize: '0.88rem' }}>
                        {msg.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
