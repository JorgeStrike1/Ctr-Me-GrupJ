import { LocaleBundle, RESOURCE_URLS, fmt } from '../data/content';
import {
  AuditFinding,
  BadgeTone,
  EmailCheckResult,
  LangCode,
  TEResult,
  TEFormState,
  TGAnswers,
  TGResult,
} from '../types';

export function computeStepPointsMap(baseScore: number, stepKeys: string[]): Record<string, number> {
  const map: Record<string, number> = {};
  if (!Array.isArray(stepKeys) || stepKeys.length === 0) return map;
  const maxGain = Math.max(0, 100 - baseScore);
  const count = stepKeys.length;
  const eachGain = maxGain > 0 ? Math.max(2, Math.round(maxGain / count)) : 3;
  stepKeys.forEach((k) => {
    map[k] = eachGain;
  });
  return map;
}

export function formatExecutionDate(lang: LangCode, dateObj = new Date()): string {
  const localeMap: Record<LangCode, string> = {
    ES: 'es-ES',
    EN: 'en-GB',
    CA: 'ca-ES',
    EU: 'eu-ES',
  };
  return dateObj.toLocaleString(localeMap[lang] || 'es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function validateMultiEmails(rawText: string, locale: LocaleBundle): EmailCheckResult[] {
  const teTxt = locale.te;
  const lines = rawText.split('\n');
  const results: EmailCheckResult[] = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const lineNum = idx + 1;
    if (!trimmed.includes('@')) {
      results.push({ line: lineNum, value: trimmed, valid: false, reason: teTxt.errNoAt });
    } else {
      const parts = trimmed.split('@');
      if (!parts[0]) {
        results.push({ line: lineNum, value: trimmed, valid: false, reason: teTxt.errNoUser });
      } else if (!parts[1] || !parts[1].includes('.')) {
        results.push({ line: lineNum, value: trimmed, valid: false, reason: teTxt.errNoDot });
      } else if (!emailRegex.test(trimmed)) {
        results.push({ line: lineNum, value: trimmed, valid: false, reason: teTxt.errInvalidFormat });
      } else {
        results.push({ line: lineNum, value: trimmed, valid: true, reason: '' });
      }
    }
  });

  return results;
}

export function validateAge(ageStr: string): boolean {
  const trimmed = ageStr.trim();
  if (!trimmed) return true;
  if (!/^\d+$/.test(trimmed)) return false;
  const num = Number(trimmed);
  return Number.isInteger(num) && num >= 14 && num <= 120;
}

export function validateDomain(domainStr: string): boolean {
  const trimmed = domainStr.trim();
  if (!trimmed) return true;
  return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed) && !trimmed.includes('..');
}

