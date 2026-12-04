import React, { useState } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { SEO_BLOGS, pickText } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { BlogArticle, LanguageCode, ServiceCategoryId } from '../types/agency';

interface BlogSectionProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: (service?: ServiceCategoryId) => void;
  compact?: boolean;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  t,
  lang,
  onOpenAudit,
  compact = false,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <section className="py-14 lg:py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.home.blogTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.home.blogSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEO_BLOGS.map((article) => (
            <article
              key={article.id}
              className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              {!compact && (
                <div className="aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {article.imageUrl ? (
                    <img
                      src={article.imageUrl}
                      alt={pickText(article.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <BookOpen className="w-8 h-8" />
                    </div>
                  )}
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{pickText(article.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickText(article.readTime, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickText(article.date, lang)}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {pickText(article.title, lang)}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {pickText(article.excerpt, lang)}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 min-h-[40px]"
                  >
                    <span>{t.home.readArticle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{pickText(selectedArticle.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickText(selectedArticle.readTime, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickText(selectedArticle.date, lang)}</span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {pickText(selectedArticle.title, lang)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={t.common.close}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedArticle.imageUrl && (
              <div className="mt-5 aspect-16/9 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={selectedArticle.imageUrl}
                  alt={pickText(selectedArticle.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedArticle.body[lang].map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const svc = selectedArticle.relatedService;
                  setSelectedArticle(null);
                  onOpenAudit(svc);
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold"
              >
                {t.nav.freeAudit}
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
