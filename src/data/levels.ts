import type { LevelInfo } from '../types';

// XP thresholds and titles for each level
export const LEVELS: LevelInfo[] = [
  { level: 1,  title: 'Aloittelija',      minXP: 0,     maxXP: 100,   emoji: '🌱' },
  { level: 2,  title: 'Harjoittelija',    minXP: 100,   maxXP: 250,   emoji: '⚽' },
  { level: 3,  title: 'Pelaaja',          minXP: 250,   maxXP: 500,   emoji: '🥅' },
  { level: 4,  title: 'Vakiopelaaja',     minXP: 500,   maxXP: 900,   emoji: '👟' },
  { level: 5,  title: 'Kapteeni',         minXP: 900,   maxXP: 1400,  emoji: '🏅' },
  { level: 6,  title: 'Tuomari',          minXP: 1400,  maxXP: 2000,  emoji: '🟨' },
  { level: 7,  title: 'Päätuomari',       minXP: 2000,  maxXP: 2800,  emoji: '🔴' },
  { level: 8,  title: 'Liigaekspertti',   minXP: 2800,  maxXP: 3800,  emoji: '🏆' },
  { level: 9,  title: 'Mestari',          minXP: 3800,  maxXP: 5000,  emoji: '🌟' },
  { level: 10, title: 'Erotuomarilegenda',minXP: 5000,  maxXP: 99999, emoji: '👑' },
];

export function getLevelInfo(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getProgressToNextLevel(xp: number): number {
  const info = getLevelInfo(xp);
  const range = info.maxXP - info.minXP;
  const progress = xp - info.minXP;
  return Math.min(100, Math.round((progress / range) * 100));
}

// ── Energy system ─────────────────────────────────────────────
/** Maximum energy a user can have */
export const MAX_ENERGY = 30;
/** Each question costs this much energy */
export const ENERGY_PER_QUESTION = 1;
/** Full recharge takes 24 hours → 1 energy per 48 minutes */
export const ENERGY_RECHARGE_RATE = MAX_ENERGY / (24 * 60); // energy per minute
/** Ad reward energy */
export const AD_ENERGY_REWARD = 5;
/** Minutes between ad watches */
export const AD_COOLDOWN_MINUTES = 60;
/** Energy reward for correctly answering a weak question in review */
export const WEAK_CORRECT_ENERGY_REWARD = 1;