export function computeHabitsResult(answers: TGAnswers, locale: LocaleBundle): TGResult {
  const rTxt = locale.results;
  const actTxt = locale.actions.habits;

  let privacyScore = 25;
  if (answers.profilePrivate === 'no') privacyScore -= 12;
  if (answers.socialUsage === 'mucho') privacyScore -= 5;

  let footprintScore = 25;
  if (answers.postsCount === '+50') footprintScore -= 12;
  else if (answers.postsCount === '10-49') footprintScore -= 5;

  let securityScore = 25;
  if (answers.passwordReuse === 'siempre') securityScore -= 12;
  else if (answers.passwordReuse === 'algunas') securityScore -= 6;
  if (answers.twoFactor === 'ninguna') securityScore -= 10;
  else if (answers.twoFactor === 'algunas') securityScore -= 4;

  let aiScore = 25;
  if (answers.aiSensitive === 'frecuente') aiScore -= 14;
  else if (answers.aiSensitive === 'aveces') aiScore -= 6;
  if (answers.aiVerify === 'no') aiScore -= 4;

  const total = Math.max(15, Math.min(100, privacyScore + footprintScore + securityScore + aiScore));
  let riskLevel = rTxt.riskLow;
  let riskTone: BadgeTone = 'good';
  if (total < 50) {
    riskLevel = rTxt.riskHigh;
    riskTone = 'poor';
  } else if (total < 75) {
    riskLevel = rTxt.riskMod;
    riskTone = 'improvable';
  }

  const getToneAndLabel = (val: number): { tone: BadgeTone; badgeText: string } => {
    if (val >= 20) return { tone: 'good', badgeText: rTxt.good };
    if (val >= 14) return { tone: 'improvable', badgeText: rTxt.improvable };
    return { tone: 'poor', badgeText: rTxt.poor };
  };

  const pBadge = getToneAndLabel(privacyScore);
  const fBadge = getToneAndLabel(footprintScore);
  const sBadge = getToneAndLabel(securityScore);
  const aBadge = getToneAndLabel(aiScore);

  const pAdvice = answers.profilePrivate === 'si' ? rTxt.advicePrivacyGood : rTxt.advicePrivacyBad;
  const fAdvice = answers.postsCount === '+50' ? rTxt.adviceFootprintBad : rTxt.adviceFootprintGood;
  const sAdvice = answers.twoFactor === 'todas' ? rTxt.adviceSecurityGood : rTxt.adviceSecurityBad;
  const aAdvice = answers.aiSensitive === 'nunca' ? rTxt.adviceAIGood : rTxt.adviceAIBad;

  return {
    baseTotal: total,
    total,
    bonusPoints: 0,
    riskLevel,
    riskTone,
    savedToHistory: false,
    updatedInHistory: false,
    categories: [
      {
        id: 'privacy',
        name: rTxt.catPrivacy,
        baseTone: pBadge.tone,
        tone: pBadge.tone,
        baseBadgeText: pBadge.badgeText,
        badgeText: pBadge.badgeText,
        baseAdvice: pAdvice,
        advice: pAdvice,
        action: { ...actTxt.privacy, resourceUrl: RESOURCE_URLS.privacy },
      },
      {
        id: 'footprint',
        name: rTxt.catFootprint,
        baseTone: fBadge.tone,
        tone: fBadge.tone,
        baseBadgeText: fBadge.badgeText,
        badgeText: fBadge.badgeText,
        baseAdvice: fAdvice,
        advice: fAdvice,
        action: { ...actTxt.footprint, resourceUrl: RESOURCE_URLS.footprint },
      },
      {
        id: 'security',
        name: rTxt.catSecurity,
        baseTone: sBadge.tone,
        tone: sBadge.tone,
        baseBadgeText: sBadge.badgeText,
        badgeText: sBadge.badgeText,
        baseAdvice: sAdvice,
        advice: sAdvice,
        action: { ...actTxt.security, resourceUrl: RESOURCE_URLS.security },
      },
      {
        id: 'ai',
        name: rTxt.catAI,
        baseTone: aBadge.tone,
        tone: aBadge.tone,
        baseBadgeText: aBadge.badgeText,
        badgeText: aBadge.badgeText,
        baseAdvice: aAdvice,
        advice: aAdvice,
        action: { ...actTxt.ai, resourceUrl: RESOURCE_URLS.ai },
      },
    ],
  };
}

export function recomputeHabitsWithSteps(
  result: TGResult,
  completedSteps: Record<string, boolean>,
  locale: LocaleBundle,
): TGResult {
  const rTxt = locale.results;
  const baseScore = result.baseTotal;
  const allKeys = result.categories.map((c) => c.id);
  const ptsMap = computeStepPointsMap(baseScore, allKeys);
  let added = 0;
  allKeys.forEach((k) => {
    if (completedSteps[k]) added += ptsMap[k] || 0;
  });

  const updatedTotal = Math.min(100, baseScore + added);
  const riskTone: BadgeTone = updatedTotal >= 75 ? 'good' : updatedTotal >= 50 ? 'improvable' : 'poor';
  const riskLevel =
    updatedTotal >= 75 ? rTxt.riskLow : updatedTotal >= 50 ? rTxt.riskMod : rTxt.riskHigh;

  const goodAdviceByCat: Record<string, string> = {
    privacy: rTxt.advicePrivacyGood,
    footprint: rTxt.adviceFootprintGood,
    security: rTxt.adviceSecurityGood,
    ai: rTxt.adviceAIGood,
  };

  const categories = result.categories.map((cat) => {
    const baseTone = cat.baseTone ?? cat.tone;
    const baseBadgeText = cat.baseBadgeText ?? cat.badgeText;
    const baseAdvice = cat.baseAdvice ?? cat.advice;
    const isCompleted = !!completedSteps[cat.id];

    if (isCompleted) {
      return {
        ...cat,
        baseTone,
        baseBadgeText,
        baseAdvice,
        tone: 'good' as BadgeTone,
        badgeText: rTxt.good,
        advice: goodAdviceByCat[cat.id] || baseAdvice,
      };
    }

    return {
      ...cat,
      baseTone,
      baseBadgeText,
      baseAdvice,
      tone: baseTone,
      badgeText: baseBadgeText,
      advice: baseAdvice,
    };
  });

  return {
    ...result,
    total: updatedTotal,
    bonusPoints: updatedTotal - baseScore,
    riskLevel,
    riskTone,
    categories,
  };
}

