import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICES_DATA, pickText } from '../data/agencyData';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, ServiceCategoryId } from '../types/agency';
import { BlogSection } from '../components/BlogSection';

interface ContactPageProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: (service?: ServiceCategoryId) => void;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Vaishali+Colony+Sugar+Factory+Road+Kashipur+Uttarakhand+244713';

export const ContactPage: React.FC<ContactPageProps> = ({
  t,
  lang,
  onOpenAudit,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceCategoryId>('social');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const waHref = `https://wa.me/917302451931?text=${encodeURIComponent(
    t.whatsappFloat.prefillMessage
  )}`;
  const waBusinessHref = `https://wa.me/919259638078?text=${encodeURIComponent(
    t.whatsappFloat.prefillMessage
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneDigits = phone.replace(/\D/g, '');
    if (!name.trim() || !emailValid || phoneDigits.length < 7) {
      setError(t.auditForm.validationError);
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
              {t.brand.fullName} · {t.brand.akaName}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.contactPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.contactPage.lead}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Direct Contact Form */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {t.contactPage.formTitle}
              </h2>

              {sent ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {t.contactPage.successTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {t.contactPage.successText}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                  >
                    {t.contactPage.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {t.contactPage.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contactPage.namePlaceholder}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {t.contactPage.phoneLabel} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contactPage.phonePlaceholder}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {t.contactPage.emailLabel} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactPage.emailPlaceholder}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {t.contactPage.serviceLabel}
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value as ServiceCategoryId)}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
                      >
                        {SERVICES_DATA.map((item) => (
                          <option key={item.id} value={item.id}>
                            {pickText(item.title, lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t.contactPage.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contactPage.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold cursor-pointer"
                    >
                      {t.contactPage.submitBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAudit(service)}
                      className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {t.nav.freeAudit}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Agency Contact Info + Google Maps Link */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {t.contactPage.directTitle}
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.contactPage.emailLabelDirect}
                      </p>
                      <a
                        href="mailto:shivay1021@gmail.com"
                        className="font-semibold text-slate-900 dark:text-white hover:underline"
                      >
                        shivay1021@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.contactPage.phoneLabelDirect}
                      </p>
                      <p className="font-semibold text-slate-900 dark:text-white tabular-nums">
                        WhatsApp: +91 7302451931
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums mt-0.5">
                        Business A/C: +91 9259638078
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.contactPage.hoursLabel}
                      </p>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {t.contactPage.hoursValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.contactPage.locationLabel}
                      </p>
                      <p className="font-semibold text-slate-900 dark:text-white leading-relaxed">
                        {t.contactPage.locationValue}
                      </p>
                      <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        <span>
                          {lang === 'hi'
                            ? 'गूगल मैप्स पर यश क्लॉथ हाउस देखें'
                            : lang === 'hinglish'
                            ? 'Google Maps par Yash Cloth House Dekhein'
                            : 'Open Yash Cloth House on Google Maps'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>{t.contactPage.whatsappDirect}</span>
                  </a>

                  <a
                    href={waBusinessHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors tabular-nums"
                  >
                    <span>Business WhatsApp · +91 9259638078</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BlogSection t={t} lang={lang} onOpenAudit={onOpenAudit} compact />
    </div>
  );
};
