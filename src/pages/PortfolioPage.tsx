import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  SERVICES_DATA,
  pickText,
} from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface PortfolioPageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  t,
  lang,
  onOpenAudit,
}) => {
  const [filter, setFilter] = useState<'all' | ServiceCategoryId>('all');

  const visibleProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
              {t.brand.fullName} · {t.brand.akaName}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.portfolioPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.portfolioPage.lead}
            </p>
          </div>

          {/* Interactive Service Category Filter */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                filter === 'all'
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {t.portfolioPage.filterAll}
            </button>

            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setFilter(service.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  filter === service.id
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {pickText(service.title, lang)}
              </button>
            ))}
          </div>

          {/* Case Study Grid */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
              >
                {project.imageUrl ? (
                  <div className="aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={pickText(project.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="p-6 pb-0 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/70 dark:bg-slate-950/40">
                    <div className="py-4">
                      <p className="font-mono text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                        {project.metricValue}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {pickText(project.metricLabel, lang)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{pickText(project.clientType, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(project.secondaryMetric, lang)}</span>
                    </div>

                    <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                      {pickText(project.title, lang)}
                    </h2>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed">
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {t.portfolioPage.problemLabel}:{' '}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {pickText(project.problem, lang)}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {t.portfolioPage.solutionLabel}:{' '}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {pickText(project.solution, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        {t.portfolioPage.deliverablesLabel}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                        {project.deliverables[lang].map((item, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    {project.imageUrl && (
                      <div>
                        <p className="font-mono text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                          {project.metricValue}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {pickText(project.metricLabel, lang)}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenAudit(project.category)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.portfolioPage.ctaProposal}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
