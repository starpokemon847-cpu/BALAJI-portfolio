import { Check, Copy, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { submitContactMessage } from '../services/portfolioService';
import type { Profile } from '../types/portfolio';

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!senderName.trim() || !senderEmail.trim() || !subject.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    setSubmitting(true);
    const result = await submitContactMessage({
      sender_name: senderName,
      sender_email: senderEmail,
      subject,
      message,
    });
    setSubmitting(false);

    if (result.ok) {
      setFeedback({
        type: 'success',
        text: 'Message sent! Thank you for reaching out — I will reply soon.',
      });
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } else {
      setFeedback({
        type: 'error',
        text: `Could not submit to Supabase (${result.error}). Ensure supabase/schema.sql has been executed in your Supabase SQL Editor.`,
      });
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">
          <MessageSquare size={14} />
          <span>07 / Contact</span>
        </span>
        <h2 className="section-title">Let&apos;s Build Something Together</h2>
        <p className="section-subtitle">
          Have a role, project, or collaboration in mind? Send a message directly to my inbox.
        </p>

        <div className="contact-grid">
          <div className="glass-card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#f8fafc' }}>
              Direct Channels
            </h3>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.92rem' }}>
              Feel free to reach out via email, phone, or the contact form.
            </p>

            {profile.email && (
              <div
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(7, 11, 20, 0.55)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <Mail size={18} color="#22d3ee" />
                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Email</div>
                    <div style={{ fontSize: '0.92rem', color: '#f8fafc' }}>{profile.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                </button>
              </div>
            )}

            {profile.phone && (
              <div
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(7, 11, 20, 0.55)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                }}
              >
                <Phone size={18} color="#22d3ee" />
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Phone</div>
                  <div style={{ fontSize: '0.92rem', color: '#f8fafc' }}>{profile.phone}</div>
                </div>
              </div>
            )}

            {profile.location && (
              <div
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(7, 11, 20, 0.55)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.7rem',
                }}
              >
                <MapPin size={18} color="#22d3ee" />
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>Location</div>
                  <div style={{ fontSize: '0.92rem', color: '#f8fafc' }}>{profile.location}</div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="glass-card card-pad" noValidate>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.9rem' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="input-field"
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="input-field"
                  />
                </label>
              </div>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
                <span>Subject</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineering Opportunity / Project Inquiry"
                  className="input-field"
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
                <span>Message</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, timeline, or role..."
                  className="input-field"
                  style={{ resize: 'vertical' }}
                />
              </label>

              {feedback && (
                <div
                  role="status"
                  style={{
                    padding: '0.75rem 0.95rem',
                    borderRadius: '0.65rem',
                    fontSize: '0.86rem',
                    border:
                      feedback.type === 'success'
                        ? '1px solid rgba(52, 211, 153, 0.45)'
                        : '1px solid rgba(251, 113, 133, 0.45)',
                    background:
                      feedback.type === 'success'
                        ? 'rgba(16, 185, 129, 0.12)'
                        : 'rgba(244, 63, 94, 0.12)',
                    color: feedback.type === 'success' ? '#6ee7b7' : '#fda4af',
                  }}
                >
                  {feedback.text}
                </div>
              )}

              <button type="submit" className="btn-primary" disabled={submitting}>
                <Send size={15} />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