export function computeAuditResult(form: TEFormState, validEmails: string[], locale: LocaleBundle): TEResult {
  const rTxt = locale.results;
  const actAudit = locale.actions.audit;
  const nickClean = form.nick.trim();
  const domainClean = form.dominio.trim();

  const nickExposed = nickClean.length > 0;
  const emailExposed =
    validEmails.some((em) => em.toLowerCase().includes('hotmail') || em.toLowerCase().includes('yahoo')) ||
    validEmails.length > 1;
  const domainExposed = domainClean.length > 0;

  const nickTone: BadgeTone = nickExposed ? 'poor' : 'good';
  const nickBadge = nickExposed ? rTxt.exposed : rTxt.notExposed;
  const nickSummary = nickExposed ? rTxt.nickExposedSummary : rTxt.nickSafeSummary;

  const emailTone: BadgeTone = emailExposed ? 'poor' : 'good';
  const emailBadge = emailExposed ? rTxt.exposed : rTxt.notExposed;
  const emailSummary = emailExposed ? rTxt.emailExposedSummary : rTxt.emailSafeSummary;

  const domainTone: BadgeTone = domainExposed ? 'improvable' : 'good';
  const domainBadge = domainExposed ? rTxt.improvable : rTxt.notExposed;
  const domainSummary = domainExposed
    ? fmt(rTxt.domainExposedSummary, { domain: domainClean })
    : rTxt.domainSafeSummary;

  const findings: AuditFinding[] = [
    {
      id: 'nick',
      title: rTxt.findNick,
      detail: nickClean || rTxt.notProvided,
      baseExposed: nickExposed,
      exposed: nickExposed,
      baseTone: nickTone,
      tone: nickTone,
      baseBadgeText: nickBadge,
      badgeText: nickBadge,
      baseSummary: nickSummary,
      summary: nickSummary,
      actions: [
        { ...actAudit.nick[0], resourceUrl: RESOURCE_URLS.nick1 },
        { ...actAudit.nick[1], resourceUrl: RESOURCE_URLS.nick2 },
      ],
    },
    {
      id: 'fullname',
      title: rTxt.findFullname,
      detail: `${form.nombre.trim()} ${form.apellidos.trim()}`,
      baseExposed: false,
      exposed: false,
      baseTone: 'good',
      tone: 'good',
      baseBadgeText: rTxt.notExposed,
      badgeText: rTxt.notExposed,
      baseSummary: rTxt.nameSafeSummary,
      summary: rTxt.nameSafeSummary,
      actions: [{ ...actAudit.fullname[0], resourceUrl: RESOURCE_URLS.fullname1 }],
    },
    {
      id: 'email',
      title: rTxt.findEmail,
      detail: validEmails.join(', '),
      baseExposed: emailExposed,
      exposed: emailExposed,
      baseTone: emailTone,
      tone: emailTone,
      baseBadgeText: emailBadge,
      badgeText: emailBadge,
      baseSummary: emailSummary,
      summary: emailSummary,
      actions: [
        { ...actAudit.email[0], resourceUrl: RESOURCE_URLS.email1 },
        { ...actAudit.email[1], resourceUrl: RESOURCE_URLS.email2 },
      ],
    },
    {
      id: 'domain',
      title: rTxt.findDomain,
      detail: domainClean || rTxt.notProvided,
      baseExposed: domainExposed,
      exposed: domainExposed,
      baseTone: domainTone,
      tone: domainTone,
      baseBadgeText: domainBadge,
      badgeText: domainBadge,
      baseSummary: domainSummary,
      summary: domainSummary,
      actions: [{ ...actAudit.domain[0], resourceUrl: RESOURCE_URLS.domain1 }],
    },
  ];

  const protectedCount = findings.filter((item) => !item.exposed).length;
  const scorePct = Math.round((protectedCount / findings.length) * 100);

  return {
    fullName: `${form.nombre.trim()} ${form.apellidos.trim()}`,
    baseScorePct: scorePct,
    scorePct,
    bonusPoints: 0,
    protectedCount,
    totalCount: findings.length,
    savedToHistory: false,
    updatedInHistory: false,
    findings,
  };
}

