import type { LocaleCode } from '../i18n/locales';

export interface Milestone {
  date: string;
  label: string;
  icon: string;
  story?: string;
}

export interface Photo {
  url: string;
  caption?: string;
}

export interface LetterImage {
  src: string;
  alt?: string;
}

export interface LetterAudio {
  src: string;
  title?: string;
}

export interface Letter {
  /** 信件标题 */
  title: string;
  /** 写信日期，建议 YYYY-MM-DD */
  date?: string;
  /** 写信人 */
  from?: string;
  /** 收信人 */
  to?: string;
  /** 列表中的摘要，未设置时取正文开头 */
  summary?: string;
  /** 信件正文，换行会渲染为段落 */
  text?: string;
  /** 信件照片 / 扫描件 */
  images?: LetterImage[];
  /** 朗读音频 */
  audio?: LetterAudio;
}

export interface TimeMark {
  label: string;
  icon: string;
  date: string;
}

export interface AnniversaryEasterEggTemplates {
  normal?: string;
  soon?: string;
  today?: string;
  celebrate?: string;
}

export interface AnniversaryMark {
  label: string;
  icon: string;
  date: string;
  easterEggTemplates?: AnniversaryEasterEggTemplates;
}

export interface StatItem {
  label: string;
  value: string | number;
  icon?: string;
}

export interface WishItem {
  text: string;
  done?: boolean;
}

export interface StartupImage {
  src: string;
  media?: string;
}

export interface MusicTrack {
  id: string;
  src: string;
  title: string;
  artist?: string;
  tags?: string[];
  weight?: number;
}

export type StatsMode = 'auto' | 'manual' | 'hybrid';
export type SectionKey = 'todaySummary' | 'stats' | 'timers' | 'timeline' | 'letters' | 'anniversary' | 'wishes';
export type MusicPlayMode = 'single' | 'sequence' | 'shuffle';
export type MusicStartPolicy = 'first' | 'last' | 'random';

export interface MusicConfig {
  enabled: boolean;
  autoPlay: boolean;
  playMode: MusicPlayMode;
  allowModeSwitch: boolean;
  startPolicy: MusicStartPolicy;
  volume: number;
  rememberState: boolean;
  smartShuffleWindow: number;
  tracks: MusicTrack[];
}

export interface PrivacyConfig {
  privateMode?: boolean;
  noIndex?: boolean;
}

export interface PasswordBruteForceProtectionConfig {
  enabled?: boolean;
  freeAttempts?: number;
  baseLockSeconds?: number;
  maxLockSeconds?: number;
  failureResetMinutes?: number;
}

export interface PasswordConfig {
  enabled: boolean;
  password?: string;
  hint?: string;
  successMessage?: string;
  errorMessage?: string;
  bruteForceProtection?: PasswordBruteForceProtectionConfig;
}

export interface Config {
  nameA: string;
  nameB: string;
  meetDate: string;
  friendDate: string;
  milestones: Milestone[];
  motto?: string;
  quotes: string[];
  music: MusicConfig;
  secretMessage: string;
  photos: Photo[];
  googleAnalyticsId: string;
  siteUrl: string;
  siteName?: string;
  siteLocale?: LocaleCode;
  seoDescription?: string;
  siteImage?: string;
  siteLogo?: string;
  iosStartupImages?: StartupImage[];
  shareTemplates?: string[];
  stats?: StatItem[];
  statsMode?: StatsMode;
  /** 是否在数字区显示本机访问次数，默认 false */
  statsShowVisitCount?: boolean;
  wishes?: WishItem[];
  letters?: Letter[];
  timers?: TimeMark[];
  anniversaries?: AnniversaryMark[];
  includeDefaultAnniversaries?: boolean;
  anniversaryCountdownThreshold?: number;
  anniversarySortOrder?: 'asc' | 'desc' | 'default';
  loadingLabel?: string;
  defaultTheme?: 'light' | 'dark' | 'auto';
  /** 主内容区块的显示顺序；未列出的区块按默认顺序追加，显隐仍由 sections 控制 */
  sectionOrder?: SectionKey[];
  sections?: {
    todaySummary?: boolean;
    stats?: boolean;
    timeline?: boolean;
    letters?: boolean;
    timers?: boolean;
    anniversary?: boolean;
    wishes?: boolean;
    photoWall?: boolean;
    themeToggle?: boolean;
    share?: boolean;
  };
  privacy?: PrivacyConfig;
  welcomeMessage?: string;
  enableWelcomeMessage?: boolean;
  passwordConfig?: PasswordConfig;
}

export type ConfigPatch = Partial<Config>;
