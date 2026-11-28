import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  HelpCircle,
  Info,
} from 'lucide-react';
import { LocaleBundle, fmt } from '../data/content';
import { TEFormState, TEResult, TGAnswers, TGResult, UserProfile, ViewName } from '../types';
import { ActionItemRow } from '../components/ActionChecklist';
import { ScoreGauge, StatusBadge, TermChip } from '../components/SharedUI';
import {
  computeStepPointsMap,
  validateAge,
  validateDomain,
  validateMultiEmails,
} from '../utils/scoring';

interface TestGeneralViewProps {
  locale: LocaleBundle;
  step: number;
  answers: TGAnswers;
  onSetStep: (s: number) => void;
  onSetAnswer: <K extends keyof TGAnswers>(key: K, val: TGAnswers[K]) => void;
  onFinish: () => void;
}

const STEP_REQUIRED_KEYS: Record<number, Array<keyof TGAnswers>> = {
  1: ['socialUsage', 'postsCount', 'profilePrivate'],
  2: ['aiSensitive', 'aiVerify'],
  3: ['passwordReuse', 'twoFactor'],
};

const ALL_TG_KEYS: Array<keyof TGAnswers> = [
  'socialUsage',
  'postsCount',
  'profilePrivate',
  'aiSensitive',
  'aiVerify',
  'passwordReuse',
  'twoFactor',
];

