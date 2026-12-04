import React, { useState } from 'react';
import {
  Briefcase,
  Home,
  Images,
  Info,
  Layers,
  Menu,
  Moon,
  Phone,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, LanguageMode, PageId } from '../types/agency';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  languageMode: LanguageMode;
  activeLanguage: LanguageCode;
  onChangeLanguage: (mode: LanguageMode) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenAudit: () => void;
  t: TranslationBundle;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  languageMode,
  activeLanguage,
  onChangeLanguage,
  isDark,
  onToggleDark,
  onOpenAudit,
  t,
}) => {
  const [moreDrawerOpen, setMoreDrawerOpen] = useState(false);

  const navLinks: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMoreDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 lg:h-16 bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-md"
          >
            <BrandLogo className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              {t.brand.shortName}
            </span>
          </button>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navLinks.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                    active
                      ? 'border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-400 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Dark Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="flex items-center bg-slate-100 dark:bg-slate-800/90 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700"
              role="group"
              aria-label="Language selector"
            >
              {(
                [
                  { mode: 'auto' as LanguageMode, label: t.nav.langAuto },
                  { mode: 'en' as LanguageMode, label: 'EN' },
                  { mode: 'hi' as LanguageMode, label: 'हिं' },
                  { mode: 'hinglish' as LanguageMode, label: 'Hinglish' },
                ] as const
              ).map((item) => {
                const isSelected = languageMode === item.mode;
                return (
                  <button
                    key={item.mode}
                    type="button"
                    onClick={() => onChangeLanguage(item.mode)}
                    title={
                      item.mode === 'auto'
                        ? `${t.nav.langAuto} (${activeLanguage.toUpperCase()})`
                        : item.label
                    }
                    className={`px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors min-h-[30px] sm:min-h-[32px] ${
                      isSelected
                        ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? t.nav.lightMode : t.nav.darkMode}
              title={isDark ? t.nav.lightMode : t.nav.darkMode}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenAudit}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {t.nav.freeAudit}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Android Bottom Thumb Navigation Bar (Compact 56px to stay well below 15% cap) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center"
      >
        {(
          [
            { id: 'home' as PageId, label: t.nav.home, icon: Home },
            { id: 'services' as PageId, label: t.nav.services, icon: Layers },
            { id: 'portfolio' as PageId, label: t.nav.portfolio, icon: Briefcase },
            { id: 'contact' as PageId, label: t.nav.contact, icon: Phone },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleNavClick(tab.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                active
                  ? 'text-blue-700 dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] leading-none truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreDrawerOpen((prev) => !prev)}
          className={`h-full flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
            ['about', 'gallery', 'privacy', 'terms'].includes(currentPage) || moreDrawerOpen
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          {moreDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          <span className="text-[10px] leading-none truncate max-w-full">{t.nav.more}</span>
        </button>
      </nav>

      {/* Mobile More Sheet for About, Gallery, Free Audit & Legal Pages */}
      {moreDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setMoreDrawerOpen(false)}
        >
          <div
            className="w-full bg-white dark:bg-slate-900 rounded-t-3xl border-t border-slate-200 dark:border-slate-800 p-5 pb-8 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-2" />
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {t.brand.fullName}
              </span>
              <button
                type="button"
                onClick={() => setMoreDrawerOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 dark:text-slate-400"
                aria-label={t.common.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('about')}
                className="min-h-[48px] flex items-center gap-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
              >
                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="truncate">{t.nav.about}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('gallery')}
                className="min-h-[48px] flex items-center gap-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
              >
                <Images className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="truncate">{t.nav.gallery}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('privacy')}
                className="min-h-[48px] flex items-center gap-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
              >
                <Shield className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                <span className="truncate">{t.nav.privacy}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('terms')}
                className="min-h-[48px] flex items-center gap-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
              >
                <Shield className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                <span className="truncate">{t.nav.terms}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMoreDrawerOpen(false);
                onOpenAudit();
              }}
              className="w-full min-h-[48px] rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center"
            >
              {t.nav.freeAudit}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
