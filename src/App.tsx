/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { FreeAuditModal } from './components/FreeAuditModal';
import { Navbar } from './components/Navbar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { TRANSLATIONS } from './i18n/translations';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  LanguageCode,
  LanguageMode,
  PageId,
  ServiceCategoryId,
} from './types/agency';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'portfolio',
  'gallery',
  'contact',
  'privacy',
  'terms',
];

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const clean = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(clean) ? clean : 'home';
}

function detectSystemLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const lang = (navigator.language || '').toLowerCase();
  if (lang.startsWith('hi')) return 'hi';
  return 'en';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHashPage());
  const [languageMode, setLanguageMode] = useState<LanguageMode>(() => {
    if (typeof window === 'undefined') return 'auto';
    const saved = window.localStorage.getItem('shivay_lang_mode') as LanguageMode | null;
    return saved && ['auto', 'en', 'hi', 'hinglish'].includes(saved) ? saved : 'auto';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('shivay_theme') === 'dark';
  });
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditInitialService, setAuditInitialService] = useState<
    ServiceCategoryId | undefined
  >(undefined);

  const activeLanguage: LanguageCode =
    languageMode === 'auto' ? detectSystemLanguage() : languageMode;
  const t = TRANSLATIONS[activeLanguage];

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('shivay_theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('shivay_theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem('shivay_lang_mode', languageMode);
    document.documentElement.lang = activeLanguage === 'hi' ? 'hi' : 'en';
  }, [languageMode, activeLanguage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAudit = (service?: ServiceCategoryId) => {
    setAuditInitialService(service);
    setAuditModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900 dark:bg-[#090D16] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        languageMode={languageMode}
        activeLanguage={activeLanguage}
        onChangeLanguage={setLanguageMode}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onOpenAudit={() => handleOpenAudit('social')}
        t={t}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            t={t}
            lang={activeLanguage}
            onNavigate={handleNavigate}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            t={t}
            lang={activeLanguage}
            onNavigate={handleNavigate}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            t={t}
            lang={activeLanguage}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            t={t}
            lang={activeLanguage}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {currentPage === 'gallery' && (
          <GalleryPage
            t={t}
            lang={activeLanguage}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            t={t}
            lang={activeLanguage}
            onOpenAudit={handleOpenAudit}
          />
        )}
        {(currentPage === 'privacy' || currentPage === 'terms') && (
          <LegalPage
            mode={currentPage}
            t={t}
            lang={activeLanguage}
            onNavigate={handleNavigate}
            onOpenAudit={handleOpenAudit}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} t={t} lang={activeLanguage} />

      <WhatsAppFloat t={t} />

      <FreeAuditModal
        isOpen={auditModalOpen}
        initialService={auditInitialService}
        onClose={() => setAuditModalOpen(false)}
        t={t}
        lang={activeLanguage}
      />
    </div>
  );
}
