// ============================================================
// Core domain types for the Football Rules Learning App
// ============================================================

// ── Question types ──────────────────────────────────────────

export type QuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'situation';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  lawId: string;        // which Law of the Game this belongs to
  lessonId: string;
  question: string;
  /** Present only for multiple-choice and situation questions */
  options?: string[];
  /** Index (for MC/situation) or string (for fill-blank / true-false as "true"/"false") */
  correctAnswer: number | string;
  explanation: string;  // shown after answering
  xpReward: number;
  /** Optional image/emoji to illustrate the scenario */
  illustration?: string;
  /** Tags for weak-area tracking, e.g. ["offside", "positions"] */
  tags?: string[];
}

// ── Lesson types ─────────────────────────────────────────────

export interface Lesson {
  id: string;
  lawId: string;
  title: string;
  description: string;
  emoji: string;
  /** Ordered list of question IDs that form this lesson */
  questionIds: string[];
  /** XP awarded on first completion */
  xpReward: number;
  /** Minimum XP to unlock (0 = always available) */
  xpRequired: number;
  /** Difficulty tag shown on the card */
  difficulty: Difficulty;
  /**
   * Official IFAB rule text (in Finnish) shown to the learner before
   * questions start. Use blank lines between paragraphs and lines
   * starting with "§ " for section headings.
   */
  ruleText: string;
}

// ── Law (chapter) types ──────────────────────────────────────

export interface FootballLaw {
  id: string;         // e.g. "law-1"
  number: number;     // 1-17
  title: string;      // e.g. "Pelikenttä"
  description: string;
  emoji: string;
  lessonIds: string[];
  color: string;      // Tailwind bg class for the card accent
  hidden?: boolean;   // if true, hide from the main laws list
}

// ── User progress types ───────────────────────────────────────

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  /** Number of times this lesson has been fully completed */
  completionCount: number;
  lastCompletedAt: string | null; // ISO date string
  /** Best accuracy in % */
  bestAccuracy: number;
  /** XP earned from this lesson */
  xpEarned: number;
}

export interface QuestionStats {
  questionId: string;
  attempts: number;
  correct: number;
  lastAttemptedAt: string | null;
  /** Calculated weak score 0-1: higher = weaker */
  weakScore: number;
}

export interface UserProfile {
  name: string;
  avatarEmoji: string;
  joinedAt: string; // ISO date
  totalXP: number;
  level: number;
  streak: number;          // current streak in days
  longestStreak: number;
  lastActivityDate: string | null; // ISO date (YYYY-MM-DD)
  energy: number;          // 0-30
  energyLastUpdate: string | null; // ISO timestamp when energy was last modified
  lastAdWatchedAt: string | null;  // ISO timestamp for ad cooldown
  darkMode: boolean;
  soundEnabled: boolean;
  /** Completed onboarding */
  onboarded: boolean;
}

export interface UserProgress {
  profile: UserProfile;
  lessonProgress: Record<string, LessonProgress>;
  questionStats: Record<string, QuestionStats>;
  /** IDs of laws/lessons the user has "reviewed" via the seasonal review */
  seasonalReviewedAt: string | null;
  /** Set to the new version name when a season reset happens; cleared when user dismisses banner */
  seasonResetVersion: string | null;
}

// ── Rule change (detected by PDF comparison) ─────────────────────

export interface RuleChange {
  id: string;
  heading: string;
  type: 'added' | 'modified' | 'removed';
  oldText?: string;
  newText?: string;
}

// ── Content version (for admin updates) ─────────────────────

export interface ContentVersion {
  version: string;  // e.g. "2025-IFAB"
  uploadedAt: string;
  source: string;   // filename
  lawCount: number;
  lessonCount: number;
  questionCount: number;
  /** Stored parsed sections for comparison with the NEXT uploaded version */
  rawSections: { heading: string; body: string }[];
  /** Changes detected by comparing this version to the previous one */
  detectedChanges: RuleChange[];
}

// ── Review session ────────────────────────────────────────────

export type ReviewMode = 'all' | 'weak' | 'seasonal';

export interface ReviewSession {
  mode: ReviewMode;
  questionIds: string[];
  currentIndex: number;
  correct: number;
  wrong: number;
}

// ── Active lesson session ─────────────────────────────────────

export interface LessonSession {
  lessonId: string;
  /** Dynamic queue – wrong answers get appended once */
  questionIds: string[];
  currentIndex: number;
  correct: number;
  wrong: number;
  xpGained: number;
  /** Questions that have already been re-queued (so we don't add them twice) */
  requeuedIds: string[];
  startedAt: string;
}

// ── XP level table ────────────────────────────────────────────

export interface LevelInfo {
  level: number;
  title: string;
  minXP: number;
  maxXP: number;
  emoji: string;
}

// ── Admin / PDF parsing ───────────────────────────────────────

export interface ParsedPdfContent {
  rawText: string;
  /** Detected section headings with their text content */
  sections: { heading: string; body: string }[];
}
