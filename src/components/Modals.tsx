import React, { useEffect, useRef } from 'react';
import { Keyboard, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { LocaleBundle } from '../data/content';
import { ThemeMode } from '../types';

interface GlossaryModalProps {
  open: boolean;
  locale: LocaleBundle;
  query: string;
  highlightedTermKey: string | null;
  onQueryChange: (q: string) => void;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  open,
  locale,
  query,
  highlightedTermKey,
  onQueryChange,
  onClose,
  onSpeak,
}) => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && highlightedTermKey) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`glossary-card-${highlightedTermKey}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [open, highlightedTermKey]);

  if (!open) return null;

  const gModal = locale.glossaryModal;
  const qLower = query.trim().toLowerCase();
  const filtered = locale.glossary.filter(
    (item) =>
      !qLower ||
      item.term.toLowerCase().includes(qLower) ||
      item.plain.toLowerCase().includes(qLower) ||
      item.example.toLowerCase().includes(qLower),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-glossary-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card w-full max-w-[660px] max-h-[90dvh] flex flex-col overflow-x-clip view-transition">
        <div className="p-4 sm:p-6 border-b border-theme flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-xs font-bold text-accent">{gModal.badge}</span>
            <h2 id="modal-glossary-title" className="text-fluid-h2 font-display font-bold text-main">
              {gModal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale.ui.close}
            className="min-w-[3rem] min-h-[3rem] rounded-xl btn-secondary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:px-6 border-b border-theme surface-subtle">
          <label htmlFor="glossary-search-input" className="sr-only">
            {gModal.searchPlaceholder}
          </label>
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none" aria-hidden="true" />
            <input
              id="glossary-search-input"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={gModal.searchPlaceholder}
              className="w-full min-h-[2.75rem] py-2 pl-10 pr-3.5 rounded-xl field-input text-sm"
            />
          </div>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-muted text-center py-8">{gModal.emptySearch}</p>
          ) : (
            filtered.map((item) => {
              const isHighlighted = highlightedTermKey === item.key;
              return (
                <article
                  key={item.key}
                  id={`glossary-card-${item.key}`}
                  className={`p-4 sm:p-5 rounded-xl surface-subtle space-y-2 transition ${
                    isHighlighted ? 'ring-2 ring-[#2DD4BF]' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-accent min-w-0 break-words">{item.term}</h3>
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(`${item.term}. ${item.plain} ${gModal.exampleLabel} ${item.example}`)
                      }
                      className="min-h-[2.75rem] py-1.5 px-3 rounded-lg btn-secondary text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{gModal.listenTerm}</span>
                    </button>
                  </div>
                  <p className="text-sm text-main leading-relaxed">{item.plain}</p>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed pt-1.5 border-t border-theme">
                    <strong className="text-main">{gModal.exampleLabel}</strong> {item.example}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

