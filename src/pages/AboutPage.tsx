import React from 'react';
import { AGENCY_IMAGES } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageId, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface AboutPageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onNavigate: (page: PageId) => void;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  t,
  lang,
  onNavigate,
  onOpenAudit,
}) => {
  return (
    <div>
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
              {t.brand.fullName} · {t.brand.akaName}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.about.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.about.lead}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <img
                  src={AGENCY_IMAGES.teamStrategy}
                  alt={t.brand.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.about.storyHeading}
              </h2>
              {t.about.storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {t.about.dualIdentityTitle}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.about.dualIdentityText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-14 bg-white dark:bg-[#0D1322] border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
            {t.about.processTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.processSteps.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-slate-900"
              >
                <p className="font-mono text-lg font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {step.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Commitments */}
      <section className="py-14 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.about.valuesTitle}
            </h2>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
              >
                {t.nav.freeAudit}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-semibold"
              >
                {t.nav.services}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.values.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