export const TestGeneralView: React.FC<TestGeneralViewProps> = ({
  locale,
  step,
  answers,
  onSetStep,
  onSetAnswer,
  onFinish,
}) => {
  const tg = locale.tg;
  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;
  const [stepErrors, setStepErrors] = useState<Array<keyof TGAnswers>>([]);

  const questionTitleByKey: Record<keyof TGAnswers, string> = {
    socialUsage: tg.q1.replace(/\s*\*$/, ''),
    postsCount: tg.q2.replace(/\s*\*$/, ''),
    profilePrivate: tg.q3.replace(/\s*\*$/, ''),
    aiSensitive: tg.q4.replace(/\s*\*$/, ''),
    aiVerify: tg.q5.replace(/\s*\*$/, ''),
    passwordReuse: tg.q6.replace(/\s*\*$/, ''),
    twoFactor: tg.q7.replace(/\s*\*$/, ''),
  };

  const handleSelectOption = <K extends keyof TGAnswers>(key: K, val: TGAnswers[K]) => {
    onSetAnswer(key, val);
    setStepErrors((prev) => prev.filter((item) => item !== key));
  };

  const handleNextStep = () => {
    const reqKeys = STEP_REQUIRED_KEYS[step] || [];
    const missing = reqKeys.filter((k) => answers[k] === null);
    if (missing.length > 0) {
      setStepErrors(missing);
      return;
    }
    setStepErrors([]);
    onSetStep(step + 1);
  };

  const handleFinishClick = () => {
    const stepMissing = (STEP_REQUIRED_KEYS[step] || []).filter((k) => answers[k] === null);
    if (stepMissing.length > 0) {
      setStepErrors(stepMissing);
      return;
    }

    const anyMissing = ALL_TG_KEYS.filter((k) => answers[k] === null);
    if (anyMissing.length > 0) {
      const firstIncompleteStep = [1, 2, 3].find((s) =>
        STEP_REQUIRED_KEYS[s].some((k) => answers[k] === null),
      );
      if (firstIncompleteStep) {
        onSetStep(firstIncompleteStep);
        setStepErrors(STEP_REQUIRED_KEYS[firstIncompleteStep].filter((k) => answers[k] === null));
      } else {
        setStepErrors(anyMissing);
      }
      return;
    }

    setStepErrors([]);
    onFinish();
  };

  const radioOption = <K extends keyof TGAnswers>(
    key: K,
    val: TGAnswers[K],
    label: string,
  ) => {
    const checked = answers[key] === val;
    return (
      <label
        key={String(val)}
        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition min-w-0 ${
          checked
            ? 'surface-emblem border-sky-500 dark:border-teal-400 font-semibold text-main'
            : 'surface-card hover:opacity-95 text-main'
        }`}
      >
        <input
          type="radio"
          name={String(key)}
          value={String(val)}
          checked={checked}
          onChange={() => handleSelectOption(key, val)}
          className="w-4 h-4 accent-[#26B3AC] shrink-0"
        />
        <span className="text-sm leading-snug">{label}</span>
      </label>
    );
  };

  const postsOpts: Array<{ val: TGAnswers['postsCount']; label: string }> = [
    { val: '<10', label: '< 10' },
    { val: '10-49', label: '10 – 49' },
    { val: '+50', label: '+ 50' },
  ];

  const isMissing = (k: keyof TGAnswers) => stepErrors.includes(k);

  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2">
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{tg.title}</h1>
        <p className="text-sm sm:text-base text-muted">{tg.sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 surface-card p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-accent">
              <span>{fmt(tg.stepLabel, { step })}</span>
              <span className="font-mono tabular-nums">{fmt(tg.completedLabel, { pct })}</span>
            </div>
            <div className="w-full h-2.5 rounded-full surface-emblem overflow-hidden">
              <div
                className="bg-[#2DD4BF] h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-center text-xs font-semibold">
              {[1, 2, 3].map((sIdx) => (
                <button
                  key={sIdx}
                  type="button"
                  onClick={() => {
                    setStepErrors([]);
                    onSetStep(sIdx);
                  }}
                  className={`py-2 px-3 rounded-lg cursor-pointer transition min-h-[2.5rem] ${
                    step === sIdx ? 'btn-primary' : 'surface-subtle text-muted hover:text-main'
                  }`}
                >
                  {tg.steps[sIdx - 1]}
                </button>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('socialUsage')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q1}</legend>
                <div className="space-y-2">
                  {tg.q1Opts.map((o) => radioOption('socialUsage', o.val, o.label))}
                </div>
                {isMissing('socialUsage') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>

              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('postsCount')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q2}</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {postsOpts.map((o) => radioOption('postsCount', o.val, o.label))}
                </div>
                {isMissing('postsCount') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>

              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('profilePrivate')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q3}</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {tg.q3Opts.map((o) => radioOption('profilePrivate', o.val, o.label))}
                </div>
                {isMissing('profilePrivate') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('aiSensitive')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q4}</legend>
                <div className="space-y-2">
                  {tg.q4Opts.map((o) => radioOption('aiSensitive', o.val, o.label))}
                </div>
                {isMissing('aiSensitive') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>

              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('aiVerify')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q5}</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {tg.q5Opts.map((o) => radioOption('aiVerify', o.val, o.label))}
                </div>
                {isMissing('aiVerify') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('passwordReuse')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q6}</legend>
                <div className="space-y-2">
                  {tg.q6Opts.map((o) => radioOption('passwordReuse', o.val, o.label))}
                </div>
                {isMissing('passwordReuse') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>

              <fieldset
                className={`space-y-2.5 rounded-xl transition ${
                  isMissing('twoFactor')
                    ? 'p-3.5 border border-[var(--error-border)] bg-[var(--error-bg)]'
                    : ''
                }`}
              >
                <legend className="font-display font-bold text-base text-main">{tg.q7}</legend>
                <div className="space-y-2">
                  {tg.q7Opts.map((o) => radioOption('twoFactor', o.val, o.label))}
                </div>
                {isMissing('twoFactor') && (
                  <p className="field-error-msg flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tg.missingOptionMsg}</span>
                  </p>
                )}
              </fieldset>
            </div>
          )}

          {stepErrors.length > 0 && (
            <div
              role="alert"
              aria-live="assertive"
              className="p-4 rounded-xl bg-[var(--error-bg)] border-2 border-[var(--error-border)] text-[var(--error-text)] space-y-2"
            >
              <div className="flex items-start gap-2 font-bold text-sm">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tg.validationAlertTitle}</span>
              </div>
              <ul className="list-disc pl-6 space-y-1 text-xs sm:text-sm font-medium">
                {stepErrors.map((k) => (
                  <li key={k}>{questionTitleByKey[k]}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-theme flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">{tg.reviewNote}</p>
            <div className="flex flex-wrap items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setStepErrors([]);
                    onSetStep(step - 1);
                  }}
                  className="btn-secondary px-5 text-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tg.prevBtn}</span>
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="btn-primary px-6 text-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{tg.nextBtn}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishClick}
                  className="btn-primary px-6 text-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{tg.finishBtn}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="surface-card p-4 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-fluid-h2 text-main">{tg.sideTitle}</h2>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl surface-subtle">
                <p className="font-bold text-accent">{tg.side1Title}</p>
                <p className="text-muted mt-0.5">{tg.side1Desc}</p>
              </div>
              <div className="p-3.5 rounded-xl surface-subtle">
                <p className="font-bold text-accent">{tg.side2Title}</p>
                <p className="text-muted mt-0.5">{tg.side2Desc}</p>
              </div>
              <div className="p-3.5 rounded-xl surface-subtle">
                <p className="font-bold text-accent">{tg.side3Title}</p>
                <p className="text-muted mt-0.5">{tg.side3Desc}</p>
              </div>
            </div>
          </div>

          <div className="surface-card p-4 sm:p-6 space-y-1.5">
            <h3 className="font-display font-bold text-sm text-main">{tg.zkTitle}</h3>
            <p className="text-xs text-muted leading-relaxed">{tg.zkDesc}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

interface TGResultsViewProps {
  locale: LocaleBundle;
  result: TGResult;
  user: UserProfile | null;
  completedSteps: Record<string, boolean>;
  onToggleStep: (stepKey: string, checked: boolean, el: HTMLInputElement) => void;
  onNavigate: (v: ViewName) => void;
  onRepeatTest: () => void;
  onLeaveResults: () => void;
}

export const TGResultsView: React.FC<TGResultsViewProps> = ({
  locale,
  result,
  user,
  completedSteps,
  onToggleStep,
  onNavigate,
  onRepeatTest,
  onLeaveResults,
}) => {
  const rTxt = locale.results;
  const totalSteps = result.categories.length;
  const completedStepsCount = result.categories.filter((cat) => !!completedSteps[cat.id]).length;
  const stepPointsMap = computeStepPointsMap(result.baseTotal, result.categories.map((c) => c.id));
  const riskTone =
    result.riskTone ?? (result.total >= 75 ? 'good' : result.total >= 50 ? 'improvable' : 'poor');

  return (
    <div className="space-y-6 sm:space-y-8 view-transition">
      <div className="surface-card p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-5 min-w-0">
          <ScoreGauge score={result.total} />
          <div className="space-y-1.5 min-w-0">
            <span className="text-xs font-bold text-accent">{rTxt.tgHeader}</span>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <h1 className="text-fluid-score font-display font-extrabold text-main tabular-nums">
                {result.total} / 100
              </h1>
              <StatusBadge tone={riskTone} text={result.riskLevel} />
              {result.bonusPoints > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-800 text-white dark:bg-emerald-950 dark:text-emerald-200 dark:border dark:border-emerald-400/60 text-xs font-bold tabular-nums">
                  {fmt(rTxt.bonusAppliedNote, { pts: result.bonusPoints })}
                </span>
              )}
            </div>
            <p className="text-xs text-muted">
              {user ? (result.updatedInHistory ? rTxt.updatedNote : rTxt.savedNote) : rTxt.guestNote}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {result.categories.map((cat) => (
          <article key={cat.id} className="surface-card p-4 sm:p-6 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-fluid-h2 text-main min-w-0">{cat.name}</h2>
              <StatusBadge tone={cat.tone} text={cat.badgeText} />
            </div>
            <p className="text-sm text-muted leading-relaxed">{cat.advice}</p>
          </article>
        ))}
      </div>

      <section className="surface-card p-4 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-fluid-h2 text-main">{rTxt.recHeading}</h2>
            <p className="text-xs sm:text-sm text-muted">{rTxt.recSubTG}</p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl surface-emblem text-accent text-xs font-bold shrink-0 self-start tabular-nums">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{fmt(rTxt.stepsProgress, { done: completedStepsCount, total: totalSteps })}</span>
          </div>
        </div>

        <div className="space-y-3">
          {result.categories.map((cat) => (
            <ActionItemRow
              key={cat.id}
              actionKey={`tg_${cat.id}`}
              actionData={cat.action}
              locale={locale}
              checked={!!completedSteps[cat.id]}
              pointsValue={stepPointsMap[cat.id] || 0}
              includePasswordChecker={cat.id === 'security'}
              onToggle={(checked, el) => onToggleStep(cat.id, checked, el)}
            />
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('test-especifico')}
            className="btn-primary px-6 text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{rTxt.continueAudit}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('guia')}
            className="btn-secondary px-5 text-sm cursor-pointer"
          >
            {rTxt.consultGuide}
          </button>
          {user && (
            <button
              type="button"
              onClick={() => onNavigate('historial')}
              className="btn-secondary px-5 text-sm cursor-pointer"
            >
              {rTxt.viewHistory}
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRepeatTest}
            className="btn-secondary px-5 text-sm cursor-pointer"
          >
            {rTxt.repeatTest}
          </button>
          <button
            type="button"
            onClick={onLeaveResults}
            className="btn-secondary px-5 text-sm cursor-pointer"
          >
            {rTxt.backHome}
          </button>
        </div>
      </div>
    </div>
  );
};

interface TestEspecificoViewProps {
  locale: LocaleBundle;
  form: TEFormState;
  onUpdateField: <K extends keyof TEFormState>(field: K, value: TEFormState[K]) => void;
  onSubmit: () => void;
  onOpenTerm: (key: string) => void;
}

export const TestEspecificoView: React.FC<TestEspecificoViewProps> = ({
  locale,
  form,
  onUpdateField,
  onSubmit,
  onOpenTerm,
}) => {
  const te = locale.te;
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [nickTipOpen, setNickTipOpen] = useState(false);

  const markTouched = (field: string) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const checks = validateMultiEmails(form.emailsText, locale);
  const invalids = checks.filter((c) => !c.valid);
  const hasInvalidEmailLines = invalids.length > 0;
  const showEmptyEmailsErr = (submitted || touched.emailsText) && checks.length === 0 && !hasInvalidEmailLines;
  const emailsHasError = hasInvalidEmailLines || showEmptyEmailsErr;

  const nameError = (submitted || touched.nombre) && !form.nombre.trim();
  const surnameError = (submitted || touched.apellidos) && !form.apellidos.trim();
  const ageError = (submitted || touched.edad || form.edad.trim().length > 0) && !validateAge(form.edad);
  const domainError =
    (submitted || touched.dominio || form.dominio.trim().length > 0) && !validateDomain(form.dominio);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit();
  };

  return (
    <div className="space-y-8 view-transition">
      <div className="space-y-2 min-w-0">
        <h1 className="text-fluid-h1 font-display font-extrabold text-main">{te.title}</h1>
        <p className="text-sm sm:text-base text-muted">{te.sub}</p>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section className="surface-card p-4 sm:p-8 space-y-5">
            <div className="border-b border-theme pb-3">
              <span className="text-xs font-bold text-accent">{te.block1Tag}</span>
              <h2 className="text-fluid-h2 font-display font-bold text-main">{te.block1Title}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5 min-w-0">
                <label htmlFor="te-nombre" className="block text-sm font-semibold text-main">
                  {te.nameLabel} <span className="text-rose-700 dark:text-rose-300">*</span>
                </label>
                <div className="relative">
                  <input
                    id="te-nombre"
                    type="text"
                    required
                    aria-invalid={nameError}
                    value={form.nombre}
                    onBlur={() => markTouched('nombre')}
                    onChange={(e) => onUpdateField('nombre', e.target.value)}
                    placeholder={te.namePlaceholder}
                    className={`w-full min-h-[2.75rem] py-2 pl-3.5 ${nameError ? 'pr-10 field-input-error' : 'pr-3.5'} rounded-xl field-input text-sm`}
                  />
                  {nameError && (
                    <AlertCircle
                      className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                </div>
                {nameError && (
                  <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{te.nameRequired}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5 min-w-0">
                <label htmlFor="te-edad" className="block text-sm font-semibold text-main">
                  {te.ageLabel}{' '}
                  <span className="text-xs font-normal text-muted">{te.optionalTag}</span>
                </label>
                <div className="relative">
                  <input
                    id="te-edad"
                    type="number"
                    min={14}
                    max={120}
                    aria-invalid={ageError}
                    value={form.edad}
                    onBlur={() => markTouched('edad')}
                    onChange={(e) => onUpdateField('edad', e.target.value)}
                    placeholder={te.agePlaceholder}
                    className={`w-full min-h-[2.75rem] py-2 pl-3.5 ${ageError ? 'pr-9 field-input-error' : 'pr-3.5'} rounded-xl field-input text-sm`}
                  />
                  {ageError && (
                    <AlertCircle
                      className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                </div>
                {ageError && (
                  <p role="alert" className="field-error-msg flex items-start gap-1.5 mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{te.ageInvalid}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <label htmlFor="te-apellidos" className="block text-sm font-semibold text-main">
                {te.surnameLabel} <span className="text-rose-700 dark:text-rose-300">*</span>
              </label>
              <div className="relative">
                <input
                  id="te-apellidos"
                  type="text"
                  required
                  aria-invalid={surnameError}
                  value={form.apellidos}
                  onBlur={() => markTouched('apellidos')}
                  onChange={(e) => onUpdateField('apellidos', e.target.value)}
                  placeholder={te.surnamePlaceholder}
                  className={`w-full min-h-[2.75rem] py-2 pl-3.5 ${surnameError ? 'pr-10 field-input-error' : 'pr-3.5'} rounded-xl field-input text-sm`}
                />
                {surnameError && (
                  <AlertCircle
                    className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
              {surnameError && (
                <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{te.surnameRequired}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="te-emails" className="block text-sm font-semibold text-main">
                  {te.emailsLabel} <span className="text-rose-700 dark:text-rose-300">*</span>
                </label>
                <span className="text-xs text-muted">{te.emailsHint}</span>
              </div>
              <div className="relative">
                <textarea
                  id="te-emails"
                  rows={3}
                  required
                  aria-invalid={emailsHasError}
                  value={form.emailsText}
                  onBlur={() => markTouched('emailsText')}
                  onChange={(e) => onUpdateField('emailsText', e.target.value)}
                  placeholder={'usuario@ejemplo.com\notro.correo@dominio.es'}
                  className={`w-full p-3.5 ${emailsHasError ? 'pr-10 field-input-error' : ''} rounded-xl field-input text-sm`}
                />
                {emailsHasError && (
                  <AlertCircle
                    className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>

              {checks.length > 0 && !hasInvalidEmailLines && (
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 mt-1.5">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{fmt(te.emailsValidMsg, { n: checks.length })}</span>
                </p>
              )}

              {showEmptyEmailsErr && (
                <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{te.emailsRequired}</span>
                </p>
              )}

              {hasInvalidEmailLines && (
                <ul
                  role="alert"
                  className="mt-2 space-y-1.5 text-xs text-[var(--error-text)] bg-[var(--error-bg)] border border-[var(--error-border)] rounded-xl p-3"
                >
                  {invalids.map((err) => (
                    <li key={err.line} className="flex items-start gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>
                          {te.linePrefix} {err.line}
                        </strong>{' '}
                        (&ldquo;{err.value}&rdquo;): {err.reason}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="surface-card p-4 sm:p-8 space-y-5">
            <div className="border-b border-theme pb-3">
              <span className="text-xs font-bold text-accent">{te.block2Tag}</span>
              <h2 className="text-fluid-h2 font-display font-bold text-main">{te.block2Title}</h2>
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="te-nick" className="block text-sm font-semibold text-main">
                  {te.nickLabel}{' '}
                  <span className="text-xs font-normal text-muted">{te.optionalTag}</span>
                </label>
                <div
                  className="relative"
                  onMouseEnter={() => setNickTipOpen(true)}
                  onMouseLeave={() => setNickTipOpen(false)}
                >
                  <button
                    type="button"
                    aria-label={te.nickHelpAria}
                    aria-expanded={nickTipOpen}
                    onClick={() => setNickTipOpen((prev) => !prev)}
                    onBlur={() => setNickTipOpen(false)}
                    className="w-6 h-6 rounded-full surface-emblem text-accent text-xs font-bold flex items-center justify-center cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {nickTipOpen && (
                    <div
                      role="tooltip"
                      className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-8 w-64 max-w-[calc(100vw-3rem)] p-3 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border border-slate-700 dark:border-slate-300 text-xs shadow-xl z-20 leading-relaxed"
                    >
                      {te.nickTooltip}
                    </div>
                  )}
                </div>
              </div>
              <input
                id="te-nick"
                type="text"
                value={form.nick}
                onChange={(e) => onUpdateField('nick', e.target.value)}
                placeholder={te.nickPlaceholder}
                className="w-full min-h-[2.75rem] py-2 px-3.5 rounded-xl field-input text-sm"
              />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="te-dominio" className="block text-sm font-semibold text-main">
                  {te.domainLabel}{' '}
                  <span className="text-xs font-normal text-muted">{te.optionalTag}</span>
                </label>
                <TermChip termKey="whois" locale={locale} onOpenTerm={onOpenTerm} />
              </div>
              <div className="relative">
                <input
                  id="te-dominio"
                  type="text"
                  aria-invalid={domainError}
                  value={form.dominio}
                  onBlur={() => markTouched('dominio')}
                  onChange={(e) => onUpdateField('dominio', e.target.value)}
                  placeholder={te.domainPlaceholder}
                  className={`w-full min-h-[2.75rem] py-2 pl-3.5 ${domainError ? 'pr-10 field-input-error' : 'pr-3.5'} rounded-xl field-input text-sm`}
                />
                {domainError && (
                  <AlertCircle
                    className="w-4 h-4 text-[var(--error-text)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
              {domainError && (
                <p role="alert" className="field-error-msg flex items-center gap-1.5 mt-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{te.domainInvalid}</span>
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl surface-subtle text-xs text-muted space-y-1 leading-relaxed">
              <p className="font-bold text-main">{te.privacyNoteTitle}</p>
              <p>{te.privacyNoteDesc}</p>
            </div>
          </section>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-primary px-8 text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{te.submitBtn}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};

interface TEResultsViewProps {
  locale: LocaleBundle;
  result: TEResult;
  user: UserProfile | null;
  completedSteps: Record<string, boolean>;
  onToggleStep: (stepKey: string, checked: boolean, el: HTMLInputElement) => void;
  onNavigate: (v: ViewName) => void;
  onLeaveResults: () => void;
}

export const TEResultsView: React.FC<TEResultsViewProps> = ({
  locale,
  result,
  user,
  completedSteps,
  onToggleStep,
  onNavigate,
  onLeaveResults,
}) => {
  const rTxt = locale.results;

  const allStepKeys: string[] = [];
  result.findings.forEach((item) => {
    item.actions.forEach((_, idx) => allStepKeys.push(`${item.id}_${idx}`));
  });
  const totalSteps = allStepKeys.length;
  const completedStepsCount = allStepKeys.filter((k) => !!completedSteps[k]).length;
  const stepPointsMap = computeStepPointsMap(result.baseScorePct, allStepKeys);

  return (
    <div className="space-y-6 sm:space-y-8 view-transition">
      <div className="surface-card p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-5 min-w-0">
          <ScoreGauge score={result.scorePct} />
          <div className="space-y-1.5 min-w-0">
            <span className="text-xs font-bold text-accent">{rTxt.teHeader}</span>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <h1 className="text-fluid-score font-display font-extrabold text-main tabular-nums">
                {result.scorePct} / 100
              </h1>
              <span className="text-xs font-semibold text-muted">
                {fmt(rTxt.indicatorsSafe, {
                  safe: result.protectedCount,
                  total: result.totalCount,
                })}
              </span>
              {result.bonusPoints > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-800 text-white dark:bg-emerald-950 dark:text-emerald-200 dark:border dark:border-emerald-400/60 text-xs font-bold tabular-nums">
                  {fmt(rTxt.bonusAppliedNote, { pts: result.bonusPoints })}
                </span>
              )}
            </div>
            <p className="text-xs text-muted">
              {user ? (result.updatedInHistory ? rTxt.updatedNote : rTxt.savedNote) : rTxt.guestNote}
            </p>
          </div>
        </div>
      </div>

      <div
        role="note"
        className="notice-info-banner p-4 sm:p-5 flex items-start gap-3.5"
      >
        <Info className="w-5 h-5 shrink-0 mt-0.5 text-accent" aria-hidden="true" />
        <div className="space-y-1 min-w-0">
          <p className="font-display font-bold text-sm">{rTxt.auditTransparencyTitle}</p>
          <p className="text-xs sm:text-sm leading-relaxed">{rTxt.auditTransparencyDesc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {result.findings.map((item) => (
          <article key={item.id} className="surface-card p-4 sm:p-6 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-fluid-h2 text-main min-w-0">{item.title}</h2>
              <StatusBadge tone={item.tone} text={item.badgeText} />
            </div>
            <p className="text-xs font-mono text-accent break-all">{item.detail}</p>
            <p className="text-sm text-muted leading-relaxed">{item.summary}</p>
          </article>
        ))}
      </div>

      <section className="surface-card p-4 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-fluid-h2 text-main">{rTxt.recHeading}</h2>
            <p className="text-xs sm:text-sm text-muted">{rTxt.recSubTE}</p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl surface-emblem text-accent text-xs font-bold shrink-0 self-start tabular-nums">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{fmt(rTxt.stepsProgress, { done: completedStepsCount, total: totalSteps })}</span>
          </div>
        </div>

        <div className="space-y-3">
          {result.findings.map((item) =>
            item.actions.map((act, idx) => {
              const stepKey = `${item.id}_${idx}`;
              return (
                <ActionItemRow
                  key={stepKey}
                  actionKey={`te_${stepKey}`}
                  actionData={act}
                  locale={locale}
                  checked={!!completedSteps[stepKey]}
                  pointsValue={stepPointsMap[stepKey] || 0}
                  includePasswordChecker={item.id === 'email' && idx === 0}
                  onToggle={(checked, el) => onToggleStep(stepKey, checked, el)}
                />
              );
            }),
          )}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('guia')}
            className="btn-primary px-6 text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{rTxt.consultGuide}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          {user && (
            <button
              type="button"
              onClick={() => onNavigate('historial')}
              className="btn-secondary px-5 text-sm cursor-pointer"
            >
              {rTxt.viewHistory}
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('test-especifico')}
            className="btn-secondary px-5 text-sm cursor-pointer"
          >
            {rTxt.repeatAudit}
          </button>
          <button
            type="button"
            onClick={onLeaveResults}
            className="btn-secondary px-5 text-sm cursor-pointer"
          >
            {rTxt.backHome}
          </button>
        </div>
      </div>
    </div>
  );
};
