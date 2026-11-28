import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  Clock,
  ClipboardCheck,
  Home as HomeIcon,
  Languages,
  LogOut,
  Menu,
  PlayCircle,
  Shield,
  SlidersHorizontal,
  User as UserIcon,
  X,
} from 'lucide-react';
import { LocaleBundle } from '../data/content';
import { LangCode, UserProfile, ViewName } from '../types';
import { BrandLogo } from './SharedUI';

interface NavbarProps {
  currentView: ViewName;
  lang: LangCode;
  fontSize: number;
  user: UserProfile | null;
  historyCount: number;
  locale: LocaleBundle;
  drawerOpen: boolean;
  onSetDrawerOpen: (open: boolean) => void;
  onNavigate: (view: ViewName) => void;
  onGoBack: () => void;
  onSetLanguage: (code: LangCode) => void;
  onOpenGlossary: () => void;
  onOpenAccessibility: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  lang,
  fontSize,
  user,
  historyCount,
  locale,
  drawerOpen,
  onSetDrawerOpen,
  onNavigate,
  onGoBack,
  onSetLanguage,
  onOpenGlossary,
  onOpenAccessibility,
  onLogout,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isDesktopRow, setIsDesktopRow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const minPx = Math.round(68 * 16 * (fontSize / 100));
    return window.innerWidth >= minPx;
  });

  const langRef = useRef<HTMLDivElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const userBtnRef = useRef<HTMLButtonElement>(null);

  const ui = locale.ui;
  const nav = locale.nav;

  const effectiveView: ViewName =
    currentView === 'tg-results'
      ? 'test-general'
      : currentView === 'te-results'
        ? 'test-especifico'
        : currentView;

  // Automatically switch to compact hamburger drawer before any link clips or wraps
  useEffect(() => {
    const evaluateLayout = () => {
      const minComfortWidthPx = Math.round(68 * 16 * (fontSize / 100));
      const fitsSingleRow = window.innerWidth >= minComfortWidthPx;
      setIsDesktopRow(fitsSingleRow);
      if (fitsSingleRow && drawerOpen) {
        onSetDrawerOpen(false);
      }
    };
    evaluateLayout();
    window.addEventListener('resize', evaluateLayout);
    return () => window.removeEventListener('resize', evaluateLayout);
  }, [fontSize, drawerOpen, onSetDrawerOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (userMenuOpen) {
          setUserMenuOpen(false);
          userBtnRef.current?.focus();
        }
        if (langOpen) {
          setLangOpen(false);
          langBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen, userMenuOpen]);

  const navItems: Array<{ key: ViewName; label: string }> = [
    { key: 'home', label: nav.home },
    { key: 'guia', label: nav.guide },
    { key: 'info', label: nav.shortInfo },
    { key: 'test-general', label: nav.shortTg },
    { key: 'test-especifico', label: nav.shortTe },
    { key: 'historial', label: nav.history },
  ];

  const langOptions: Array<{ code: LangCode; label: string }> = [
    { code: 'ES', label: 'Español (ES)' },
    { code: 'EN', label: 'English (EN)' },
    { code: 'CA', label: 'Català (CA)' },
    { code: 'EU', label: 'Euskera (EU)' },
  ];

  const drawerLinks: Array<{ view: ViewName; label: string; icon: React.ReactNode }> = [
    { view: 'home', label: nav.home, icon: <HomeIcon className="w-5 h-5 shrink-0" /> },
    { view: 'guia', label: nav.guide, icon: <PlayCircle className="w-5 h-5 shrink-0" /> },
    { view: 'info', label: nav.info, icon: <BookOpen className="w-5 h-5 shrink-0" /> },
    { view: 'test-general', label: nav.tg, icon: <ClipboardCheck className="w-5 h-5 shrink-0" /> },
    { view: 'test-especifico', label: nav.te, icon: <ClipboardCheck className="w-5 h-5 shrink-0" /> },
    {
      view: 'historial',
      label: user ? `${nav.history} (${historyCount})` : nav.history,
      icon: <Clock className="w-5 h-5 shrink-0" />,
    },
    { view: 'privacidad', label: ui.privacyLink, icon: <Shield className="w-5 h-5 shrink-0" /> },
  ];

  const mobileTabs = [
    {
      key: 'home',
      label: ui.tabHome,
      icon: <HomeIcon className="w-5 h-5" />,
      active: effectiveView === 'home',
      onClick: () => onNavigate('home'),
    },
    {
      key: 'guia',
      label: ui.tabGuide,
      icon: <PlayCircle className="w-5 h-5" />,
      active: effectiveView === 'guia',
      onClick: () => onNavigate('guia'),
    },
    {
      key: 'tests',
      label: ui.tabTests,
      icon: <ClipboardCheck className="w-5 h-5" />,
      active: effectiveView === 'test-general' || effectiveView === 'test-especifico',
      onClick: () => onNavigate('test-general'),
    },
    ...(user
      ? [
          {
            key: 'historial',
            label: ui.tabHistory,
            icon: <Clock className="w-5 h-5" />,
            active: effectiveView === 'historial',
            onClick: () => onNavigate('historial'),
          },
        ]
      : []),
    {
      key: 'ajustes',
      label: ui.tabSettings,
      icon: <SlidersHorizontal className="w-5 h-5" />,
      active: false,
      onClick: onOpenAccessibility,
    },
  ];

  return (
    <>
      <header className="surface-navbar sticky top-0 z-40 w-full">
        <div className="navbar-inner">
          {/* Left: Contextual Back button (compact mode) + Logo (flex-shrink: 0, normal flow) */}
          <div className="navbar-logo-group">
            {!isDesktopRow && currentView !== 'home' && (
              <button
                type="button"
                onClick={onGoBack}
                aria-label={ui.back}
                className="inline-flex items-center justify-center gap-1 px-2.5 min-h-[3rem] min-w-[3rem] rounded-xl btn-secondary text-xs shrink-0 cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{ui.back}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Ctrl+Me"
              className="relative hover:opacity-90 transition shrink-0 cursor-pointer rounded-xl"
            >
              <BrandLogo variant="header" />
            </button>
          </div>

          {/* Center: Single-Row Desktop Navigation Links */}
          {isDesktopRow && (
            <nav aria-label="Navegación principal" className="navbar-nav-links">
              {navItems.map((item) => {
                const active = effectiveView === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onNavigate(item.key)}
                    aria-current={active ? 'page' : undefined}
                    className={`navbar-nav-link cursor-pointer ${
                      active ? 'navbar-nav-link-active' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.key === 'historial' && user && historyCount > 0 && (
                      <span className="font-mono text-xs font-bold text-accent tabular-nums">
                        ({historyCount})
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right: Strictly max 3 compact controls in desktop mode; Language + Menu in compact mode */}
          <div className="flex items-center justify-end gap-2 shrink-0">
            {/* 1. Compact Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                ref={langBtnRef}
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  setLangOpen((o) => !o);
                }}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Language"
                className="min-h-[3rem] min-w-[3rem] px-3 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang}</span>
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  aria-label="Languages"
                  className="absolute right-0 mt-2 w-48 surface-card py-1.5 z-50 shadow-xl"
                >
                  {langOptions.map((opt) => {
                    const active = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onSetLanguage(opt.code);
                          setLangOpen(false);
                        }}
                        className={`w-full min-h-[2.75rem] px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between transition cursor-pointer hover:opacity-80 ${
                          active ? 'text-accent font-bold' : 'text-main'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <span className="text-teal-accent font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {isDesktopRow ? (
              <>
                {/* 2. Accessibility / Settings Modal Trigger */}
                <button
                  type="button"
                  onClick={onOpenAccessibility}
                  aria-label={ui.a11yFooterLink}
                  className="min-h-[3rem] px-3 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.settings}</span>
                </button>

                {/* 3. Login or User Pill Dropdown */}
                {user ? (
                  <div className="relative" ref={userMenuRef}>
                    <button
                      ref={userBtnRef}
                      type="button"
                      onClick={() => {
                        setLangOpen(false);
                        setUserMenuOpen((o) => !o);
                      }}
                      aria-expanded={userMenuOpen}
                      aria-haspopup="menu"
                      aria-controls="navbar-user-menu"
                      title={user.name}
                      className="min-h-[3rem] px-3 py-1.5 rounded-xl surface-emblem hover:opacity-90 text-xs font-bold text-accent inline-flex items-center gap-1.5 cursor-pointer transition shrink-0"
                    >
                      <UserIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="navbar-user-name">{user.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          userMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {userMenuOpen && (
                      <div
                        id="navbar-user-menu"
                        role="menu"
                        aria-label={user.name}
                        className="absolute right-0 mt-2 w-64 surface-card p-1.5 z-50 shadow-xl space-y-1 view-transition"
                      >
                        <div className="px-3 py-2 border-b border-theme min-w-0">
                          <p className="text-xs font-bold text-main truncate" title={user.name}>
                            {user.name}
                          </p>
                          <p className="text-[0.75rem] text-muted truncate" title={user.email}>
                            {user.email}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false);
                            onNavigate('historial');
                          }}
                          className="w-full min-h-[3rem] px-3 py-2 rounded-lg text-left text-xs font-semibold text-main hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-between gap-2 transition cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                            <span className="truncate">{ui.myResults}</span>
                          </span>
                          <span className="font-mono text-xs font-bold text-accent tabular-nums">
                            {historyCount}
                          </span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setUserMenuOpen(false);
                            onLogout();
                          }}
                          className="w-full min-h-[3rem] px-3 py-2 rounded-lg text-left text-xs font-bold text-rose-800 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 flex items-center gap-2 transition cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{ui.logout}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="min-h-[3rem] px-4 rounded-xl btn-primary text-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {ui.login}
                  </button>
                )}
              </>
            ) : (
              /* Compact / Mobile Drawer Trigger */
              <button
                type="button"
                onClick={() => onSetDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-label={ui.menu}
                className="min-h-[3rem] min-w-[3rem] px-3 rounded-xl btn-primary text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{ui.menu}</span>
              </button>
            )}
          </div>
        </div>

        {/* Compact / Mobile Secondary Session Bar */}
        {!isDesktopRow && (
          <div className="border-t border-theme px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs min-w-0">
            {user ? (
              <>
                <div className="min-w-0 flex-1">
                  <span
                    title={user.name}
                    className="user-text-truncate max-w-[12rem] sm:max-w-[16rem] font-semibold text-main"
                  >
                    {user.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('historial')}
                    className="font-bold text-accent underline cursor-pointer whitespace-nowrap"
                  >
                    {ui.myResults} ({historyCount})
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="font-semibold text-rose-800 dark:text-rose-300 cursor-pointer whitespace-nowrap"
                  >
                    {ui.logout}
                  </button>
                </div>
              </>
            ) : (
              <>
                <span className="text-muted truncate">{ui.guestMode}</span>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="font-bold text-accent cursor-pointer whitespace-nowrap"
                  >
                    {ui.login}
                  </button>
                  <span className="text-muted" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('registro')}
                    className="font-semibold text-main cursor-pointer whitespace-nowrap"
                  >
                    {ui.register}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </header>

      {/* Compact / Mobile Slide-over Drawer (no theme toggle here — theme lives strictly in Accessibility Modal) */}
      {!isDesktopRow && drawerOpen && (
        <>
          <div
            onClick={() => onSetDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-50"
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={ui.menu}
            className="fixed top-0 right-0 bottom-0 w-[86%] max-w-[23rem] surface-card rounded-none rounded-l-2xl z-50 flex flex-col shadow-2xl view-transition"
          >
            <div className="p-4 border-b border-theme flex items-center justify-between gap-2 surface-subtle rounded-tl-2xl">
              <BrandLogo variant="header" />
              <button
                type="button"
                onClick={() => onSetDrawerOpen(false)}
                aria-label={ui.close}
                className="min-w-[3rem] min-h-[3rem] rounded-xl btn-secondary flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 border-b border-theme surface-subtle min-w-0">
              {user ? (
                <div className="space-y-3 min-w-0">
                  <div className="min-w-0">
                    <p title={user.name} className="font-display font-bold text-sm text-main user-text-truncate">
                      {user.name}
                    </p>
                    <p title={user.email} className="text-xs text-muted user-text-truncate">
                      {user.email}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('historial')}
                      className="btn-primary text-xs min-h-[3rem] px-2 cursor-pointer"
                    >
                      {nav.history}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onLogout();
                        onSetDrawerOpen(false);
                      }}
                      className="btn-secondary text-xs min-h-[3rem] px-2 cursor-pointer"
                    >
                      {ui.logout}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs text-muted">{ui.guestMode}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('login')}
                      className="btn-primary text-xs min-h-[3rem] px-2 cursor-pointer"
                    >
                      {ui.login}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('registro')}
                      className="btn-secondary text-xs min-h-[3rem] px-2 cursor-pointer"
                    >
                      {ui.register}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {drawerLinks.map((it) => {
                const active = effectiveView === it.view;
                return (
                  <button
                    key={it.view}
                    type="button"
                    onClick={() => onNavigate(it.view)}
                    className={`w-full min-h-[3rem] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold text-left transition cursor-pointer ${
                      active ? 'btn-primary' : 'text-main hover:opacity-85'
                    }`}
                  >
                    {it.icon}
                    <span className="min-w-0 break-words">{it.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onSetDrawerOpen(false);
                  onOpenGlossary();
                }}
                className="w-full min-h-[3rem] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold text-left text-main hover:opacity-85 transition cursor-pointer"
              >
                <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{ui.glossaryEasy}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetDrawerOpen(false);
                  onOpenAccessibility();
                }}
                className="w-full min-h-[3rem] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold text-left text-main hover:opacity-85 transition cursor-pointer"
              >
                <SlidersHorizontal className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{ui.a11yFooterLink}</span>
              </button>
            </div>
          </aside>
        </>
      )}

      {/* Bottom Thumb Navigation Bar (Compact / Mobile Mode) */}
      {!isDesktopRow && (
        <nav
          aria-label="Navegación rápida móvil"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 surface-bottom-nav px-1.5 pt-1"
        >
          <div className={`grid ${user ? 'grid-cols-5' : 'grid-cols-4'} gap-1`}>
            {mobileTabs.map((tb) => (
              <button
                key={tb.key}
                type="button"
                onClick={tb.onClick}
                className={`min-h-[3.25rem] py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[0.7rem] leading-tight font-semibold transition cursor-pointer min-w-0 ${
                  tb.active ? 'surface-emblem text-accent font-bold' : 'text-muted'
                }`}
              >
                {tb.icon}
                <span className="truncate max-w-full">{tb.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </>
  );
};
