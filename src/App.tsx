import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AdminModal } from './components/AdminModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfferLettersSection } from './components/OfferLettersSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RainbowCursor } from './components/RainbowCursor';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { SupabaseSetupModal } from './components/SupabaseSetupModal';
import { NAV_ITEMS } from './data/navigation';
import {
  FALLBACK_ACHIEVEMENTS,
  FALLBACK_CERTIFICATIONS,
  FALLBACK_OFFER_LETTERS,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_RESUME_ENTRIES,
  FALLBACK_SKILLS,
} from './data/fallbackData';
import { supabase } from './lib/supabase';
import { fetchPortfolioData } from './services/portfolioService';
import type { PortfolioDataState } from './types/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

const INITIAL_STATE: PortfolioDataState = {
  profile: FALLBACK_PROFILE,
  skills: FALLBACK_SKILLS,
  certifications: FALLBACK_CERTIFICATIONS,
  achievements: FALLBACK_ACHIEVEMENTS,
  projects: FALLBACK_PROJECTS,
  resumeEntries: FALLBACK_RESUME_ENTRIES,
  tableStates: {
    profile: 'fallback',
    skills: 'fallback',
    certifications: 'fallback',
    achievements: 'fallback',
    projects: 'fallback',
    resume_entries: 'fallback',
  },
  lastError: null,
};

export function App() {
  const [data, setData] = useState<PortfolioDataState>(INITIAL_STATE);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [setupModalOpen, setSetupModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const loadPortfolio = useCallback(async () => {
    const next = await fetchPortfolioData();
    setData(next);
  }, []);

  useEffect(() => {
    let active = true;
    fetchPortfolioData().then((next) => {
      if (active) setData(next);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const channel = supabase
      .channel('portfolio-live-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public' },
        () => {
          loadPortfolio();
        },
      )
      .subscribe();

    const handleFocus = () => {
      loadPortfolio();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadPortfolio();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      supabase.removeChannel(channel);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [loadPortfolio]);

  useEffect(() => {
    document.title = `${data.profile.full_name} | ${data.profile.headline}`;
  }, [data.profile.full_name, data.profile.headline]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-bg">
      <RainbowCursor />
      <div className="grid-overlay" aria-hidden="true" />

      <Navbar
        brandName={data.profile.full_name}
        activeSection={activeSection}
      />

      <main>
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <CertificationsSection certifications={data.certifications} />
        <AchievementsSection achievements={data.achievements} />
        <ResumeSection profile={data.profile} entries={data.resumeEntries} />
        <OfferLettersSection offerLetters={FALLBACK_OFFER_LETTERS} />
        <ContactSection profile={data.profile} />
      </main>

      <footer className="site-footer no-print">
        <div
          className="container-shell"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.84rem',
            color: '#94a3b8',
          }}
        >
          <span>
            &copy; {CURRENT_YEAR} {data.profile.full_name}. All rights reserved.
          </span>
        </div>
      </footer>

      <SupabaseSetupModal
        open={setupModalOpen}
        onClose={() => setSetupModalOpen(false)}
        tableStates={data.tableStates}
        lastError={data.lastError}
        onRefresh={loadPortfolio}
      />

      <AdminModal
        key={data.profile.id + (data.profile.updated_at || '')}
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        profile={data.profile}
        skills={data.skills}
        projects={data.projects}
        certifications={data.certifications}
        achievements={data.achievements}
        resumeEntries={data.resumeEntries}
        onDataChanged={loadPortfolio}
      />
    </div>
  );
}

export default App;
