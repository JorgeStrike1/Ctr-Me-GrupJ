export type LangCode = 'ES' | 'EN' | 'CA' | 'EU';

export type ViewName =
  | 'home'
  | 'guia'
  | 'info'
  | 'test-general'
  | 'tg-results'
  | 'test-especifico'
  | 'te-results'
  | 'historial'
  | 'login'
  | 'registro'
  | 'privacidad'
  | 'equipo';

export type ThemeMode = 'light' | 'dark';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface GlossaryEntry {
  key: string;
  term: string;
  plain: string;
  example: string;
}

export interface GuideModule {
  id: number;
  chapter: string;
  title: string;
  duration: string;
  summary: string;
  terms: string[];
  captions: string[];
  transcript: string;
}

export interface ActionItemData {
  title: string;
  summary: string;
  detail: string;
  resourceLabel: string;
  resourceType: 'video' | 'guide';
  resourceUrl?: string;
}

export type BadgeTone = 'good' | 'improvable' | 'poor';

export interface HabitCategoryResult {
  id: 'privacy' | 'footprint' | 'security' | 'ai';
  name: string;
  tone: BadgeTone;
  badgeText: string;
  advice: string;
  baseTone?: BadgeTone;
  baseBadgeText?: string;
  baseAdvice?: string;
  action: ActionItemData;
}

export interface TGResult {
  baseTotal: number;
  total: number;
  bonusPoints: number;
  riskLevel: string;
  riskTone?: BadgeTone;
  savedToHistory: boolean;
  updatedInHistory: boolean;
  categories: HabitCategoryResult[];
}

export interface AuditFinding {
  id: 'nick' | 'fullname' | 'email' | 'domain';
  title: string;
  detail: string;
  exposed: boolean;
  tone: BadgeTone;
  badgeText: string;
  summary: string;
  baseExposed?: boolean;
  baseTone?: BadgeTone;
  baseBadgeText?: string;
  baseSummary?: string;
  actions: ActionItemData[];
}

export interface TEResult {
  fullName: string;
  baseScorePct: number;
  scorePct: number;
  bonusPoints: number;
  protectedCount: number;
  totalCount: number;
  savedToHistory: boolean;
  updatedInHistory: boolean;
  findings: AuditFinding[];
}

export interface HistoryRecord {
  id: string;
  testType: 'habits' | 'audit';
  testName: string;
  baseScore: number;
  scoreNum: number;
  scoreText: string;
  dateText: string;
  timestamp: number;
  resultSnapshot: TGResult | TEResult;
  stepsState: Record<string, boolean>;
}

export interface TGAnswers {
  socialUsage: 'poco' | 'moderado' | 'mucho' | null;
  postsCount: '<10' | '10-49' | '+50' | null;
  profilePrivate: 'si' | 'no' | null;
  aiSensitive: 'nunca' | 'aveces' | 'frecuente' | null;
  aiVerify: 'si' | 'no' | null;
  passwordReuse: 'nunca' | 'algunas' | 'siempre' | null;
  twoFactor: 'todas' | 'algunas' | 'ninguna' | null;
}

export interface TEFormState {
  nombre: string;
  apellidos: string;
  edad: string;
  emailsText: string;
  nick: string;
  dominio: string;
}

export interface EmailCheckResult {
  line: number;
  value: string;
  valid: boolean;
  reason: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}
