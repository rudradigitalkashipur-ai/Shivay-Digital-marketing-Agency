import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  AGENCY_IMAGES,
  PORTFOLIO_PROJECTS,
  SERVICES_DATA,
  pickText,
} from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageId, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface HomePageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onNavigate: (page: PageId) => void;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  t,
  lang,
  onNavigate,
  onOpenAudit,
}) => {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);
  const waHref = `https://wa.me/917302451931?text=${encodeURIComponent(
    t.whatsappFloat.prefillMessage
  )}`;

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
                {t.hero.kicker}
              </p>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] max-w-2xl">
                {t.hero.headline}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {t.hero.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAudit('social')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[48px] px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-sm sm:text-base font-semibold whitespace-nowrap transition-colors cursor-pointer"
                >
                  {t.hero.secondaryCta}
                </button>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.hero.whatsappCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img
                  src={AGENCY_IMAGES.heroStudio}
                  alt={t.brand.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
            {t.hero.proofMetrics.map((metric, idx) => (
              <div key={idx} className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Integrated Service Pillars (Asymmetric Bento Grid) */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#0D1322] border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t.home.servicesTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {SERVICES_DATA.map((service, index) => {
              const spanClass =
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <div
                  key={service.id}
                  className={`${spanClass} bg-[#FAFAFA] dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-sm font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                        {service.number}
                      </span>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {pickText(service.title, lang)}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pickText(service.subtitle, lang)}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.deliverables[lang].slice(0, 4).map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline min-h-[40px]"
                    >
                      {t.common.exploreService}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAudit(service.id)}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white min-h-[40px]"
                    >
                      {t.nav.freeAudit}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Portfolio Case Studies */}
      <section className="py-14 lg:py-20 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t.home.portfolioTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.home.portfolioSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.viewFullPortfolio}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
              >
                {project.imageUrl && (
                  <div className="aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={pickText(project.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {pickText(project.clientType, lang)}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {pickText(project.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pickText(project.solution, lang)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                        {project.metricValue}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {pickText(project.metricLabel, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Banner for Free Audit */}
      <section className="py-12 lg:py-16 border-t border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.home.auditBannerTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.home.auditBannerText}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAudit('automation')}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm sm:text-base font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              {t.hero.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 text-white text-sm sm:text-base font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              {t.hero.secondaryCta}
            </button>
          </div>
        </div>
      </section>

      {/* SEO & Growth Playbooks */}
      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} />
    </div>
  );
};
