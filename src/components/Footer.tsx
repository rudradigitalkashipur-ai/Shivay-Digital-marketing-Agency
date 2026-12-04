import React from 'react';
import { SERVICES_DATA, pickText } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageId } from '../types/agency';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  t: TranslationBundle;
  lang: LanguageCode;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, t, lang }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B101B] pb-20 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.brand.fullName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.brand.akaName} · {t.brand.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.pagesHeading}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {(
                [
                  { id: 'home' as PageId, label: t.nav.home },
                  { id: 'about' as PageId, label: t.nav.about },
                  { id: 'services' as PageId, label: t.nav.services },
                  { id: 'portfolio' as PageId, label: t.nav.portfolio },
                  { id: 'gallery' as PageId, label: t.nav.gallery },
                  { id: 'contact' as PageId, label: t.nav.contact },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors text-left"
                  >
                    {pickText(service.title, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                {t.footer.legalHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors text-left"
                  >
                    {t.nav.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors text-left"
                  >
                    {t.nav.terms}
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {t.footer.contactHeading}
              </p>
              <p>shivay1021@gmail.com</p>
              <p className="tabular-nums">WhatsApp: +91 7302451931</p>
              <p className="tabular-nums">Business A/C: +91 9259638078</p>
              <p className="leading-relaxed">
                अनुज विश्नोई, C/O Yash Cloth House, Vaishali Colony, Sugar Factory Rd, Kashipur 244713
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Vaishali+Colony+Sugar+Factory+Road+Kashipur+Uttarakhand+244713"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-blue-700 dark:text-blue-400 hover:underline font-medium"
              >
                Google Maps · Yash Cloth House
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.deployNote}</p>
        </div>
      </div>
    </footer>
  );
};
