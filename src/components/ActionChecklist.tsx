import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ExternalLink, Lock, Video } from 'lucide-react';
import { LocaleBundle, fmt } from '../data/content';
import { ActionItemData } from '../types';
import { evaluatePasswordStrength } from '../utils/scoring';

interface PasswordCheckerProps {
  id: string;
  locale: LocaleBundle;
}

export const PasswordChecker: React.FC<PasswordCheckerProps> = ({ id, locale }) => {
  const [value, setValue] = useState('');
  const rTxt = locale.results;
  const strength = evaluatePasswordStrength(value);

  const feedbackText = !value
    ? rTxt.pwdDefault
    : strength.score <= 1
      ? rTxt.pwdLow
      : strength.score <= 3
        ? rTxt.pwdMed
        : rTxt.pwdHigh;

  const feedbackClass = !value
    ? 'text-muted'
    : strength.score <= 1
      ? 'text-rose-700 dark:text-rose-300 font-semibold'
      : strength.score <= 3
        ? 'text-amber-700 dark:text-amber-300 font-semibold'
        : 'text-emerald-700 dark:text-emerald-300 font-semibold';

  const ruleBadge = (ok: boolean, label: string) => (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md border ${
        ok
          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-500/50'
          : 'surface-subtle text-muted'
      }`}
    >
      {ok && <Check className="w-3 h-3" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );

  return (
    <div className="mt-3 p-3.5 sm:p-4 rounded-xl surface-card space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-display font-bold text-main flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          <span>{rTxt.pwdTitle}</span>
        </label>
        <span className="text-xs font-medium text-muted">{rTxt.pwdLocal}</span>
      </div>

      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={rTxt.pwdPlaceholder}
        className="w-full min-h-[2.75rem] py-2 px-3.5 rounded-lg field-input text-xs sm:text-sm"
      />

      <div className="flex flex-wrap gap-1.5 pt-0.5">
        {ruleBadge(strength.hasLen, rTxt.pwdRuleLen)}
        {ruleBadge(strength.hasCase, rTxt.pwdRuleCase)}
        {ruleBadge(strength.hasNum, rTxt.pwdRuleNum)}
        {ruleBadge(strength.hasSym, rTxt.pwdRuleSym)}
      </div>

      <p className={`text-xs ${feedbackClass}`}>{feedbackText}</p>
    </div>
  );
};

interface ActionItemRowProps {
  actionKey: string;
  actionData: ActionItemData;
  locale: LocaleBundle;
  checked: boolean;
  pointsValue: number;
  includePasswordChecker?: boolean;
  onToggle: (checked: boolean, el: HTMLInputElement) => void;
}

export const ActionItemRow: React.FC<ActionItemRowProps> = ({
  actionKey,
  actionData,
  locale,
  checked,
  pointsValue,
  includePasswordChecker = false,
  onToggle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const rTxt = locale.results;

  const pointsBadgeText = checked
    ? fmt(rTxt.pointsEarnedBadge, { pts: pointsValue })
    : fmt(rTxt.pointsGainBadge, { pts: pointsValue });

  return (
    <div
      className={`rounded-xl surface-subtle p-3.5 sm:p-4 space-y-2.5 transition ${
        checked ? 'border-emerald-600/60 dark:border-emerald-400/50' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1.5 flex-1 min-w-0">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => onToggle(e.target.checked, e.currentTarget)}
              className="w-5 h-5 mt-0.5 accent-[#26B3AC] rounded cursor-pointer shrink-0"
            />
            <span
              className={`font-display font-bold text-sm leading-snug ${
                checked ? 'line-through text-muted' : 'text-main'
              }`}
            >
              {actionData.title}
            </span>
          </label>
          {actionData.summary && (
            <p className="text-xs sm:text-sm text-muted leading-relaxed pl-0 sm:pl-8">{actionData.summary}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 sm:shrink-0 sm:self-start max-w-full">
          {pointsValue > 0 && (
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tabular-nums whitespace-nowrap shrink-0 ${
                checked
                  ? 'bg-emerald-800 text-white dark:bg-emerald-950 dark:text-emerald-200 dark:border dark:border-emerald-400/60'
                  : 'surface-emblem text-accent'
              }`}
            >
              {pointsBadgeText}
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="min-h-[2.25rem] py-1.5 px-3 rounded-lg btn-secondary text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>{isOpen ? rTxt.hideDetail : rTxt.showDetail}</span>
            {isOpen ? (
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="pt-3 border-t border-theme space-y-3 view-transition">
          <p className="text-xs sm:text-sm text-main leading-relaxed">{actionData.detail}</p>

          {includePasswordChecker && <PasswordChecker id={`pwd-check-${actionKey}`} locale={locale} />}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <a
              href={actionData.resourceUrl || 'https://www.incibe.es'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 min-h-[2.5rem] py-2 rounded-lg surface-emblem text-accent text-xs font-bold leading-snug max-w-full hover:opacity-85 transition"
            >
              {actionData.resourceType === 'video' && (
                <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="break-words">{actionData.resourceLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
