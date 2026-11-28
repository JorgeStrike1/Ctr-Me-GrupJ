import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Captions,
  Check,
  FileText,
  Pause,
  Play,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';
import { LocaleBundle } from '../data/content';
import { LangCode, ToastMessage, ViewName } from '../types';
import { BrandLogo, TermChip } from '../components/SharedUI';

interface HomeViewProps {
  locale: LocaleBundle;
  onNavigate: (v: ViewName) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ locale, onNavigate }) => {
  const h = locale.home;

  return (
    <div className="space-y-6 sm:space-y-8 view-transition">
      <section className="surface-card p-4 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0">
            <p className="text-xs sm:text-sm font-bold text-accent">{h.eyebrow}</p>
            <h1 className="text-fluid-hero font-display font-extrabold text-main tracking-tight headline-balance">
              {h.title}
            </h1>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[35rem]">{h.sub}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('test-general')}
                className="btn-primary px-5 sm:px-6 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{h.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('test-especifico')}
                className="btn-secondary px-5 sm:px-6 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{h.ctaSecondary}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] surface-emblem p-5 sm:p-9 flex flex-col items-center justify-center text-center space-y-4 sm:space-y-5">
              <BrandLogo variant="hero" />
              <div className="space-y-2.5 w-full text-left pt-1 border-t border-theme">
                <p className="text-xs font-bold text-accent text-center">{h.showcaseCaption}</p>
                <ul className="space-y-1.5 text-xs text-main">
                  {h.showcasePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Secciones principales" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <article className="surface-card p-4 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-base text-main">{h.card1Tag}</h2>
            <p className="text-sm text-muted leading-relaxed">{h.card1Desc}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('guia')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline cursor-pointer"
            >
              <span>{h.card1Link}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>

        <article className="surface-card p-4 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-base text-main">{h.card2Tag}</h2>
            <p className="text-sm text-muted leading-relaxed">{h.card2Desc}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('info')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline cursor-pointer"
            >
              <span>{h.card2Link}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>

        <article className="surface-card p-4 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <h2 className="font-display font-bold text-base text-main">{h.card3Tag}</h2>
            <p className="text-sm text-muted leading-relaxed">{h.card3Desc}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('privacidad')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline cursor-pointer"
            >
              <span>{h.card3Link}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>
      </section>
    </div>
  );
};

interface GuiaViewProps {
  locale: LocaleBundle;
  lang: LangCode;
  onOpenTerm: (key: string) => void;
  onNotify: (message: string, type?: ToastMessage['type']) => void;
}

export const GuiaView: React.FC<GuiaViewProps> = ({ locale, lang, onOpenTerm, onNotify }) => {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);
  const [narratingVideoId, setNarratingVideoId] = useState<number | null>(null);
  const [ccEnabled, setCcEnabled] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true, 4: true });
  const [openTranscripts, setOpenTranscripts] = useState<Record<number, boolean>>({});
  const [captionTick, setCaptionTick] = useState(0);
  const narrationSessionRef = useRef(0);

  const stopNarration = useCallback((silent = false) => {
    narrationSessionRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setNarratingVideoId(null);
    if (!silent) {
      onNotify(locale.toasts.speechStop, 'info');
    }
  }, [locale.toasts.speechStop, onNotify]);

  useEffect(() => {
    return () => {
      narrationSessionRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (activeVideoId === null || narratingVideoId !== null) {
      return;
    }
    const timer = setInterval(() => {
      setCaptionTick((t) => t + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, [activeVideoId, narratingVideoId]);

  const startNarration = (modId: number, captions: string[]) => {
    if (narratingVideoId === modId) {
      stopNarration();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onNotify(locale.toasts.speechUnavailable, 'warning');
      return;
    }

    narrationSessionRef.current += 1;
    const sessionId = narrationSessionRef.current;
    window.speechSynthesis.cancel();

    setNarratingVideoId(modId);
    setActiveVideoId(modId);
    setCcEnabled((prev) => ({ ...prev, [modId]: true }));
    setCaptionTick(0);
    onNotify(locale.toasts.speechStart, 'info');

    const langMap: Record<LangCode, string> = {
      ES: 'es-ES',
      EN: 'en-US',
      CA: 'ca-ES',
      EU: 'eu-ES',
    };

    const speakPhrase = (idx: number) => {
      if (narrationSessionRef.current !== sessionId) return;
      if (idx >= captions.length) {
        setNarratingVideoId(null);
        return;
      }

      const rawCaption = captions[idx] || '';
      const spokenText = rawCaption.replace(/^\[[^\]]+\]\s*/, '').trim() || rawCaption;
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = langMap[lang] || 'es-ES';
      utterance.rate = 0.96;

      utterance.onstart = () => {
        if (narrationSessionRef.current === sessionId) {
          setCaptionTick(idx);
        }
      };
      utterance.onend = () => {
        if (narrationSessionRef.current === sessionId) {
          speakPhrase(idx + 1);
        }
      };
      utterance.onerror = () => {
        if (narrationSessionRef.current === sessionId) {
          setNarratingVideoId(null);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakPhrase(0);
  };

  const g = locale.guide;

  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2">
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{g.title}</h1>
        <p className="text-sm sm:text-base text-muted">{g.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {g.modules.map((mod) => {
          const isPlaying = activeVideoId === mod.id;
          const isNarrating = narratingVideoId === mod.id;
          const isActivePlayer = isPlaying || isNarrating;
          const showCC = !!ccEnabled[mod.id];
          const showTranscript = !!openTranscripts[mod.id];
          const currentIndex = mod.captions.length > 0 ? captionTick % mod.captions.length : 0;
          const activeCaption = mod.captions[currentIndex] || mod.captions[0];
          const progressWidth = isActivePlayer
            ? `${Math.min(100, Math.round(((currentIndex + 1) / Math.max(1, mod.captions.length)) * 100))}%`
            : '0%';

          return (
            <article key={mod.id} className="surface-card overflow-x-clip flex flex-col justify-between">
              <div>
                <div className="relative rounded-t-[1.125rem] bg-gradient-to-br from-[#06293f] via-[#083f5e] to-[#0b5e5d] dark:from-[#071b2c] dark:via-[#0b2a42] dark:to-[#0d4a4f] p-4 sm:p-7 text-white min-h-[12rem] sm:min-h-[13rem] flex flex-col justify-between gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                    <span>
                      {g.chapterPrefix} {mod.chapter}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 font-mono tabular-nums text-white">
                      {mod.duration}
                    </span>
                  </div>

                  {isActivePlayer ? (
                    <div className="my-2 sm:my-3 p-3.5 rounded-xl bg-black/75 border border-white/30 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#5eead4]">
                        <span>
                          {g.playingPrefix} {mod.chapter}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (isNarrating) stopNarration(true);
                            setActiveVideoId(null);
                            setCaptionTick(0);
                          }}
                          className="underline text-white hover:text-[#5eead4] cursor-pointer"
                        >
                          {g.closePlayer}
                        </button>
                      </div>

                      {showCC && (
                        <div
                          role="region"
                          aria-label={g.captionLiveLabel}
                          aria-live="polite"
                          aria-atomic="true"
                          className="rounded-lg bg-black/90 border-2 border-[#2DD4BF] px-3 py-2.5 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-[#5eead4]">
                            <span>{g.captionLiveLabel}</span>
                            <span className="font-mono tabular-nums text-white">
                              {currentIndex + 1}/{mod.captions.length}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed text-white font-medium">
                            {activeCaption}
                          </p>
                        </div>
                      )}

                      <div className="w-full bg-white/25 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#2DD4BF] h-full rounded-full transition-all duration-300"
                          style={{ width: progressWidth }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="my-3 sm:my-4">
                      <button
                        type="button"
                        onClick={() => {
                          if (narratingVideoId !== null && narratingVideoId !== mod.id) {
                            stopNarration(true);
                          }
                          setCaptionTick(0);
                          setActiveVideoId(mod.id);
                        }}
                        aria-label={`${g.playBtn}: ${mod.title}`}
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-[#073552] font-bold text-xs shadow hover:bg-sky-50 transition cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                        <span>{g.playBtn}</span>
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                    <span className="font-semibold">CC · Audio · Lectura Fácil</span>
                    <button
                      type="button"
                      onClick={() => startNarration(mod.id, mod.captions)}
                      aria-pressed={isNarrating}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/80 border border-white/25 text-white font-semibold transition cursor-pointer"
                    >
                      {isNarrating ? (
                        <Square className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isNarrating ? g.stopListenBtn : g.listenBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-6 space-y-3">
                  <h2 className="font-display font-bold text-lg text-main">{mod.title}</h2>
                  <p className="text-sm text-muted leading-relaxed">{mod.summary}</p>

                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-muted">{g.keyTermsLabel}</span>
                    {mod.terms.map((tk) => (
                      <TermChip key={tk} termKey={tk} locale={locale} onOpenTerm={onOpenTerm} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-theme">
                  <button
                    type="button"
                    onClick={() => {
                      if (isActivePlayer) {
                        if (isNarrating) stopNarration(true);
                        setActiveVideoId(null);
                      } else {
                        if (narratingVideoId !== null) stopNarration(true);
                        setCaptionTick(0);
                        setActiveVideoId(mod.id);
                      }
                    }}
                    className="px-3.5 min-h-[2.25rem] py-1.5 rounded-lg btn-primary text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isActivePlayer ? (
                      <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isActivePlayer ? g.pauseBtn : g.playBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCcEnabled((prev) => ({ ...prev, [mod.id]: !prev[mod.id] }))}
                    aria-pressed={showCC}
                    className={`px-3.5 min-h-[2.25rem] py-1.5 rounded-lg btn-secondary text-xs inline-flex items-center gap-1.5 cursor-pointer ${
                      showCC ? 'ring-2 ring-[#2DD4BF]' : ''
                    }`}
                  >
                    <Captions className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{g.ccBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenTranscripts((prev) => ({ ...prev, [mod.id]: !prev[mod.id] }))
                    }
                    aria-expanded={showTranscript}
                    className="px-3.5 min-h-[2.25rem] py-1.5 rounded-lg btn-secondary text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{g.transcriptBtn}</span>
                  </button>
                </div>

                {showTranscript && (
                  <div className="p-4 rounded-xl surface-subtle text-xs sm:text-sm text-main space-y-2 leading-relaxed">
                    <p className="font-bold text-accent">{g.transcriptBtn}:</p>
                    <p>{mod.transcript}</p>
                    <ul className="space-y-1 text-xs text-muted pt-1.5 border-t border-theme">
                      {mod.captions.map((c, idx) => (
                        <li
                          key={idx}
                          className={
                            isActivePlayer && idx === currentIndex
                              ? 'font-bold text-accent'
                              : undefined
                          }
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

interface InfoViewProps {
  locale: LocaleBundle;
  onNavigate: (v: ViewName) => void;
  onOpenGlossary: () => void;
  onOpenTerm: (key: string) => void;
}

export const InfoView: React.FC<InfoViewProps> = ({
  locale,
  onNavigate,
  onOpenGlossary,
  onOpenTerm,
}) => {
  const inf = locale.info;
  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2">
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{inf.title}</h1>
        <p className="text-sm sm:text-base text-muted">{inf.sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {inf.columns.map((col) => (
          <section key={col.id} className="surface-card p-4 sm:p-7 space-y-4 sm:space-y-5">
            <div className="space-y-1 border-b border-theme pb-4">
              <span className="text-xs font-bold text-accent">
                {inf.catTag} {col.num}
              </span>
              <h2 className="text-fluid-h2 font-display font-bold text-main">{col.title}</h2>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {col.items.map((item, idx) => (
                <div key={idx} className="p-3.5 sm:p-4 rounded-xl surface-subtle space-y-1">
                  <h3 className="font-display font-bold text-sm text-main">{item.label}</h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="surface-card p-4 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-fluid-h2 font-display font-bold text-main">{inf.glossarySectionTitle}</h2>
            <p className="text-xs sm:text-sm text-muted">{inf.glossarySectionSub}</p>
          </div>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="btn-secondary px-4 text-xs shrink-0 self-start cursor-pointer"
          >
            {locale.ui.glossaryEasy}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {locale.glossary.map((entry) => (
            <button
              key={entry.key}
              type="button"
              onClick={() => onOpenTerm(entry.key)}
              className="p-4 rounded-xl surface-subtle text-left hover:border-[#2DD4BF] transition space-y-1.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-sm text-accent">{entry.term}</span>
                <span className="text-xs font-bold text-muted">?</span>
              </div>
              <p className="text-xs text-muted line-clamp-2">{entry.plain}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="surface-card p-4 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h2 className="font-display font-bold text-lg text-main">{inf.bannerTitle}</h2>
          <p className="text-sm text-muted">{inf.bannerDesc}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('test-general')}
          className="btn-primary px-6 text-sm inline-flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>{locale.home.ctaPrimary}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};

export const PrivacidadView: React.FC<{ locale: LocaleBundle }> = ({ locale }) => {
  const pTxt = locale.privacy;
  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2">
        <span className="text-xs font-bold text-accent">{pTxt.eyebrow}</span>
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{pTxt.title}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <section className="lg:col-span-7 surface-card p-4 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl surface-emblem text-accent shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <h2 className="text-fluid-h2 font-display font-bold text-main min-w-0">{pTxt.mainHeading}</h2>
          </div>
          <p className="text-sm sm:text-base text-muted leading-relaxed">{pTxt.mainIntro}</p>

          <div className="space-y-3 sm:space-y-4">
            <div className="p-3.5 sm:p-4 rounded-xl surface-subtle">
              <h3 className="font-display font-bold text-sm text-main">{pTxt.p1Title}</h3>
              <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">{pTxt.p1Desc}</p>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl surface-subtle">
              <h3 className="font-display font-bold text-sm text-main">{pTxt.p2Title}</h3>
              <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">{pTxt.p2Desc}</p>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl surface-subtle">
              <h3 className="font-display font-bold text-sm text-main">{pTxt.p3Title}</h3>
              <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">{pTxt.p3Desc}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl surface-emblem text-accent font-display font-bold text-sm text-center">
            {pTxt.motto}
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-5">
          <div className="surface-card p-4 sm:p-7 space-y-3">
            <h2 className="font-display font-bold text-xl text-main">{pTxt.gdprTitle}</h2>
            <p className="text-sm text-muted leading-relaxed">{pTxt.gdprDesc1}</p>
            <p className="text-sm text-muted leading-relaxed">{pTxt.gdprDesc2}</p>
          </div>

          <div className="surface-card p-4 sm:p-7 space-y-2">
            <h3 className="font-display font-bold text-base text-main">{pTxt.rememberTitle}</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">{pTxt.rememberDesc}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const EquipoView: React.FC<{ locale: LocaleBundle }> = ({ locale }) => {
  const tTxt = locale.team;
  const members = [
    { initials: 'JB', name: 'JORGE BRIONES GARCIA' },
    { initials: 'JC', name: 'JOSE GABRIEL CAÑIZARES VALDERAS' },
    { initials: 'IC', name: 'IVÁN COELLO RIVERA' },
    { initials: 'JF', name: 'JOSE MANUEL FERNÁNDEZ MORENO' },
  ];

  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2">
        <span className="text-xs font-bold text-accent">{tTxt.eyebrow}</span>
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{tTxt.title}</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {members.map((m, idx) => (
          <article key={idx} className="surface-card p-4 sm:p-6 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl surface-emblem text-accent font-display font-extrabold text-xl mx-auto flex items-center justify-center">
              {m.initials}
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-main">{m.name}</h2>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
