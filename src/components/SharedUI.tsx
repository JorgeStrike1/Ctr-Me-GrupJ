import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import { LOGO_SRC, LocaleBundle } from '../data/content';
import { BadgeTone } from '../types';

interface BrandLogoProps {
  variant?: 'header' | 'hero';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center gap-2 font-display font-extrabold tracking-tight select-none ${
          variant === 'hero' ? 'text-2xl sm:text-3xl' : 'text-lg'
        } ${className}`}
      >
        <span className="text-[#0D2535] dark:text-white">Ctrl+</span>
        <span className="text-[#0e6b66] dark:text-[#2dd4bf]">Me</span>
      </span>
    );
  }

  return (
    <span
      className={`logo-brand-frame shrink-0 ${
        variant === 'hero' ? 'px-5 py-4 sm:px-7 sm:py-5 rounded-2xl' : 'px-2.5 py-1'
      } ${className}`}
    >
      <img
        src={LOGO_SRC}
        alt="Ctrl+Me"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={
          variant === 'hero'
            ? 'w-40 sm:w-52 h-auto object-contain block select-none'
            : 'h-10 sm:h-12 min-w-[3rem] w-auto object-contain block select-none'
        }
      />
    </span>
  );
};

interface StatusBadgeProps {
  tone: BadgeTone;
  text: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ tone, text }) => {
  const styles: Record<BadgeTone, string> = {
    good: 'bg-emerald-800 text-white dark:bg-emerald-950/90 dark:text-emerald-200 dark:border dark:border-emerald-400/60',
    improvable: 'bg-amber-800 text-white dark:bg-amber-950/90 dark:text-amber-200 dark:border dark:border-amber-400/60',
    poor: 'bg-rose-800 text-white dark:bg-rose-950/90 dark:text-rose-200 dark:border dark:border-rose-400/60',
  };

  const Icon = tone === 'good' ? CheckCircle2 : tone === 'improvable' ? AlertCircle : AlertTriangle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${styles[tone]}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
};

interface TermChipProps {
  termKey: string;
  locale: LocaleBundle;
  onOpenTerm: (key: string) => void;
}

export const TermChip: React.FC<TermChipProps> = ({ termKey, locale, onOpenTerm }) => {
  const entry = locale.glossary.find((g) => g.key === termKey);
  if (!entry) return null;

  return (
    <button
      type="button"
      onClick={() => onOpenTerm(termKey)}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg surface-emblem text-accent text-xs font-bold hover:opacity-85 transition cursor-pointer max-w-full text-left"
    >
      <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{entry.term}</span>
    </button>
  );
};

interface ScoreGaugeProps {
  score: number;
  label?: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    clamped >= 75
      ? '#10B981'
      : clamped >= 50
        ? '#F59E0B'
        : '#EF4444';

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center" aria-hidden="true">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-slate-200 dark:text-slate-700"
        />
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <span className="absolute font-mono font-bold text-base sm:text-lg text-main tabular-nums">
        {clamped}%
      </span>
    </div>
  );
};
