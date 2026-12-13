import { supabase } from '../lib/supabase';
import {
  FALLBACK_ACHIEVEMENTS,
  FALLBACK_CERTIFICATIONS,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_RESUME_ENTRIES,
  FALLBACK_SKILLS,
} from '../data/fallbackData';
import type {
  Achievement,
  Certification,
  ContactMessage,
  ContactMessageInput,
  PortfolioDataState,
  Profile,
  Project,
  ResumeEntry,
  Skill,
  TableSyncState,
} from '../types/portfolio';

async function fetchCollection<T>(
  table: string,
  fallback: T[],
  orderColumn = 'sort_order',
): Promise<{ data: T[]; state: TableSyncState; error: string | null }> {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .order(orderColumn, { ascending: true });

  if (error) {
    return { data: fallback, state: 'fallback', error: error.message };
  }
  if (!data || data.length === 0) {
    return { data: fallback, state: 'empty', error: null };
  }
  return { data: data as T[], state: 'live', error: null };
}

export async function fetchPortfolioData(): Promise<PortfolioDataState> {
  const [profileRes, skillsRes, certsRes, achRes, projRes, resumeRes] =
    await Promise.all([
      supabase.from('profile').select('*').limit(1).maybeSingle(),
      fetchCollection<Skill>('skills', FALLBACK_SKILLS),
      fetchCollection<Certification>('certifications', FALLBACK_CERTIFICATIONS),
      fetchCollection<Achievement>('achievements', FALLBACK_ACHIEVEMENTS),
      fetchCollection<Project>('projects', FALLBACK_PROJECTS),
      fetchCollection<ResumeEntry>('resume_entries', FALLBACK_RESUME_ENTRIES),
    ]);

  let profileState: TableSyncState = 'live';
  let profileData: Profile = FALLBACK_PROFILE;
  let profileError: string | null = null;

  if (profileRes.error) {
    profileState = 'fallback';
    profileError = profileRes.error.message;
  } else if (!profileRes.data) {
    profileState = 'empty';
  } else {
    profileData = profileRes.data as Profile;
  }

  const firstError =
    profileError ||
    skillsRes.error ||
    certsRes.error ||
    achRes.error ||
    projRes.error ||
    resumeRes.error;

  return {
    profile: profileData,
    skills: skillsRes.data,
    certifications: certsRes.data,
    achievements: achRes.data,
    projects: projRes.data,
    resumeEntries: resumeRes.data,
    tableStates: {
      profile: profileState,
      skills: skillsRes.state,
      certifications: certsRes.state,
      achievements: achRes.state,
      projects: projRes.state,
      resume_entries: resumeRes.state,
    },
    lastError: firstError,
  };
}

export async function submitContactMessage(
  payload: ContactMessageInput,
): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from('contact_messages').insert([
    {
      sender_name: payload.sender_name.trim(),
      sender_email: payload.sender_email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      status: 'unread',
    },
  ]);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

// ============================================================================
// Authenticated Admin CRUD helpers
// ============================================================================

export async function upsertProfile(profile: Partial<Profile> & { id?: string }) {
  if (profile.id && profile.id !== 'default-profile') {
    const { data, error } = await supabase
      .from('profile')
      .update({ ...profile, updated_at: new Date().toISOString() })
      .eq('id', profile.id)
      .select()
      .single();
    if (error) throw error;
    return data as Profile;
  }

  const { id: _ignored, ...insertPayload } = profile;
  const { data, error } = await supabase
    .from('profile')
    .insert([insertPayload])
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function createSkill(skill: Omit<Skill, 'id'>) {
  const { data, error } = await supabase
    .from('skills')
    .insert([skill])
    .select()
    .single();
  if (error) throw error;
  return data as Skill;
}

export async function deleteRow(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
}

export async function createProject(project: Omit<Project, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()
    .single();
  if (error) throw error;
  return data as Project;
}

export async function createCertification(cert: Omit<Certification, 'id'>) {
  const { data, error } = await supabase
    .from('certifications')
    .insert([cert])
    .select()
    .single();
  if (error) throw error;
  return data as Certification;
}

export async function createAchievement(achievement: Omit<Achievement, 'id'>) {
  const { data, error } = await supabase
    .from('achievements')
    .insert([achievement])
    .select()
    .single();
  if (error) throw error;
  return data as Achievement;
}

export async function createResumeEntry(entry: Omit<ResumeEntry, 'id'>) {
  const { data, error } = await supabase
    .from('resume_entries')
    .insert([entry])
    .select()
    .single();
  if (error) throw error;
  return data as ResumeEntry;
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as ContactMessage[];
}

export async function markMessageRead(id: string) {
  const { error } = await supabase
    .from('contact_messages')
    .update({ status: 'read' })
    .eq('id', id);
  if (error) throw error;
}
