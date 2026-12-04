import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA, pickText } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, ServiceCategoryId } from '../types/agency';
import { ChatbotDemo } from '../components/ChatbotDemo';
import { BlogSection } from '../components/BlogSection';

interface ServicesPageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  t,
  lang,
  onOpenAudit,
}) => {
  const starterLabel =
    lang === 'hi'
      ? 'शुरुआती पैकेज ₹499 से ₹4,999 INR'
      : lang === 'hinglish'
      ? 'Packages ₹499 se ₹4,999 INR tak'
      : 'Packages from ₹499 to ₹4,999 INR';

  return (
    <div>
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
              {t.brand.fullName} · {starterLabel}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.servicesPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.servicesPage.lead}
            </p>
          </div>

          {/* Transparent INR Pricing Tier Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'hi'
                    ? 'स्टार्टर और क्विक सेटअप (एक बार / टास्क आधारित)'
                    : lang === 'hinglish'
                    ? 'Starter & Quick Setup (Single Task / Basic Setup)'
                    : 'Starter & Quick Setup (Single Deliverable / Setup)'}
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                  ₹499 <span className="text-sm font-normal text-slate-500">INR</span>
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'hi'
                    ? 'गूगल बिज़नेस / व्हाट्सएप सेटअप, पोस्टर स्क्रिप्ट, बेसिक SEO ऑडिट या सिंगल लोगो/टेम्पलेट।'
                    : lang === 'hinglish'
                    ? 'Google Business / WhatsApp Business setup, poster script, basic SEO audit ya single logo/template.'
                    : 'Google Business or WhatsApp Business setup, basic on-page SEO check, or starter creative asset.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAudit('seo')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {t.nav.freeAudit}
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-blue-200 dark:border-blue-900 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {lang === 'hi'
                    ? 'फुल ग्रोथ और ऑटोमेशन प्लान (मासिक / पूर्ण प्रोजेक्ट)'
                    : lang === 'hinglish'
                    ? 'Full Growth & Automation Suite (Monthly / Complete System)'
                    : 'Full Growth & Automation Suite (Monthly / Complete System)'}
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                  ₹4,999 <span className="text-sm font-normal text-slate-500">INR</span>
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'hi'
                    ? 'मासिक रील्स कैलेंडर, वेबसाइट/ई-कॉमर्स बिल्ड, व्हाट्सएप चैटबॉट और पूर्ण रिपोर्टिंग।'
                    : lang === 'hinglish'
                    ? 'Monthly Reels calendar, custom website/ecommerce build, WhatsApp chatbot aur full reporting.'
                    : 'Monthly Reels & content calendar, website or web app launch, WhatsApp chatbot, and monthly reports.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAudit('automation')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {t.hero.primaryCta}
              </button>
            </div>
          </div>

          {/* All 5 Detailed Service Pillars */}
          <div className="mt-12 space-y-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-base font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                          {service.number}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {pickText(service.title, lang)}
                        </h2>
                      </div>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickText(service.subtitle, lang)}
                      </p>
                      <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {pickText(service.outcome, lang)}
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onOpenAudit(service.id)}
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{t.servicesPage.requestProposal}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 pt-5 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">
                      {t.servicesPage.deliverablesHeading}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverables[lang].map((deliverable, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                        >
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span>{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Personal & Business Chatbot Preview */}
          <div className="mt-12">
            <ChatbotDemo t={t} lang={lang} onOpenAudit={() => onOpenAudit('automation')} />
          </div>
        </div>
      </section>

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
