export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  tagline: string;
  about_bio: string;
  about_extended: string | null;
  location: string | null;
  email: string | null;
  phone: string | null;
  availability: string | null;
  avatar_url: string | null;
  resume_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  website_url: string | null;
  instagram_url?: string | null;
  whatsapp_url?: string | null;
  years_experience: number;
  projects_completed: number;
  certifications_count: number;
  updated_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string | null;
  sort_order: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  expiry_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
  badge_color: string | null;
  skills_covered: string[];
  sort_order: number;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  achieved_date: string;
  category: string;
  description: string;
  impact_metric: string | null;
  link_url: string | null;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  tech_stack: string[];
  live_url: string | null;
  repo_url: string | null;
  image_url: string | null;
  featured: boolean;
  highlights: string[];
  sort_order: number;
  created_at?: string;
}

export type ResumeEntryType = 'experience' | 'education';

export interface ResumeEntry {
  id: string;
  entry_type: ResumeEntryType;
  title: string;
  organization: string;
  location: string | null;
  period: string;
  description: string;
  highlights: string[];
  sort_order: number;
}

export interface OfferLetter {
  id: string;
  title: string;
  company: string;
  role: string;
  issue_date: string;
  file_url: string | null;
  sort_order: number;
}

export interface ContactMessageInput {
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
}

export interface ContactMessage extends ContactMessageInput {
  id: string;
  status: string;
  created_at: string;
}

export type TableSyncState = 'live' | 'fallback' | 'empty';

export interface PortfolioDataState {
  profile: Profile;
  skills: Skill[];
  certifications: Certification[];
  achievements: Achievement[];
  projects: Project[];
  resumeEntries: ResumeEntry[];
  tableStates: {
    profile: TableSyncState;
    skills: TableSyncState;
    certifications: TableSyncState;
    achievements: TableSyncState;
    projects: TableSyncState;
    resume_entries: TableSyncState;
  };
  lastError: string | null;
}
