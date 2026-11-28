import React, { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Clock, Trash2, TrendingUp } from 'lucide-react';
import { LocaleBundle, fmt } from '../data/content';
import { HistoryRecord, TEResult, TGResult, UserProfile, ViewName } from '../types';
import { BrandLogo } from '../components/SharedUI';

interface EvolutionChartProps {
  records: HistoryRecord[];
}

const EvolutionChart: React.FC<EvolutionChartProps> = ({ records }) => {
  if (!records || records.length < 2) return null;
  const ordered = [...records].reverse().slice(-8);
  const w = 640;
  const h = 156;
  const padX = 40;
  const padY = 26;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;

  const coords = ordered.map((rec, i) => {
    const x = padX + (ordered.length === 1 ? plotW / 2 : (i / (ordered.length - 1)) * plotW);
    const score = Math.max(0, Math.min(100, Number(rec.scoreNum) || 0));
    const y = padY + plotH - (score / 100) * plotH;
    return { x, y, score };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints = `${coords[0].x.toFixed(1)},${padY + plotH} ${polylinePoints} ${coords[coords.length - 1].x.toFixed(1)},${padY + plotH}`;

  return (
    <div className="w-full pt-2">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto max-h-44 text-main block"
        role="img"
        aria-label="Evolución de puntuaciones"
      >
        <defs>
          <linearGradient id="evoAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <line
          x1={padX}
          y1={padY}
          x2={w - padX}
          y2={padY}
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeDasharray="4 4"
        />
        <line
          x1={padX}
          y1={padY + plotH / 2}
          x2={w - padX}
          y2={padY + plotH / 2}
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeDasharray="4 4"
        />
        <line
          x1={padX}
          y1={padY + plotH}
          x2={w - padX}
          y2={padY + plotH}
          stroke="currentColor"
          strokeOpacity="0.28"
        />
        <polygon points={areaPoints} fill="url(#evoAreaGrad)" />
        <polyline
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        {coords.map((c, idx) => (
          <g key={idx}>
            <circle
              cx={c.x}
              cy={c.y}
              r="5.5"
              fill="#0B4A6F"
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
            <text
              x={c.x}
              y={Math.max(15, c.y - 11)}
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
              fontWeight="700"
            >
              {c.score}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

interface HistorialViewProps {
  locale: LocaleBundle;
  user: UserProfile | null;
  records: HistoryRecord[];
  onNavigate: (v: ViewName) => void;
  onReopenRecord: (id: string) => void;
  onDeleteRecord: (id: string) => void;
}

export const HistorialView: React.FC<HistorialViewProps> = ({
  locale,
  user,
  records,
  onNavigate,
  onReopenRecord,
  onDeleteRecord,
}) => {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const hTxt = locale.history;

  useEffect(() => {
    if (pendingDeleteId === null) return;
    const timer = setTimeout(() => {
      setPendingDeleteId(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, [pendingDeleteId]);

  if (!user) {
    return (
      <div className="max-w-[520px] mx-auto surface-card p-5 sm:p-8 text-center space-y-5 view-transition">
        <div className="w-12 h-12 rounded-2xl surface-emblem text-accent mx-auto flex items-center justify-center">
          <Clock className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-display font-extrabold text-main">{hTxt.guestTitle}</h1>
        <p className="text-sm text-muted leading-relaxed">{hTxt.guestDesc}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="btn-primary px-6 text-sm cursor-pointer"
          >
            {locale.ui.login}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('registro')}
            className="btn-secondary px-6 text-sm cursor-pointer"
          >
            {hTxt.createAccountBtn}
          </button>
        </div>
      </div>
    );
  }

  const latestScore = records.length > 0 ? records[0].scoreNum : 0;
  const bestScore =
    records.length > 0 ? Math.max(...records.map((r) => Number(r.scoreNum) || 0)) : 0;
  const prevScore = records.length > 1 ? records[1].scoreNum : null;
  const delta = prevScore !== null ? latestScore - prevScore : null;

  const getStepsCounts = (rec: HistoryRecord) => {
    const stepsMap = rec.stepsState || {};
    const doneCount = Object.values(stepsMap).filter(Boolean).length;
    let totalCount = 4;
    if (rec.testType === 'habits') {
      const snap = rec.resultSnapshot as TGResult;
      totalCount = snap?.categories?.length || 4;
    } else {
      const snap = rec.resultSnapshot as TEResult;
      totalCount =
        snap?.findings?.reduce((acc, f) => acc + (f.actions?.length || 0), 0) || 6;
    }
    return { doneCount, totalCount };
  };

  return (
    <div className="space-y-8 view-transition">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h1 className="text-fluid-h1 font-display font-extrabold text-main">
            {hTxt.title}
          </h1>
          <p className="text-sm text-muted flex flex-wrap items-center gap-x-1.5 gap-y-1 min-w-0">
            <span>{hTxt.activeAccount}</span>
            <strong
              title={user.email}
              className="text-main user-name-tag max-w-[14rem] sm:max-w-[22rem]"
            >
              {user.email}
            </strong>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {records.length} {records.length === 1 ? hTxt.savedCountOne : hTxt.savedCountMany}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('test-general')}
            className="btn-primary px-4 text-xs cursor-pointer"
          >
            {hTxt.newEvalBtn}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('test-especifico')}
            className="btn-secondary px-4 text-xs cursor-pointer"
          >
            {hTxt.newAuditBtn}
          </button>
        </div>
      </div>

      {records.length > 0 && (
        <section className="surface-card p-4 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl surface-emblem text-accent">
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-display font-bold text-fluid-h2 text-main">{hTxt.evoTitle}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="px-3.5 py-2 rounded-xl surface-subtle">
                <span className="text-muted">{hTxt.evoLatest}:</span>
                <strong className="font-mono font-bold text-accent ml-1.5 tabular-nums">
                  {latestScore} / 100
                </strong>
              </div>
              <div className="px-3.5 py-2 rounded-xl surface-subtle">
                <span className="text-muted">{hTxt.evoBest}:</span>
                <strong className="font-mono font-bold text-main ml-1.5 tabular-nums">
                  {bestScore} / 100
                </strong>
              </div>
              {delta !== null ? (
                <span
                  className={`px-3 py-1.5 rounded-xl font-bold tabular-nums ${
                    delta > 0
                      ? 'bg-emerald-800 text-white dark:bg-emerald-950 dark:text-emerald-200 dark:border dark:border-emerald-400/60'
                      : delta < 0
                        ? 'bg-rose-800 text-white dark:bg-rose-950 dark:text-rose-200 dark:border dark:border-rose-400/60'
                        : 'surface-emblem text-accent'
                  }`}
                >
                  {delta > 0
                    ? fmt(hTxt.evoDeltaUp, { delta })
                    : delta < 0
                      ? fmt(hTxt.evoDeltaDown, { delta })
                      : hTxt.evoDeltaSame}
                </span>
              ) : (
                <span className="text-muted italic">{hTxt.evoSingleNote}</span>
              )}
            </div>
          </div>
          <EvolutionChart records={records} />
        </section>
      )}

      {records.length === 0 ? (
        <div className="surface-card p-6 sm:p-10 text-center space-y-4">
          <h2 className="font-display font-bold text-lg text-main">{hTxt.emptyTitle}</h2>
          <p className="text-sm text-muted max-w-[460px] mx-auto">{hTxt.emptyDesc}</p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('test-general')}
              className="btn-primary px-6 text-sm cursor-pointer"
            >
              {hTxt.firstEvalBtn}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="hidden md:block surface-card overflow-x-clip">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="surface-subtle border-b border-theme text-xs font-bold text-accent">
                    <th className="py-3.5 px-5">{hTxt.tableEval}</th>
                    <th className="py-3.5 px-5">{hTxt.tableScore}</th>
                    <th className="py-3.5 px-5">{hTxt.tableSteps}</th>
                    <th className="py-3.5 px-5">{hTxt.tableDate}</th>
                    <th className="py-3.5 px-5 text-right">{hTxt.tableActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-theme text-sm">
                  {records.map((rec) => {
                    const isConfirming = pendingDeleteId === rec.id;
                    const { doneCount, totalCount } = getStepsCounts(rec);
                    return (
                      <tr key={rec.id} className="hover:opacity-95 transition">
                        <td className="py-4 px-5 font-semibold text-main">{rec.testName}</td>
                        <td className="py-4 px-5">
                          <span className="px-3 py-1 rounded-full surface-emblem text-accent text-xs font-mono font-bold tabular-nums">
                            {rec.scoreText}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-xs font-mono font-semibold text-muted tabular-nums">
                          {doneCount} / {totalCount}
                        </td>
                        <td className="py-4 px-5 text-xs text-muted">{rec.dateText}</td>
                        <td className="py-4 px-5 text-right">
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            {rec.resultSnapshot && (
                              <button
                                type="button"
                                onClick={() => onReopenRecord(rec.id)}
                                className="px-3.5 min-h-[2.75rem] rounded-lg btn-primary text-xs cursor-pointer"
                              >
                                {hTxt.reopenBtn}
                              </button>
                            )}
                            {isConfirming ? (
                              <div
                                aria-live="polite"
                                className="inline-flex flex-wrap items-center justify-end gap-2"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteRecord(rec.id);
                                    setPendingDeleteId(null);
                                  }}
                                  className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold cursor-pointer"
                                >
                                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                  <span>{hTxt.confirmDeleteBtn}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(null)}
                                  className="px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg btn-secondary text-xs cursor-pointer"
                                >
                                  {hTxt.cancelBtn}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(rec.id)}
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg btn-secondary text-xs cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>{hTxt.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="md:hidden space-y-3">
            {records.map((rec) => {
              const isConfirming = pendingDeleteId === rec.id;
              const { doneCount, totalCount } = getStepsCounts(rec);
              return (
                <article key={rec.id} className="surface-card p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base text-main truncate">{rec.testName}</h3>
                      <p className="text-xs text-muted tabular-nums">
                        {rec.dateText} · {doneCount}/{totalCount}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full surface-emblem text-accent text-xs font-mono font-bold shrink-0 tabular-nums">
                      {rec.scoreText}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-theme">
                    {rec.resultSnapshot && (
                      <button
                        type="button"
                        onClick={() => onReopenRecord(rec.id)}
                        className="px-3.5 min-h-[3rem] rounded-lg btn-primary text-xs cursor-pointer"
                      >
                        {hTxt.reopenBtn}
                      </button>
                    )}
                    {isConfirming ? (
                      <div
                        aria-live="polite"
                        className="inline-flex flex-wrap items-center justify-end gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteRecord(rec.id);
                            setPendingDeleteId(null);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold cursor-pointer"
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{hTxt.confirmDeleteBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg btn-secondary text-xs cursor-pointer"
                        >
                          {hTxt.cancelBtn}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(rec.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[3rem] min-w-[3rem] rounded-lg btn-secondary text-xs cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{hTxt.deleteBtn}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

interface AuthViewProps {
  mode: 'login' | 'registro';
  locale: LocaleBundle;
  onLogin: (email: string) => void;
  onValidationError: (msg: string) => void;
  onNavigate: (v: ViewName) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  mode,
  locale,
  onLogin,
  onValidationError,
  onNavigate,
}) => {
  const isLogin = mode === 'login';
  const aTxt = locale.auth;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [gdprChecked, setGdprChecked] = useState(false);
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean; gdpr?: boolean }>({});
  const [submitted, setSubmitted] = useState(false);

  const emailClean = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  const emailErrorMsg = !emailClean
    ? aTxt.emailRequired
    : !emailRegex.test(emailClean)
      ? aTxt.emailErr
      : '';

  const minPassLen = isLogin ? 6 : 12;
  const passErrorMsg = !password
    ? aTxt.passRequired
    : password.length < minPassLen
      ? isLogin
        ? aTxt.passTooShortLogin
        : aTxt.passTooShortReg
      : '';

  const gdprErrorMsg = !isLogin && !gdprChecked ? aTxt.gdprRequired : '';

  const showEmailErr = (submitted || touched.email) && !!emailErrorMsg;
  const showPassErr = (submitted || touched.password) && !!passErrorMsg;
  const showGdprErr = (submitted || touched.gdpr) && !!gdprErrorMsg;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (emailErrorMsg) {
      onValidationError(emailErrorMsg);
      return;
    }
    if (passErrorMsg) {
      onValidationError(passErrorMsg);
      return;
    }
    if (gdprErrorMsg) {
      onValidationError(gdprErrorMsg);
      return;
    }

    onLogin(emailClean);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center view-transition">
      <section className="lg:col-span-5 surface-card p-4 sm:p-7 lg:p-9 space-y-4 sm:space-y-5">
        <BrandLogo variant="header" />
        <p className="text-fluid-h1 font-display font-extrabold text-main leading-tight headline-balance">
          {isLogin ? aTxt.loginHeroTitle : aTxt.regHeroTitle}
        </p>
        <p className="text-sm text-muted leading-relaxed">
          {isLogin ? aTxt.loginHeroSub : aTxt.regHeroSub}
        </p>
        <ul className="space-y-2.5 pt-2 text-xs sm:text-sm font-medium text-main">
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{aTxt.pillar1}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{aTxt.pillar2}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{aTxt.pillar3}</span>
          </li>
        </ul>
      </section>

      <section className="lg:col-span-7 surface-card p-4 sm:p-7 lg:p-9 space-y-5 sm:space-y-6">
        <div className="space-y-1">
          <h1 className="text-fluid-h1 font-display font-extrabold text-main">
            {isLogin ? aTxt.loginTitle : aTxt.regTitle}
          </h1>
          <p className="text-sm text-muted">{isLogin ? aTxt.loginSub : aTxt.regSub}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="block text-sm font-semibold text-main">
              {aTxt.emailLabel} <span className="text-rose-700 dark:text-rose-300">*</span>
            </label>
            <div className="relative">
              <input
                id="auth-email"
                type="email"
                required
                aria-invalid={showEmailErr}
                value={email}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className={`w-full min-h-[2.75rem] py-2 pl-3.5 ${
                  showEmailErr ? 'pr-10 field-input-error' : 'pr-3.5'
                } rounded-xl field-input text-sm`}
              />
              {showEmailErr && (
                <AlertCircle
                  className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </div>
            {showEmailErr && (
              <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{emailErrorMsg}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="block text-sm font-semibold text-main">
              {isLogin ? aTxt.passLabel : aTxt.createPassLabel}{' '}
              <span className="text-rose-700 dark:text-rose-300">*</span>
            </label>
            <div
              className={`flex items-center gap-1 rounded-xl field-input focus-within:ring-2 focus-within:ring-[#2DD4BF] ${
                showPassErr ? 'field-input-error' : ''
              }`}
            >
              <input
                id="auth-password"
                type={showPass ? 'text' : 'password'}
                required
                aria-invalid={showPassErr}
                value={password}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="flex-1 min-w-0 bg-transparent min-h-[2.75rem] py-2 pl-3.5 pr-1 text-sm text-main focus:outline-none rounded-l-xl"
              />
              {showPassErr && (
                <AlertCircle
                  className="w-4 h-4 text-[var(--error-text)] shrink-0"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="px-2.5 py-1.5 mr-1 rounded-lg text-xs font-bold text-accent hover:opacity-80 shrink-0 cursor-pointer"
              >
                {showPass ? aTxt.hide : aTxt.show}
              </button>
            </div>
            {showPassErr ? (
              <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{passErrorMsg}</span>
              </p>
            ) : (
              !isLogin && (
                <p
                  className={`text-xs ${
                    password.length >= 12
                      ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                      : 'text-muted'
                  }`}
                >
                  {password.length >= 12 ? aTxt.passHintStrong : aTxt.passHintDefault}
                </p>
              )
            )}
          </div>

          {!isLogin && (
            <div className="space-y-1.5 pt-1">
              <label
                className={`flex items-start gap-2.5 text-xs text-main cursor-pointer p-2.5 rounded-xl border transition ${
                  showGdprErr
                    ? 'border-[var(--error-border)] bg-[var(--error-bg)]'
                    : 'border-transparent'
                }`}
              >
                <input
                  type="checkbox"
                  required
                  aria-invalid={showGdprErr}
                  checked={gdprChecked}
                  onChange={(e) => {
                    setGdprChecked(e.target.checked);
                    setTouched((t) => ({ ...t, gdpr: true }));
                  }}
                  className="w-4 h-4 mt-0.5 accent-[#26B3AC] shrink-0"
                />
                <span>
                  {aTxt.gdprCheckPrefix}{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('privacidad')}
                    className="font-bold text-accent underline cursor-pointer"
                  >
                    {aTxt.gdprCheckLink}
                  </button>
                  . <span className="text-rose-700 dark:text-rose-300">*</span>
                </span>
              </label>
              {showGdprErr && (
                <p role="alert" className="field-error-msg flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{gdprErrorMsg}</span>
                </p>
              )}
            </div>
          )}

          <div className="pt-2 space-y-3">
            <button type="submit" className="w-full btn-primary px-4 text-sm cursor-pointer">
              {isLogin ? aTxt.enterBtn : aTxt.registerBtn}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full btn-secondary px-4 text-sm cursor-pointer"
            >
              {aTxt.continueGuest}
            </button>
          </div>
        </form>

        <div className="pt-3 border-t border-theme text-center text-xs">
          {isLogin ? (
            <button
              type="button"
              onClick={() => onNavigate('registro')}
              className="font-bold text-accent hover:underline cursor-pointer"
            >
              {aTxt.noAccount}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="font-bold text-accent hover:underline cursor-pointer"
            >
              {aTxt.hasAccount}
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