export function recomputeAuditWithSteps(
  result: TEResult,
  completedSteps: Record<string, boolean>,
  locale: LocaleBundle,
): TEResult {
  const rTxt = locale.results;
  const baseScore = result.baseScorePct;
  const allKeys: string[] = [];
  result.findings.forEach((f) => {
    f.actions.forEach((_, idx) => allKeys.push(`${f.id}_${idx}`));
  });

  const ptsMap = computeStepPointsMap(baseScore, allKeys);
  let added = 0;
  allKeys.forEach((k) => {
    if (completedSteps[k]) added += ptsMap[k] || 0;
  });

  const updatedPct = Math.min(100, baseScore + added);

  const findings = result.findings.map((finding) => {
    const baseExposed = finding.baseExposed ?? finding.exposed;
    const baseTone = finding.baseTone ?? finding.tone;
    const baseBadgeText = finding.baseBadgeText ?? finding.badgeText;
    const baseSummary = finding.baseSummary ?? finding.summary;

    const totalCount = finding.actions.length;
    const doneCount = finding.actions.filter((_, idx) => !!completedSteps[`${finding.id}_${idx}`]).length;

    if (baseTone === 'good') {
      return {
        ...finding,
        baseExposed,
        baseTone,
        baseBadgeText,
        baseSummary,
        exposed: false,
        tone: 'good' as BadgeTone,
        badgeText: rTxt.notExposed,
        summary: doneCount > 0 ? rTxt.resolvedActionSummary : baseSummary,
      };
    }

    if (doneCount >= totalCount && totalCount > 0) {
      return {
        ...finding,
        baseExposed,
        baseTone,
        baseBadgeText,
        baseSummary,
        exposed: false,
        tone: 'good' as BadgeTone,
        badgeText: rTxt.notExposed,
        summary: rTxt.resolvedActionSummary,
      };
    }

    if (doneCount > 0) {
      return {
        ...finding,
        baseExposed,
        baseTone,
        baseBadgeText,
        baseSummary,
        exposed: true,
        tone: 'improvable' as BadgeTone,
        badgeText: rTxt.improvable,
        summary: baseSummary,
      };
    }

    return {
      ...finding,
      baseExposed,
      baseTone,
      baseBadgeText,
      baseSummary,
      exposed: baseExposed,
      tone: baseTone,
      badgeText: baseBadgeText,
      summary: baseSummary,
    };
  });

  const protectedCount = findings.filter((f) => !f.exposed).length;

  return {
    ...result,
    scorePct: updatedPct,
    bonusPoints: updatedPct - baseScore,
    protectedCount,
    findings,
  };
}

export function evaluatePasswordStrength(val: string) {
  const hasLen = val.length >= 12;
  const hasCase = /[A-Z]/.test(val) && /[a-z]/.test(val);
  const hasNum = /[0-9]/.test(val);
  const hasSym = /[^A-Za-z0-9]/.test(val);
  const score = [hasLen, hasCase, hasNum, hasSym].filter(Boolean).length;
  return { hasLen, hasCase, hasNum, hasSym, score };
}
