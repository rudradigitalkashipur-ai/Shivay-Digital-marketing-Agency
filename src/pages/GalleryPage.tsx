import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, pickText } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { GalleryItem, LanguageCode, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface GalleryPageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

type GalleryFilter = 'all' | 'brand' | 'social' | 'web' | 'studio';

export const GalleryPage: React.FC<GalleryPageProps> = ({
  t,
  lang,
  onOpenAudit,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
              {t.brand.fullName} · {t.brand.akaName}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.galleryPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.galleryPage.lead}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all' as GalleryFilter, label: t.galleryPage.filters.all },
                { id: 'brand' as GalleryFilter, label: t.galleryPage.filters.brand },
                { id: 'social' as GalleryFilter, label: t.galleryPage.filters.social },
                { id: 'web' as GalleryFilter, label: t.galleryPage.filters.web },
                { id: 'studio' as GalleryFilter, label: t.galleryPage.filters.studio },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  filter === btn.id
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group relative aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={pickText(item.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-slate-950 text-white">
                      <p className="font-mono text-xs text-slate-400">
                        {pickText(item.formatLabel, lang)}
                      </p>
                      <div className="grid grid-cols-5 gap-2 h-16">
                        {(item.palette ?? []).map((hex) => (
                          <div
                            key={hex}
                            className="rounded-lg border border-white/15 flex items-end p-1.5"
                            style={{ backgroundColor: hex }}
                          >
                            <span className="font-mono text-[9px] bg-black/50 text-white px-1 rounded">
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-slate-950/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {pickText(item.formatLabel, lang)}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {pickText(item.title, lang)}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickText(item.caption, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {pickText(selectedItem.formatLabel, lang)}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {pickText(selectedItem.title, lang)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={t.galleryPage.closePreview}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedItem.imageUrl ? (
              <div className="aspect-16/10 bg-slate-100 dark:bg-slate-950">
                <img
                  src={selectedItem.imageUrl}
                  alt={pickText(selectedItem.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="p-8 bg-slate-950 text-white grid grid-cols-5 gap-3 h-56">
                {(selectedItem.palette ?? []).map((hex) => (
                  <div
                    key={hex}
                    className="rounded-xl border border-white/15 flex items-end p-3"
                    style={{ backgroundColor: hex }}
                  >
                    <span className="font-mono text-xs bg-black/60 text-white px-2 py-0.5 rounded">
                      {hex}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {pickText(selectedItem.caption, lang)}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 shrink-0"
              >
                {t.galleryPage.closePreview}
              </button>
            </div>
          </div>
        </div>
      )}

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
