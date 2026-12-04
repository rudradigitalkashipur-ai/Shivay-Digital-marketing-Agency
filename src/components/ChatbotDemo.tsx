import React, { useState } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode } from '../types/agency';

interface ChatbotDemoProps {
  t: TranslationBundle;
  lang: LanguageCode;
  onOpenAudit: () => void;
}

type BotMode = 'faq' | 'enquiry' | 'agent';

export const ChatbotDemo: React.FC<ChatbotDemoProps> = ({ t, lang, onOpenAudit }) => {
  const [mode, setMode] = useState<BotMode>('faq');
  const [customReplies, setCustomReplies] = useState<
    Record<BotMode, Array<{ sender: 'user' | 'bot'; text: string }>>
  >({
    faq: [],
    enquiry: [],
    agent: [],
  });
  const [draft, setDraft] = useState('');

  const baseMessages = t.servicesPage.chatbotDemoMessages[mode];
  const messages = [...baseMessages, ...customReplies[mode]];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const replyText =
      lang === 'hi'
        ? 'धन्यवाद! डेली सॉल्यूशंस ऑटोमेशन ने आपकी पूछताछ दर्ज कर ली है। पूरा डेमो देखने के लिए फ्री ऑडिट बुक करें।'
        : lang === 'hinglish'
        ? 'Thanks! Daily Solutions Automation ne aapki enquiry log kar li hai. Live setup ke liye Free Audit book karein.'
        : 'Thanks! Daily Solutions Automation logged your test message. Request a Free Audit to deploy this live on your WhatsApp or site.';

    setCustomReplies((prev) => ({
      ...prev,
      [mode]: [
        ...prev[mode],
        { sender: 'user', text: trimmed },
        { sender: 'bot', text: replyText },
      ],
    }));
    setDraft('');
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t.servicesPage.chatbotHeading}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t.servicesPage.chatbotSubheading}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
          {(
            [
              { id: 'faq' as BotMode, label: t.servicesPage.chatbotTabs.faq },
              { id: 'enquiry' as BotMode, label: t.servicesPage.chatbotTabs.enquiry },
              { id: 'agent' as BotMode, label: t.servicesPage.chatbotTabs.agent },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                mode === tab.id
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3 max-h-72 overflow-y-auto pr-1">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[82%] sm:max-w-md px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
              }`}
            >
              {msg.text}
            </div>
            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            lang === 'hi'
              ? 'बॉट को टेस्ट करने के लिए संदेश लिखें...'
              : lang === 'hinglish'
              ? 'Chatbot test karne ke liye message likhein...'
              : 'Type a test enquiry message...'
          }
          className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-2 focus:outline-blue-600"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="min-h-[44px] px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>{t.contactPage.submitBtn}</span>
          </button>
          <button
            type="button"
            onClick={onOpenAudit}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-400 text-sm font-semibold whitespace-nowrap"
          >
            {t.nav.freeAudit}
          </button>
        </div>
      </form>
    </div>
  );
};
