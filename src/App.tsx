import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { CONTENT } from './data/content';
import {
  HistoryRecord,
  LangCode,
  TEResult,
  TEFormState,
  TGAnswers,
  TGResult,
  ThemeMode,
  ToastMessage,
  UserProfile,
  ViewName,
} from './types';
import { Navbar } from './components/Navbar';
import { AccessibilityModal, GlossaryModal, GuestGuardModal } from './components/Modals';
import { BrandLogo } from './components/SharedUI';
import {
  EquipoView,
  GuiaView,
  HomeView,
  InfoView,
  PrivacidadView,
} from './views/HomeAndInfoViews';
import {
  TEResultsView,
  TGResultsView,
  TestEspecificoView,
  TestGeneralView,
} from './views/TestsAndResultsViews';
import { AuthView, HistorialView } from './views/HistoryAndAuthViews';
import { launchConfettiBurst } from './utils/confetti';
import {
  computeAuditResult,
  computeHabitsResult,
  formatExecutionDate,
  recomputeAuditWithSteps,
  recomputeHabitsWithSteps,
  validateAge,
  validateDomain,
  validateMultiEmails,
} from './utils/scoring';

const STORAGE_KEYS = {
  USER: 'ctrlme_user_v1',
  LEGACY_MOBILE_USER: 'ctrlme_mobile_user',
  LANG: 'ctrlme_lang_v1',
  THEME: 'ctrlme_theme',
  A11Y: 'ctrlme_a11y_v1',
  historyFor: (userId: string) => `ctrlme_history_${userId}`,
};

function loadInitialUser(): UserProfile | null {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEYS.USER) ||
      localStorage.getItem(STORAGE_KEYS.LEGACY_MOBILE_USER);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email) {
      return {
        id: parsed.id || parsed.email.trim().toLowerCase(),
        name: parsed.name || parsed.email.split('@')[0] || 'Usuario',
        email: parsed.email.trim(),
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function loadHistoryFor(userId: string): HistoryRecord[] {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.historyFor(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG) as LangCode | null;
    if (saved && CONTENT[saved]) return saved;
  } catch {
    // ignore
  }
  return 'ES';
}

function loadInitialTheme(): ThemeMode {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
    const rawA11y = localStorage.getItem(STORAGE_KEYS.A11Y);
    if (rawA11y) {
      const parsed = JSON.parse(rawA11y);
      if (parsed && (parsed.theme === 'dark' || parsed.theme === 'light')) {
        return parsed.theme;
      }
    }
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore
  }
  return 'light';
}

function loadInitialA11y(): {
  theme: ThemeMode;
  fontSize: number;
  highContrast: boolean;
  reducedMotion: boolean;
  shortcutsEnabled: boolean;
} {
  const theme = loadInitialTheme();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.A11Y);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        theme,
        fontSize: [100, 115, 130].includes(parsed.fontSize) ? parsed.fontSize : 100,
        highContrast: !!parsed.highContrast,
        reducedMotion: !!parsed.reducedMotion,
        shortcutsEnabled: parsed.shortcutsEnabled !== false,
      };
    }
  } catch {
    // ignore
  }
  return {
    theme,
    fontSize: 100,
    highContrast: false,
    reducedMotion: false,
    shortcutsEnabled: true,
  };
}

const EMPTY_TG_ANSWERS: TGAnswers = {
  socialUsage: null,
  postsCount: null,
  profilePrivate: null,
  aiSensitive: null,
  aiVerify: null,
  passwordReuse: null,
  twoFactor: null,
};

