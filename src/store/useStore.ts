import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  UserProgress, LessonProgress, QuestionStats,
  UserProfile, ContentVersion, LessonSession,
  ReviewSession, ReviewMode,
} from '../types';
import { QUESTIONS } from '../data/questions';
import { LESSONS } from '../data/laws';
import {
  getLevelInfo,
  MAX_ENERGY, ENERGY_PER_QUESTION, ENERGY_RECHARGE_RATE,
  AD_ENERGY_REWARD, AD_COOLDOWN_MINUTES, WEAK_CORRECT_ENERGY_REWARD,
} from '../data/levels';

// ── Default user state ────────────────────────────────────────

const DEFAULT_PROFILE: UserProfile = {
  name: 'Pelaaja',
  avatarEmoji: '⚽',
  joinedAt: new Date().toISOString(),
  totalXP: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastActivityDate: null,
  energy: MAX_ENERGY,
  energyLastUpdate: null,
  lastAdWatchedAt: null,
  darkMode: false,
  soundEnabled: true,
  onboarded: false,
};

// ── Energy helpers ────────────────────────────────────────────

/** Calculate the actual current energy (with passive recovery applied) */
export function computeEnergy(profile: UserProfile): number {
  const energy = profile.energy ?? MAX_ENERGY;
  if (energy >= MAX_ENERGY) return MAX_ENERGY;
  if (!profile.energyLastUpdate) return energy;
  const minutesPassed = (Date.now() - new Date(profile.energyLastUpdate).getTime()) / 60_000;
  const recovered = minutesPassed * ENERGY_RECHARGE_RATE;
  return Math.min(MAX_ENERGY, energy + recovered);
}

/** Minutes until next full energy */
export function minutesToFullEnergy(profile: UserProfile): number {
  const current = computeEnergy(profile);
  if (current >= MAX_ENERGY) return 0;
  const needed = MAX_ENERGY - current;
  return Math.ceil(needed / ENERGY_RECHARGE_RATE);
}

// ── Store interface ───────────────────────────────────────────

interface AppStore {
  userProgress: UserProgress;
  contentVersion: ContentVersion | null;
  activeSession: LessonSession | null;
  activeReview: ReviewSession | null;

  // Profile
  updateProfile: (updates: Partial<UserProfile>) => void;
  completeOnboarding: () => void;

  // XP & level
  addXP: (amount: number) => void;

  // Energy
  recoverEnergy: () => void;
  spendEnergy: (amount?: number) => boolean; // returns false if not enough
  addEnergy: (amount: number) => void;
  watchAd: () => boolean; // returns false if on cooldown

  // Streak
  checkAndUpdateStreak: () => void;

  // Lesson session
  startLesson: (lessonId: string) => void;
  /** Returns true if session advanced, false if question was re-queued */
  answerQuestion: (questionId: string, correct: boolean) => void;
  completeLesson: () => { correct: number; wrong: number; xpGained: number };
  abandonLesson: () => void;

  // Review session
  startReview: (mode: ReviewMode) => void;
  answerReviewQuestion: (questionId: string, correct: boolean) => void;
  completeReview: () => void;

  // Queries
  getLessonProgress: (lessonId: string) => LessonProgress;
  isLessonUnlocked: (lessonId: string) => boolean;
  getWeakQuestionIds: (limit?: number) => string[];
  getComputedEnergy: () => number;
  canWatchAd: () => boolean;

  // Admin
  setContentVersion: (v: ContentVersion) => void;
  dismissSeasonNotice: () => void;

  // Settings
  toggleDarkMode: () => void;
  toggleSound: () => void;

  // Progress reset
  resetProgress: () => void;
}

// ── Helpers ───────────────────────────────────────────────────

const today = () => new Date().toISOString().slice(0, 10);