interface AccessibilityModalProps {
  open: boolean;
  locale: LocaleBundle;
  theme: ThemeMode;
  fontSize: number;
  highContrast: boolean;
  reducedMotion: boolean;
  shortcutsEnabled: boolean;
  onSetTheme: (t: ThemeMode) => void;
  onSetFontSize: (size: number) => void;
  onToggleHighContrast: () => void;
  onToggleReducedMotion: () => void;
  onToggleShortcuts: () => void;
  onReadScreen: () => void;
  onStopSpeech: () => void;
  onClose: () => void;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({
  open,
  locale,
  theme,
  fontSize,
  highContrast,
  reducedMotion,
  shortcutsEnabled,
  onSetTheme,
  onSetFontSize,
  onToggleHighContrast,
  onToggleReducedMotion,
  onToggleShortcuts,
  onReadScreen,
  onStopSpeech,
  onClose,
}) => {
  if (!open) return null;
  const sTxt = locale.settings;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-a11y-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card w-full max-w-[680px] max-h-[90dvh] overflow-y-auto p-4 sm:p-7 space-y-5 sm:space-y-6 view-transition">
        <div className="flex items-center justify-between gap-3 border-b border-theme pb-4">
          <div className="min-w-0">
            <span className="text-xs font-bold text-accent">{sTxt.badge}</span>
            <h2 id="modal-a11y-title" className="text-fluid-h2 font-display font-bold text-main">
              {sTxt.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale.ui.close}
            className="min-w-[3rem] min-h-[3rem] rounded-xl btn-secondary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Appearance & Theme */}
        <div className="space-y-2.5">
          <p className="block text-sm font-semibold text-main">{sTxt.appearanceTitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => onSetTheme('light')}
              className={`min-h-[3rem] py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer ${
                theme === 'light' ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sTxt.lightMode}</span>
            </button>
            <button
              type="button"
              aria-pressed={theme === 'dark'}
              onClick={() => onSetTheme('dark')}
              className={`min-h-[3rem] py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer ${
                theme === 'dark' ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sTxt.darkMode}</span>
            </button>
          </div>
        </div>

        {/* Font scaling */}
        <div className="space-y-2.5">
          <p className="block text-sm font-semibold text-main">{sTxt.fontSizeLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { size: 100, label: sTxt.font100 },
              { size: 115, label: sTxt.font115 },
              { size: 130, label: sTxt.font130 },
            ].map((opt) => (
              <button
                key={opt.size}
                type="button"
                onClick={() => onSetFontSize(opt.size)}
                className={`min-h-[2.75rem] py-2 px-3 rounded-xl text-xs font-bold cursor-pointer ${
                  fontSize === opt.size ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* High contrast AAA & Reduced motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl surface-subtle">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-main">{sTxt.highContrastTitle}</p>
              <p className="text-xs text-muted">{sTxt.highContrastDesc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={highContrast}
              onClick={onToggleHighContrast}
              className={`px-4 min-h-[3rem] min-w-[4rem] py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                highContrast ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {highContrast ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl surface-subtle">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-main">{sTxt.reducedMotionTitle}</p>
              <p className="text-xs text-muted">{sTxt.reducedMotionDesc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reducedMotion}
              onClick={onToggleReducedMotion}
              className={`px-4 min-h-[3rem] min-w-[4rem] py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                reducedMotion ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {reducedMotion ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Read Aloud */}
        <div className="space-y-2.5">
          <p className="text-sm font-semibold text-main">{sTxt.ttsTitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onReadScreen}
              className="btn-primary min-h-[2.75rem] py-2 px-3 text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sTxt.ttsListen}</span>
            </button>
            <button
              type="button"
              onClick={onStopSpeech}
              className="btn-secondary min-h-[2.75rem] py-2 px-3 text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sTxt.ttsStop}</span>
            </button>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="p-4 sm:p-5 rounded-2xl surface-subtle space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <h3 className="font-display font-bold text-base text-main">{sTxt.shortcutsTitle}</h3>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-main cursor-pointer">
              <input
                type="checkbox"
                checked={shortcutsEnabled}
                onChange={onToggleShortcuts}
                className="w-4 h-4 accent-[#26B3AC] rounded"
              />
              <span>{sTxt.shortcutsToggleLabel}</span>
            </label>
          </div>

          <p className="text-xs text-muted leading-relaxed">{sTxt.shortcutsHowTo}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {sTxt.shortcutsList.map((sc, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl surface-card text-xs"
              >
                <span className="text-main leading-snug min-w-0">{sc.desc}</span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  {sc.keys.map((k, kIdx) => (
                    <React.Fragment key={kIdx}>
                      {kIdx > 0 && <span className="text-muted">+</span>}
                      <kbd className="key-cap">{k}</kbd>
                    </React.Fragment>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-1 flex justify-end">
          <button type="button" onClick={onClose} className="btn-primary px-6 text-sm cursor-pointer">
            {sTxt.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

interface GuestGuardModalProps {
  open: boolean;
  locale: LocaleBundle;
  onGoLogin: () => void;
  onDiscard: () => void;
  onClose: () => void;
}

export const GuestGuardModal: React.FC<GuestGuardModalProps> = ({
  open,
  locale,
  onGoLogin,
  onDiscard,
  onClose,
}) => {
  if (!open) return null;
  const gTxt = locale.guestGuard;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-guard-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card w-full max-w-[440px] max-h-[90dvh] overflow-y-auto p-5 sm:p-6 space-y-4 view-transition">
        <div className="space-y-1">
          <span className="text-xs font-bold text-rose-800 dark:text-rose-300">{gTxt.badge}</span>
          <h2 id="modal-guard-title" className="text-lg font-display font-bold text-main">
            {gTxt.title}
          </h2>
        </div>
        <p className="text-sm text-muted leading-relaxed">{gTxt.desc}</p>
        <div className="flex flex-col gap-2.5 pt-2">
          <button type="button" onClick={onGoLogin} className="btn-primary px-4 text-xs cursor-pointer">
            {gTxt.loginBtn}
          </button>
          <button
            type="button"
            onClick={onDiscard}
            className="min-h-[2.75rem] py-2 px-4 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-bold text-xs transition cursor-pointer"
          >
            {gTxt.discardBtn}
          </button>
          <button type="button" onClick={onClose} className="btn-secondary px-4 text-xs cursor-pointer">
            {gTxt.stayBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