export default function App() {
  const initialUser = useRef(loadInitialUser()).current;
  const initialA11y = useRef(loadInitialA11y()).current;

  const [currentView, setCurrentView] = useState<ViewName>('home');
  const [navStack, setNavStack] = useState<ViewName[]>([]);
  const [lang, setLang] = useState<LangCode>(loadInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(initialA11y.theme);
  const [fontSize, setFontSize] = useState<number>(initialA11y.fontSize);
  const [highContrast, setHighContrast] = useState<boolean>(initialA11y.highContrast);
  const [reducedMotion, setReducedMotion] = useState<boolean>(initialA11y.reducedMotion);
  const [shortcutsEnabled, setShortcutsEnabled] = useState<boolean>(initialA11y.shortcutsEnabled);

  const [user, setUser] = useState<UserProfile | null>(initialUser);
  const [userHistory, setUserHistory] = useState<HistoryRecord[]>(() =>
    initialUser ? loadHistoryFor(initialUser.id) : [],
  );
  const [activeHistoryRecordId, setActiveHistoryRecordId] = useState<string | null>(null);

  // Modals & Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [highlightedTermKey, setHighlightedTermKey] = useState<string | null>(null);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [guestGuardOpen, setGuestGuardOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Habits Assessment state
  const [tgStep, setTgStep] = useState(1);
  const [tgAnswers, setTgAnswers] = useState<TGAnswers>(EMPTY_TG_ANSWERS);
  const [tgResult, setTgResult] = useState<TGResult | null>(null);
  const [tgCompletedSteps, setTgCompletedSteps] = useState<Record<string, boolean>>({});

  // Data Audit state
  const [teForm, setTeForm] = useState<TEFormState>({
    nombre: '',
    apellidos: '',
    edad: '',
    emailsText: '',
    nick: '',
    dominio: '',
  });
  const [teResult, setTeResult] = useState<TEResult | null>(null);
  const [teCompletedSteps, setTeCompletedSteps] = useState<Record<string, boolean>>({});

  const mainRef = useRef<HTMLElement>(null);
  const locale = CONTENT[lang] || CONTENT.ES;

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Sync DOM class ('dark') & attributes for Theme, Contrast, Motion, FontSize, Lang
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang.toLowerCase();
    html.classList.toggle('dark', theme === 'dark');
    html.setAttribute('data-theme', theme);
    html.style.fontSize = `${fontSize}%`;
    html.setAttribute('data-contrast', highContrast ? 'high' : 'normal');
    html.setAttribute('data-motion', reducedMotion ? 'reduced' : 'normal');
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      localStorage.setItem(
        STORAGE_KEYS.A11Y,
        JSON.stringify({ theme, fontSize, highContrast, reducedMotion, shortcutsEnabled }),
      );
    } catch {
      // ignore
    }
  }, [lang, theme, fontSize, highContrast, reducedMotion, shortcutsEnabled]);

  const navigateTo = useCallback(
    (view: ViewName, pushStack = true) => {
      if (pushStack && currentView !== view) {
        setNavStack((prev) => [...prev, currentView]);
      }
      setCurrentView(view);
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      requestAnimationFrame(() => {
        mainRef.current?.focus({ preventScroll: true });
      });
    },
    [currentView, reducedMotion],
  );

  const goBack = useCallback(() => {
    if (navStack.length > 0) {
      const prev = navStack[navStack.length - 1];
      setNavStack((s) => s.slice(0, -1));
      navigateTo(prev, false);
    } else {
      navigateTo('home', false);
    }
  }, [navStack, navigateTo]);

  const speakText = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window)) {
        showToast(locale.toasts.speechUnavailable, 'warning');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langMap: Record<LangCode, string> = {
        ES: 'es-ES',
        EN: 'en-US',
        CA: 'ca-ES',
        EU: 'eu-ES',
      };
      utterance.lang = langMap[lang] || 'es-ES';
      utterance.rate = 0.98;
      window.speechSynthesis.speak(utterance);
      showToast(locale.toasts.speechStart, 'info');
    },
    [lang, locale.toasts.speechStart, locale.toasts.speechUnavailable, showToast],
  );

  const readCurrentScreenAloud = useCallback(() => {
    const text = mainRef.current?.innerText.replace(/\s+/g, ' ').trim() || '';
    if (text) speakText(text.slice(0, 1400));
  }, [speakText]);

  const stopSpeech = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      showToast(locale.toasts.speechStop, 'info');
    }
  }, [locale.toasts.speechStop, showToast]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(next === 'dark' ? locale.toasts.darkOn : locale.toasts.lightOn, 'info');
      return next;
    });
  }, [locale.toasts.darkOn, locale.toasts.lightOn, showToast]);

  const handleToggleHighContrast = useCallback(() => {
    setHighContrast((prev) => {
      const next = !prev;
      showToast(next ? locale.toasts.contrastOn : locale.toasts.contrastOff, 'info');
      return next;
    });
  }, [locale.toasts.contrastOff, locale.toasts.contrastOn, showToast]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setA11yOpen(false);
        setGlossaryOpen(false);
        setGuestGuardOpen(false);
        return;
      }

      if (!shortcutsEnabled) return;

      const active = document.activeElement as HTMLElement | null;
      const tag = active ? active.tagName.toLowerCase() : '';
      const isTyping =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        (active && active.isContentEditable);
      if (isTyping) return;

      if (e.key === '?' && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setA11yOpen(true);
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        if (k === '1') {
          e.preventDefault();
          navigateTo('home');
        } else if (k === '2') {
          e.preventDefault();
          navigateTo('guia');
        } else if (k === '3') {
          e.preventDefault();
          navigateTo('info');
        } else if (k === '4') {
          e.preventDefault();
          navigateTo('test-general');
        } else if (k === '5') {
          e.preventDefault();
          navigateTo('test-especifico');
        } else if (k === '6') {
          e.preventDefault();
          navigateTo('historial');
        } else if (k === 'g') {
          e.preventDefault();
          setHighlightedTermKey(null);
          setGlossaryOpen(true);
        } else if (k === 'd') {
          e.preventDefault();
          handleToggleTheme();
        } else if (k === 'c') {
          e.preventDefault();
          handleToggleHighContrast();
        } else if (k === 'l') {
          e.preventDefault();
          readCurrentScreenAloud();
        } else if (k === 's') {
          e.preventDefault();
          stopSpeech();
        } else if (k === 'a') {
          e.preventDefault();
          setA11yOpen(true);
        } else if (k === 'b') {
          e.preventDefault();
          goBack();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [
    shortcutsEnabled,
    navigateTo,
    goBack,
    handleToggleTheme,
    handleToggleHighContrast,
    readCurrentScreenAloud,
    stopSpeech,
  ]);

  const handleSetLanguage = (code: LangCode) => {
    setLang(code);
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, code);
    } catch {
      // ignore
    }
    showToast(`${CONTENT[code].toasts.langUpdated} ${code}`, 'success');
  };

  const persistUser = (userObj: UserProfile | null) => {
    try {
      if (userObj) {
        const s = JSON.stringify(userObj);
        localStorage.setItem(STORAGE_KEYS.USER, s);
        localStorage.setItem(STORAGE_KEYS.LEGACY_MOBILE_USER, s);
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
        localStorage.removeItem(STORAGE_KEYS.LEGACY_MOBILE_USER);
      }
    } catch {
      // ignore
    }
  };

  const persistHistory = (userId: string, list: HistoryRecord[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.historyFor(userId), JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const handleLogin = (email: string) => {
    const cleanEmail = email.trim();
    const userId = cleanEmail.toLowerCase();
    const name = cleanEmail.split('@')[0] || 'Usuario';
    const userObj: UserProfile = { id: userId, name, email: cleanEmail };

    setUser(userObj);
    setUserHistory(loadHistoryFor(userId));
    persistUser(userObj);
    showToast(`${locale.toasts.loggedInAs} ${name}`, 'success');
    navigateTo('home');
  };

  const handleLogout = () => {
    setUser(null);
    setUserHistory([]);
    setActiveHistoryRecordId(null);
    persistUser(null);
    showToast(locale.toasts.loggedOut, 'info');
    if (currentView === 'historial') {
      navigateTo('home');
    }
  };

  const saveEvaluationToHistory = (
    testType: 'habits' | 'audit',
    testName: string,
    scoreNum: number,
    snapshot: TGResult | TEResult,
    stepsState: Record<string, boolean>,
  ): HistoryRecord | null => {
    if (!user) return null;
    const entry: HistoryRecord = {
      id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      testType,
      testName,
      baseScore: scoreNum,
      scoreNum,
      scoreText: `${scoreNum} / 100`,
      dateText: formatExecutionDate(lang, new Date()),
      timestamp: Date.now(),
      resultSnapshot: JSON.parse(JSON.stringify(snapshot)),
      stepsState: { ...stepsState },
    };
    const next = [entry, ...userHistory];
    setUserHistory(next);
    persistHistory(user.id, next);
    return entry;
  };

  const syncActiveHistoryRecord = (
    newScore: number,
    snapshot: TGResult | TEResult,
    stepsState: Record<string, boolean>,
  ) => {
    if (!user || !activeHistoryRecordId) return false;
    let found = false;
    const next = userHistory.map((item) => {
      if (item.id === activeHistoryRecordId) {
        found = true;
        return {
          ...item,
          scoreNum: newScore,
          scoreText: `${newScore} / 100`,
          resultSnapshot: JSON.parse(JSON.stringify(snapshot)),
          stepsState: { ...stepsState },
        };
      }
      return item;
    });
    if (found) {
      setUserHistory(next);
      persistHistory(user.id, next);
    }
    return found;
  };

  const handleFinishHabits = () => {
    const computed = computeHabitsResult(tgAnswers, locale);
    const emptySteps: Record<string, boolean> = {};
    setTgCompletedSteps(emptySteps);

    if (user) {
      const saved = saveEvaluationToHistory('habits', locale.nav.tg, computed.total, computed, emptySteps);
      if (saved) {
        computed.savedToHistory = true;
        setActiveHistoryRecordId(saved.id);
      }
    } else {
      setActiveHistoryRecordId(null);
    }

    setTgResult(computed);
    setTgAnswers(EMPTY_TG_ANSWERS);
    setTgStep(1);
    navigateTo('tg-results');
  };

  const handleSubmitAudit = () => {
    const emailChecks = validateMultiEmails(teForm.emailsText, locale);
    const invalidEmails = emailChecks.filter((e) => !e.valid);
    if (
      !teForm.nombre.trim() ||
      !teForm.apellidos.trim() ||
      !validateAge(teForm.edad) ||
      !validateDomain(teForm.dominio) ||
      emailChecks.length === 0 ||
      invalidEmails.length > 0
    ) {
      showToast(locale.toasts.checkForm, 'warning');
      return;
    }

    const computed = computeAuditResult(
      teForm,
      emailChecks.map((e) => e.value),
      locale,
    );
    const emptySteps: Record<string, boolean> = {};
    setTeCompletedSteps(emptySteps);

    if (user) {
      const saved = saveEvaluationToHistory('audit', locale.nav.te, computed.scorePct, computed, emptySteps);
      if (saved) {
        computed.savedToHistory = true;
        setActiveHistoryRecordId(saved.id);
      }
    } else {
      setActiveHistoryRecordId(null);
    }

    setTeResult(computed);
    navigateTo('te-results');
  };

  const handleToggleHabitsStep = (stepKey: string, checked: boolean, el: HTMLInputElement) => {
    if (!tgResult) return;
    const nextSteps = { ...tgCompletedSteps, [stepKey]: checked };
    setTgCompletedSteps(nextSteps);

    const updated = recomputeHabitsWithSteps(tgResult, nextSteps, locale);

    if (syncActiveHistoryRecord(updated.total, updated, nextSteps)) {
      updated.updatedInHistory = true;
    }

    setTgResult(updated);
    if (checked && !reducedMotion) launchConfettiBurst(el);
  };

  const handleToggleAuditStep = (stepKey: string, checked: boolean, el: HTMLInputElement) => {
    if (!teResult) return;
    const nextSteps = { ...teCompletedSteps, [stepKey]: checked };
    setTeCompletedSteps(nextSteps);

    const updated = recomputeAuditWithSteps(teResult, nextSteps, locale);

    if (syncActiveHistoryRecord(updated.scorePct, updated, nextSteps)) {
      updated.updatedInHistory = true;
    }

    setTeResult(updated);
    if (checked && !reducedMotion) launchConfettiBurst(el);
  };

  const handleReopenHistoryRecord = (recordId: string) => {
    const rec = userHistory.find((r) => r.id === recordId);
    if (!rec || !rec.resultSnapshot) return;
    setActiveHistoryRecordId(rec.id);
    const steps = { ...(rec.stepsState || {}) };

    if (rec.testType === 'habits') {
      const cloned = JSON.parse(JSON.stringify(rec.resultSnapshot)) as TGResult;
      setTgResult(recomputeHabitsWithSteps(cloned, steps, locale));
      setTgCompletedSteps(steps);
      navigateTo('tg-results');
    } else {
      const cloned = JSON.parse(JSON.stringify(rec.resultSnapshot)) as TEResult;
      setTeResult(recomputeAuditWithSteps(cloned, steps, locale));
      setTeCompletedSteps(steps);
      navigateTo('te-results');
    }
  };

  const handleDeleteHistoryRecord = (recordId: string) => {
    if (!user) return;
    const next = userHistory.filter((r) => r.id !== recordId);
    setUserHistory(next);
    if (activeHistoryRecordId === recordId) setActiveHistoryRecordId(null);
    persistHistory(user.id, next);
    showToast(locale.toasts.recordDeleted, 'info');
  };

  const handleOpenTerm = (key: string) => {
    setHighlightedTermKey(key);
    setGlossaryQuery('');
    setGlossaryOpen(true);
  };

  const handleLeaveResults = () => {
    if (user) {
      navigateTo('home');
    } else {
      setGuestGuardOpen(true);
    }
  };

  const handleStartFreshHabits = () => {
    setTgAnswers(EMPTY_TG_ANSWERS);
    setTgStep(1);
    navigateTo('test-general');
  };

  const handleDiscardGuestData = () => {
    setTgResult(null);
    setTeResult(null);
    setTgAnswers(EMPTY_TG_ANSWERS);
    setTgStep(1);
    setTgCompletedSteps({});
    setTeCompletedSteps({});
    setTeForm({ nombre: '', apellidos: '', edad: '', emailsText: '', nick: '', dominio: '' });
    setGuestGuardOpen(false);
    showToast(locale.toasts.guestCleared, 'info');
    navigateTo('home');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView locale={locale} onNavigate={(v) => navigateTo(v)} />;
      case 'guia':
        return (
          <GuiaView
            locale={locale}
            lang={lang}
            onOpenTerm={handleOpenTerm}
            onNotify={showToast}
          />
        );
      case 'info':
        return (
          <InfoView
            locale={locale}
            onNavigate={(v) => navigateTo(v)}
            onOpenGlossary={() => {
              setHighlightedTermKey(null);
              setGlossaryOpen(true);
            }}
            onOpenTerm={handleOpenTerm}
          />
        );
      case 'test-general':
        return (
          <TestGeneralView
            locale={locale}
            step={tgStep}
            answers={tgAnswers}
            onSetStep={setTgStep}
            onSetAnswer={(k, v) => setTgAnswers((prev) => ({ ...prev, [k]: v }))}
            onFinish={handleFinishHabits}
          />
        );
      case 'tg-results':
        return tgResult ? (
          <TGResultsView
            locale={locale}
            result={tgResult}
            user={user}
            completedSteps={tgCompletedSteps}
            onToggleStep={handleToggleHabitsStep}
            onNavigate={(v) => navigateTo(v)}
            onRepeatTest={handleStartFreshHabits}
            onLeaveResults={handleLeaveResults}
          />
        ) : (
          <TestGeneralView
            locale={locale}
            step={tgStep}
            answers={tgAnswers}
            onSetStep={setTgStep}
            onSetAnswer={(k, v) => setTgAnswers((prev) => ({ ...prev, [k]: v }))}
            onFinish={handleFinishHabits}
          />
        );
      case 'test-especifico':
        return (
          <TestEspecificoView
            locale={locale}
            form={teForm}
            onUpdateField={(f, v) => setTeForm((prev) => ({ ...prev, [f]: v }))}
            onSubmit={handleSubmitAudit}
            onOpenTerm={handleOpenTerm}
          />
        );
      case 'te-results':
        return teResult ? (
          <TEResultsView
            locale={locale}
            result={teResult}
            user={user}
            completedSteps={teCompletedSteps}
            onToggleStep={handleToggleAuditStep}
            onNavigate={(v) => navigateTo(v)}
            onLeaveResults={handleLeaveResults}
          />
        ) : (
          <TestEspecificoView
            locale={locale}
            form={teForm}
            onUpdateField={(f, v) => setTeForm((prev) => ({ ...prev, [f]: v }))}
            onSubmit={handleSubmitAudit}
            onOpenTerm={handleOpenTerm}
          />
        );
      case 'historial':
        return (
          <HistorialView
            locale={locale}
            user={user}
            records={userHistory}
            onNavigate={(v) => navigateTo(v)}
            onReopenRecord={handleReopenHistoryRecord}
            onDeleteRecord={handleDeleteHistoryRecord}
          />
        );
      case 'login':
        return (
          <AuthView
            key="login"
            mode="login"
            locale={locale}
            onLogin={handleLogin}
            onValidationError={(msg) => showToast(msg, 'warning')}
            onNavigate={(v) => navigateTo(v)}
          />
        );
      case 'registro':
        return (
          <AuthView
            key="registro"
            mode="registro"
            locale={locale}
            onLogin={handleLogin}
            onValidationError={(msg) => showToast(msg, 'warning')}
            onNavigate={(v) => navigateTo(v)}
          />
        );
      case 'privacidad':
        return <PrivacidadView locale={locale} />;
      case 'equipo':
        return <EquipoView locale={locale} />;
      default:
        return <HomeView locale={locale} onNavigate={(v) => navigateTo(v)} />;
    }
  };

  return (
    <div className="min-h-dvh flex flex-col overflow-x-clip">
      <canvas
        id="confetti-canvas"
        className="fixed inset-0 w-full h-full pointer-events-none z-[90]"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn-primary px-4 py-2.5 text-sm"
      >
        {locale.ui.skipToContent}
      </a>

      <Navbar
        currentView={currentView}
        lang={lang}
        fontSize={fontSize}
        user={user}
        historyCount={userHistory.length}
        locale={locale}
        drawerOpen={drawerOpen}
        onSetDrawerOpen={setDrawerOpen}
        onNavigate={(v) => navigateTo(v)}
        onGoBack={goBack}
        onSetLanguage={handleSetLanguage}
        onOpenGlossary={() => {
          setHighlightedTermKey(null);
          setGlossaryOpen(true);
        }}
        onOpenAccessibility={() => setA11yOpen(true)}
        onLogout={handleLogout}
      />

      {/* Toast Container */}
      <div
        role="status"
        aria-live="polite"
        className="fixed top-16 sm:top-20 right-3 sm:right-6 z-50 w-[calc(100%-1.5rem)] max-w-[24rem] pointer-events-none flex flex-col gap-2"
      >
        {toasts.map((t) => {
          const toneCls =
            t.type === 'success'
              ? 'bg-emerald-800 text-white border-emerald-500'
              : t.type === 'warning'
                ? 'bg-rose-800 text-white border-rose-500'
                : 'bg-[#0B4A6F] text-white border-sky-400';
          const ToastIcon =
            t.type === 'success' ? CheckCircle2 : t.type === 'warning' ? AlertCircle : Info;
          return (
            <div
              key={t.id}
              className={`${toneCls} border px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center justify-between gap-3 pointer-events-auto view-transition`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <ToastIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
                aria-label={locale.ui.close}
                className="text-white/85 hover:text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 w-full max-w-[75rem] mx-auto px-3 sm:px-6 lg:px-8 pt-4 pb-28 lg:py-10 focus:outline-none"
      >
        {renderView()}
      </main>

      <footer className="w-full border-t border-theme surface-navbar pb-24 lg:pb-0 mt-auto">
        <div className="max-w-[75rem] mx-auto px-3 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div className="flex flex-wrap items-center justify-center gap-2 font-medium text-center">
            <BrandLogo variant="header" />
            <span aria-hidden="true">·</span>
            <span>{locale.ui.footerTagline}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-medium">
            <button
              type="button"
              onClick={() => {
                setHighlightedTermKey(null);
                setGlossaryOpen(true);
              }}
              className="hover:underline transition cursor-pointer"
            >
              {locale.ui.glossaryEasy}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('privacidad')}
              className="hover:underline transition cursor-pointer"
            >
              {locale.ui.privacyLink}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('equipo')}
              className="hover:underline transition cursor-pointer"
            >
              {locale.ui.teamLink}
            </button>
            <button
              type="button"
              onClick={() => setA11yOpen(true)}
              className="hover:underline transition cursor-pointer"
            >
              {locale.ui.a11yFooterLink}
            </button>
          </div>
        </div>
      </footer>

      <GlossaryModal
        open={glossaryOpen}
        locale={locale}
        query={glossaryQuery}
        highlightedTermKey={highlightedTermKey}
        onQueryChange={setGlossaryQuery}
        onClose={() => setGlossaryOpen(false)}
        onSpeak={speakText}
      />

      <AccessibilityModal
        open={a11yOpen}
        locale={locale}
        theme={theme}
        fontSize={fontSize}
        highContrast={highContrast}
        reducedMotion={reducedMotion}
        shortcutsEnabled={shortcutsEnabled}
        onSetTheme={(t) => {
          if (t !== theme) {
            setTheme(t);
            showToast(t === 'dark' ? locale.toasts.darkOn : locale.toasts.lightOn, 'info');
          }
        }}
        onSetFontSize={setFontSize}
        onToggleHighContrast={handleToggleHighContrast}
        onToggleReducedMotion={() => {
          setReducedMotion((prev) => {
            const next = !prev;
            showToast(next ? locale.toasts.motionOn : locale.toasts.motionOff, 'info');
            return next;
          });
        }}
        onToggleShortcuts={() => setShortcutsEnabled((prev) => !prev)}
        onReadScreen={readCurrentScreenAloud}
        onStopSpeech={stopSpeech}
        onClose={() => setA11yOpen(false)}
      />

      <GuestGuardModal
        open={guestGuardOpen}
        locale={locale}
        onGoLogin={() => {
          setGuestGuardOpen(false);
          navigateTo('login');
        }}
        onDiscard={handleDiscardGuestData}
        onClose={() => setGuestGuardOpen(false)}
      />
    </div>
  );
}