const calcWeakScore = (stats: QuestionStats): number => {
  if (stats.attempts === 0) return 0;
  const accuracy = stats.correct / stats.attempts;
  const daysSince = stats.lastAttemptedAt
    ? (Date.now() - new Date(stats.lastAttemptedAt).getTime()) / 86_400_000
    : 30;
  const recencyBoost = Math.min(1, daysSince / 14);
  return (1 - accuracy) * 0.7 + recencyBoost * 0.3;
};

// ── Store ─────────────────────────────────────────────────────

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      userProgress: {
        profile: DEFAULT_PROFILE,
        lessonProgress: {},
        questionStats: {},
        seasonalReviewedAt: null,
        seasonResetVersion: null,
      },
      contentVersion: null,
      activeSession: null,
      activeReview: null,

      // ─ Profile ─────────────────────────────────────────────

      updateProfile: (updates) =>
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: { ...s.userProgress.profile, ...updates },
          },
        })),

      completeOnboarding: () =>
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: { ...s.userProgress.profile, onboarded: true },
          },
        })),

      // ─ XP & level ──────────────────────────────────────────

      addXP: (amount) =>
        set(s => {
          const newXP = s.userProgress.profile.totalXP + amount;
          const levelInfo = getLevelInfo(newXP);
          return {
            userProgress: {
              ...s.userProgress,
              profile: { ...s.userProgress.profile, totalXP: newXP, level: levelInfo.level },
            },
          };
        }),

      // ─ Energy ──────────────────────────────────────────────

      getComputedEnergy: () => computeEnergy(get().userProgress.profile),

      recoverEnergy: () => {
        const { profile } = get().userProgress;
        if ((profile.energy ?? MAX_ENERGY) >= MAX_ENERGY) return;
        const current = computeEnergy(profile);
        if (current === profile.energy) return; // nothing recovered
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: {
              ...s.userProgress.profile,
              energy: current,
              energyLastUpdate: current >= MAX_ENERGY ? null : new Date().toISOString(),
            },
          },
        }));
      },

      spendEnergy: (amount = ENERGY_PER_QUESTION) => {
        // First apply any passive recovery
        get().recoverEnergy();
        const current = computeEnergy(get().userProgress.profile);
        if (current < amount) return false;
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: {
              ...s.userProgress.profile,
              energy: current - amount,
              energyLastUpdate: new Date().toISOString(),
            },
          },
        }));
        return true;
      },

      addEnergy: (amount) => {
        get().recoverEnergy();
        const current = computeEnergy(get().userProgress.profile);
        const newEnergy = Math.min(MAX_ENERGY, current + amount);
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: {
              ...s.userProgress.profile,
              energy: newEnergy,
              // Clear timer if full
              energyLastUpdate: newEnergy >= MAX_ENERGY ? null : s.userProgress.profile.energyLastUpdate,
            },
          },
        }));
      },

      canWatchAd: () => true,

      watchAd: () => {
        get().addEnergy(AD_ENERGY_REWARD);
        return true;
      },

      // ─ Streak ──────────────────────────────────────────────

      checkAndUpdateStreak: () =>
        set(s => {
          const { profile } = s.userProgress;
          const t = today();
          if (profile.lastActivityDate === t) return s;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yStr = yesterday.toISOString().slice(0, 10);
          const newStreak = profile.lastActivityDate === yStr ? profile.streak + 1 : 1;
          return {
            userProgress: {
              ...s.userProgress,
              profile: {
                ...profile,
                streak: newStreak,
                longestStreak: Math.max(profile.longestStreak, newStreak),
                lastActivityDate: t,
              },
            },
          };
        }),

      // ─ Lesson session ───────────────────────────────────────

      startLesson: (lessonId) => {
        const lesson = LESSONS.find(l => l.id === lessonId);
        if (!lesson) return;
        // Recover any passive energy before starting
        get().recoverEnergy();
        set({
          activeSession: {
            lessonId,
            questionIds: [...lesson.questionIds],
            currentIndex: 0,
            correct: 0,
            wrong: 0,
            xpGained: 0,
            requeuedIds: [],
            startedAt: new Date().toISOString(),
          },
        });
        get().checkAndUpdateStreak();
      },

      answerQuestion: (questionId, correct) =>
        set(s => {
          if (!s.activeSession) return s;
          const question = QUESTIONS.find(q => q.id === questionId);
          const xpGain = correct ? (question?.xpReward ?? 10) : 0;

          // Update stats
          const existing: QuestionStats = s.userProgress.questionStats[questionId] ?? {
            questionId, attempts: 0, correct: 0, lastAttemptedAt: null, weakScore: 0,
          };
          const updatedStats: QuestionStats = {
            ...existing,
            attempts: existing.attempts + 1,
            correct: existing.correct + (correct ? 1 : 0),
            lastAttemptedAt: new Date().toISOString(),
            weakScore: 0,
          };
          updatedStats.weakScore = calcWeakScore(updatedStats);

          // If wrong and not yet re-queued → append to queue
          const newQuestionIds = [...s.activeSession.questionIds];
          const newRequeuedIds = [...s.activeSession.requeuedIds];
          if (!correct && !newRequeuedIds.includes(questionId)) {
            newQuestionIds.push(questionId);
            newRequeuedIds.push(questionId);
          }

          return {
            activeSession: {
              ...s.activeSession,
              questionIds: newQuestionIds,
              requeuedIds: newRequeuedIds,
              currentIndex: s.activeSession.currentIndex + 1,
              correct: s.activeSession.correct + (correct ? 1 : 0),
              wrong: s.activeSession.wrong + (correct ? 0 : 1),
              xpGained: s.activeSession.xpGained + xpGain,
            },
            userProgress: {
              ...s.userProgress,
              questionStats: {
                ...s.userProgress.questionStats,
                [questionId]: updatedStats,
              },
            },
          };
        }),

      completeLesson: () => {
        const { activeSession, userProgress } = get();
        // Snapshot data BEFORE clearing
        const snapshot = activeSession
          ? { correct: activeSession.correct, wrong: activeSession.wrong, xpGained: activeSession.xpGained }
          : { correct: 0, wrong: 0, xpGained: 0 };

        if (!activeSession) return snapshot;
        const lesson = LESSONS.find(l => l.id === activeSession.lessonId);

        const total = activeSession.correct + activeSession.wrong;
        const accuracy = total > 0 ? Math.round((activeSession.correct / total) * 100) : 0;
        const existing = userProgress.lessonProgress[activeSession.lessonId];
        const updatedLesson: LessonProgress = {
          lessonId: activeSession.lessonId,
          completed: true,
          completionCount: (existing?.completionCount ?? 0) + 1,
          lastCompletedAt: new Date().toISOString(),
          bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, accuracy),
          xpEarned: (existing?.xpEarned ?? 0) + activeSession.xpGained,
        };

        set(s => ({
          activeSession: null,
          userProgress: {
            ...s.userProgress,
            lessonProgress: {
              ...s.userProgress.lessonProgress,
              [activeSession.lessonId]: updatedLesson,
            },
          },
        }));

        const bonus = (!existing?.completed && lesson) ? lesson.xpReward : 0;
        get().addXP(activeSession.xpGained + bonus);

        return snapshot;
      },

      abandonLesson: () => set({ activeSession: null }),

      // ─ Review session ───────────────────────────────────────

      startReview: (mode) => {
        get().recoverEnergy();
        let ids: string[];
        if (mode === 'weak') {
          ids = get().getWeakQuestionIds(20);
        } else if (mode === 'seasonal') {
          ids = QUESTIONS.map(q => q.id);
          set(s => ({
            userProgress: { ...s.userProgress, seasonalReviewedAt: new Date().toISOString() },
          }));
        } else {
          ids = [...QUESTIONS.map(q => q.id)].sort(() => Math.random() - 0.5).slice(0, 20);
        }
        if (ids.length === 0) ids = QUESTIONS.map(q => q.id).slice(0, 10);
        set({
          activeReview: { mode, questionIds: ids, currentIndex: 0, correct: 0, wrong: 0 },
        });
        get().checkAndUpdateStreak();
      },

      answerReviewQuestion: (questionId, correct) =>
        set(s => {
          if (!s.activeReview) return s;
          const existing: QuestionStats = s.userProgress.questionStats[questionId] ?? {
            questionId, attempts: 0, correct: 0, lastAttemptedAt: null, weakScore: 0,
          };
          const updated: QuestionStats = {
            ...existing,
            attempts: existing.attempts + 1,
            correct: existing.correct + (correct ? 1 : 0),
            lastAttemptedAt: new Date().toISOString(),
            weakScore: 0,
          };
          updated.weakScore = calcWeakScore(updated);

          // Weak mode: correct answer gives bonus energy
          let energyBonus = 0;
          if (correct && s.activeReview.mode === 'weak') {
            energyBonus = WEAK_CORRECT_ENERGY_REWARD;
          }

          const currentEnergy = computeEnergy(s.userProgress.profile);
          const newEnergy = Math.min(MAX_ENERGY, currentEnergy + energyBonus);

          return {
            activeReview: {
              ...s.activeReview,
              currentIndex: s.activeReview.currentIndex + 1,
              correct: s.activeReview.correct + (correct ? 1 : 0),
              wrong: s.activeReview.wrong + (correct ? 0 : 1),
            },
            userProgress: {
              ...s.userProgress,
              profile: energyBonus > 0
                ? { ...s.userProgress.profile, energy: newEnergy,
                    energyLastUpdate: newEnergy >= MAX_ENERGY ? null : s.userProgress.profile.energyLastUpdate }
                : s.userProgress.profile,
              questionStats: {
                ...s.userProgress.questionStats,
                [questionId]: updated,
              },
            },
          };
        }),

      completeReview: () => {
        const { activeReview } = get();
        if (!activeReview) return;
        const xp = Math.round(activeReview.correct * 5);
        get().addXP(xp);
        set({ activeReview: null });
      },

      // ─ Queries ─────────────────────────────────────────────

      getLessonProgress: (lessonId) => {
        const existing = get().userProgress.lessonProgress[lessonId];
        return existing ?? {
          lessonId, completed: false, completionCount: 0,
          lastCompletedAt: null, bestAccuracy: 0, xpEarned: 0,
        };
      },

      isLessonUnlocked: (lessonId) => {
        const lesson = LESSONS.find(l => l.id === lessonId);
        if (!lesson) return false;
        if (lesson.xpRequired === 0) return true;
        return get().userProgress.profile.totalXP >= lesson.xpRequired;
      },

      getWeakQuestionIds: (limit = 20) => {
        const { questionStats } = get().userProgress;
        const attempted = Object.values(questionStats)
          .sort((a, b) => b.weakScore - a.weakScore)
          .slice(0, limit)
          .map(s => s.questionId);
        const neverSeen = QUESTIONS
          .filter(q => !questionStats[q.id])
          .map(q => q.id)
          .slice(0, Math.max(0, limit - attempted.length));
        return [...neverSeen, ...attempted].slice(0, limit);
      },

      // ─ Admin ───────────────────────────────────────────────

      setContentVersion: (v) => {
        const current = get().contentVersion;
        const isNewSeason = !!current && current.version !== v.version;
        set(s => ({
          contentVersion: v,
          userProgress: isNewSeason
            ? {
                ...s.userProgress,
                lessonProgress: {},
                questionStats: {},
                seasonResetVersion: v.version,
              }
            : s.userProgress,
        }));
      },

      dismissSeasonNotice: () =>
        set(s => ({
          userProgress: {
            ...s.userProgress,
            seasonResetVersion: null,
          },
        })),

      // ─ Settings ────────────────────────────────────────────

      toggleDarkMode: () =>
        set(s => {
          const newVal = !s.userProgress.profile.darkMode;
          document.documentElement.classList.toggle('dark', newVal);
          return {
            userProgress: {
              ...s.userProgress,
              profile: { ...s.userProgress.profile, darkMode: newVal },
            },
          };
        }),

      toggleSound: () =>
        set(s => ({
          userProgress: {
            ...s.userProgress,
            profile: { ...s.userProgress.profile, soundEnabled: !s.userProgress.profile.soundEnabled },
          },
        })),

      // ─ Progress reset ───────────────────────────────────────

      resetProgress: () =>
        set(s => ({
          activeSession: null,
          activeReview: null,
          userProgress: {
            ...s.userProgress,
            lessonProgress: {},
            questionStats: {},
            seasonalReviewedAt: null,
            seasonResetVersion: null,
            profile: {
              ...s.userProgress.profile,
              totalXP: 0,
              level: 1,
              streak: 0,
              longestStreak: 0,
              lastActivityDate: null,
              energy: MAX_ENERGY,
              energyLastUpdate: null,
            },
          },
        })),
    }),
    {
      name: 'football-rules-storage',
      storage: createJSONStorage(() => localStorage),

      // Only WRITE user data — keeps storage lean and prevents stale
      // session state from being persisted between app versions.
      partialize: (state) => ({
        userProgress: state.userProgress,
        contentVersion: state.contentVersion,
      }),

      // Custom merge: deep-fills missing profile fields and always resets
      // volatile session state (old sessions may lack requeuedIds etc.).
      merge: (persistedState, currentState) => {
        const p = (persistedState ?? {}) as Partial<AppStore>;
        const defaultProfile = currentState.userProgress.profile;
        const storedProfile  = p.userProgress?.profile;

        // Deep-merge profile: stored values win, but defaults fill gaps
        const mergedProfile: typeof defaultProfile = storedProfile
          ? {
              ...defaultProfile,
              ...storedProfile,
              // Ensure energy fields exist (may be missing in pre-energy data)
              energy:           storedProfile.energy ?? defaultProfile.energy,
              energyLastUpdate: storedProfile.energyLastUpdate ?? null,
              lastAdWatchedAt:  storedProfile.lastAdWatchedAt  ?? null,
            }
          : defaultProfile;

        return {
          ...currentState,
          userProgress: p.userProgress
            ? {
                ...currentState.userProgress,
                ...p.userProgress,
                profile: mergedProfile,
                seasonResetVersion: p.userProgress?.seasonResetVersion ?? null,
              }
            : currentState.userProgress,
          contentVersion: p.contentVersion ?? currentState.contentVersion,
          // Always start with null sessions — old saved sessions may be
          // missing fields added in later versions (e.g. requeuedIds).
          activeSession: null,
          activeReview:  null,
        };
      },

      // Migrate old "lives" data → energy system
      migrate: (persisted: unknown, _version: number) => {
        try {
          const s = persisted as Record<string, unknown>;
          const up = s?.userProgress as Record<string, unknown> | undefined;
          const profile = up?.profile as Record<string, unknown> | undefined;
          if (profile) {
            delete profile['lives'];
            delete profile['lastLifeRecovery'];
            if (profile['energy'] === undefined || profile['energy'] === null)
              profile['energy'] = MAX_ENERGY;
            if (profile['energyLastUpdate'] === undefined)
              profile['energyLastUpdate'] = null;
            if (profile['lastAdWatchedAt'] === undefined)
              profile['lastAdWatchedAt'] = null;
          }
          return { userProgress: up, contentVersion: s?.contentVersion ?? null };
        } catch {
          return {}; // fall back to full defaults via merge
        }
      },
      version: 3,
    }
  )
);
