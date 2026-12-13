import { Check, Copy, Database, ExternalLink, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
import schemaSql from '../../supabase/schema.sql?raw';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabase';
import type { TableSyncState } from '../types/portfolio';

interface SupabaseSetupModalProps {
  open: boolean;
  onClose: () => void;
  tableStates: Record<string, TableSyncState>;
  lastError: string | null;
  onRefresh: () => Promise<void>;
}

const STATE_BADGE: Record<TableSyncState, { label: string; color: string; bg: string }> = {
  live: { label: 'Live', color: '#6ee7b7', bg: 'rgba(16, 185, 129, 0.14)' },
  empty: { label: 'Empty (using seed fallback)', color: '#fcd34d', bg: 'rgba(245, 158, 11, 0.14)' },
  fallback: { label: 'Not created (fallback)', color: '#fda4af', bg: 'rgba(244, 63, 94, 0.14)' },
};

export function SupabaseSetupModal({
  open,
  onClose,
  tableStates,
  lastError,
  onRefresh,
}: SupabaseSetupModalProps) {
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  if (!open) return null;

  const maskedKey = `${SUPABASE_PUBLISHABLE_KEY.slice(0, 18)}...${SUPABASE_PUBLISHABLE_KEY.slice(-6)}`;

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(schemaSql);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="chip chip-accent" style={{ marginBottom: '0.5rem' }}>
              <Database size={13} />
              Supabase Integration
            </span>
            <h3 style={{ margin: 0, fontSize: '1.35rem', color: '#f8fafc' }}>
              Database Connection &amp; Schema Status
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            padding: '0.95rem',
            borderRadius: '0.75rem',
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            marginBottom: '1rem',
            fontSize: '0.84rem',
          }}
        >
          <div style={{ color: '#94a3b8', marginBottom: '0.35rem' }}>
            Project URL:{' '}
            <code className="font-mono" style={{ color: '#67e8f9' }}>
              {SUPABASE_URL}
            </code>
          </div>
          <div style={{ color: '#94a3b8' }}>
            Publishable Key:{' '}
            <code className="font-mono" style={{ color: '#cbd5e1' }}>
              {maskedKey}
            </code>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '1.15rem' }}>
          {Object.entries(tableStates).map(([table, state]) => {
            const badge = STATE_BADGE[state];
            return (
              <div
                key={table}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '0.6rem',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <code className="font-mono" style={{ fontSize: '0.84rem', color: '#e2e8f0' }}>
                  public.{table}
                </code>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    color: badge.color,
                    background: badge.bg,
                  }}
                >
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>

        {lastError && (
          <div
            style={{
              padding: '0.75rem 0.9rem',
              borderRadius: '0.65rem',
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#fcd34d',
              fontSize: '0.82rem',
              marginBottom: '1rem',
            }}
          >
            <strong>Latest Supabase notice:</strong> {lastError}
          </div>
        )}

        <p style={{ margin: '0 0 1rem', color: '#94a3b8', fontSize: '0.88rem' }}>
          To create all tables, Row Level Security policies, and seed data, copy{' '}
          <code className="font-mono">supabase/schema.sql</code> and run it in your Supabase
          Dashboard &rarr; <strong>SQL Editor</strong>, then click <strong>Re-sync</strong>.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <button type="button" className="btn-primary" onClick={handleCopySql}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? 'SQL Schema Copied!' : 'Copy SQL Schema'}</span>
          </button>

          <button type="button" className="btn-secondary" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw size={15} />
            <span>{refreshing ? 'Checking...' : 'Re-sync with Supabase'}</span>
          </button>

          <a
            href={`${SUPABASE_URL.replace('.supabase.co', '')}`}
            onClick={(e) => {
              e.preventDefault();
              window.open('https://supabase.com/dashboard/project/zzkqzsbdivhtrkjtqkck/sql/new', '_blank');
            }}
            className="btn-secondary"
          >
            <ExternalLink size={15} />
            <span>Open SQL Editor</span>
          </a>
        </div>
      </div>
    </div>
  );
}
