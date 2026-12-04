import React from 'react';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageId, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  t: TranslationBundle;
  lang: LanguageCode;
  onNavigate: (page: PageId) => void;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  mode,
  t,
  lang,
  onNavigate,
  onOpenAudit,
}) => {
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle;
  const updated = isPrivacy ? t.legal.privacyUpdated : t.legal.termsUpdated;
  const sections = isPrivacy ? t.legal.privacySections : t.legal.termsSections;

  return (
    <div>
      <section className="pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                isPrivacy
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.nav.privacy}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                !isPrivacy
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.nav.terms}
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {updated}
            </p>

            <div className="mt-8 space-y-6">
              {sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="pt-5 border-t border-slate-100 dark:border-slate-800 first:pt-0 first:border-t-0"
                >
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {sec.heading}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
