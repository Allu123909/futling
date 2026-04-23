import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore, computeEnergy, minutesToFullEnergy } from '../../store/useStore';
import { MAX_ENERGY, AD_ENERGY_REWARD } from '../../data/levels';

/** Format minutes → "Xh Ymin" */
function formatTime(minutes: number): string {
  if (!isFinite(minutes) || minutes <= 0) return 'Täynnä!';
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h > 0) return `${h}h ${m}min`;
  return `${m}min`;
}

/** Colour class based on energy level */
function energyColor(energy: number): string {
  if (energy <= 5)  return 'bg-red-500';
  if (energy <= 12) return 'bg-orange-400';
  if (energy <= 20) return 'bg-yellow-400';
  return 'bg-primary-500';
}

// ── Compact version (for Header / LessonHeader) ───────────────

export function EnergyCompact() {
  // Select the computed energy directly — Zustand only re-renders when
  // this NUMBER changes, avoiding the infinite-loop caused by subscribing
  // to the full profile object.
  const energy = useStore(s => Math.floor(computeEnergy(s.userProgress.profile)));
  const recoverEnergy = useStore(s => s.recoverEnergy);

  // Persist passive recovery every 60 s. recoverEnergy is a stable
  // Zustand action reference — the effect never re-runs.
  useEffect(() => {
    recoverEnergy();
    const id = setInterval(recoverEnergy, 60_000);
    return () => clearInterval(id);
  }, [recoverEnergy]);

  const pct = (energy / MAX_ENERGY) * 100;
  const low = energy <= 5;

  return (
    <div className="flex items-center gap-1.5" title={`Energia: ${energy}/${MAX_ENERGY}`}>
      <motion.span
        className="text-lg"
        animate={low ? { scale: [1, 1.2, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        🔋
      </motion.span>
      <div className="flex flex-col gap-0.5">
        <div className="w-14 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${energyColor(energy)}`}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className={`text-[10px] font-bold leading-none ${low ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
          {energy}/{MAX_ENERGY}
        </span>
      </div>
    </div>
  );
}

// ── Full card version (for Home / Profile) ────────────────────

export default function EnergyBar() {
  // Use selectors for individual values — avoids re-subscribing to the
  // whole profile object and triggering the infinite-loop bug.
  const energy         = useStore(s => computeEnergy(s.userProgress.profile));
  const lastAdWatchedAt = useStore(s => s.userProgress.profile.lastAdWatchedAt);
  const watchAd        = useStore(s => s.watchAd);
  const canWatchAd     = useStore(s => s.canWatchAd);
  const recoverEnergy  = useStore(s => s.recoverEnergy);

  const [adCooldown, setAdCooldown] = useState(0); // seconds remaining
  const [adWatching, setAdWatching] = useState(false);
  const [justEarned, setJustEarned] = useState(false);

  // Persist passive recovery every 60 s
  useEffect(() => {
    recoverEnergy();
    const id = setInterval(recoverEnergy, 60_000);
    return () => clearInterval(id);
  }, [recoverEnergy]);

  // Ad cooldown countdown — depends only on the timestamp string, not the
  // whole profile object
  useEffect(() => {
    if (!lastAdWatchedAt) { setAdCooldown(0); return; }
    const update = () => {
      const elapsed = (Date.now() - new Date(lastAdWatchedAt).getTime()) / 1000;
      const remaining = Math.max(0, 60 * 60 - elapsed); // 60 min cooldown
      setAdCooldown(Math.ceil(remaining));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [lastAdWatchedAt]);

  const pct = Math.min(100, (energy / MAX_ENERGY) * 100);
  const minsToFull = minutesToFullEnergy(useStore.getState().userProgress.profile);
  const isFull = energy >= MAX_ENERGY;

  const handleWatchAd = () => {
    if (!canWatchAd() || adWatching) return;
    setAdWatching(true);
    // Simulate 3-second "ad"
    setTimeout(() => {
      watchAd();
      setAdWatching(false);
      setJustEarned(true);
      setTimeout(() => setJustEarned(false), 2000);
    }, 3000);
  };

  return (
    <div className="card p-4 space-y-3">
      {/* Title row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🔋</span>
          <span className="font-black text-gray-900 dark:text-white">Energia</span>
        </div>
        <span className={`font-black text-lg ${energy <= 5 ? 'text-red-500' : 'text-gray-700 dark:text-gray-200'}`}>
          {Math.floor(energy)}/{MAX_ENERGY}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${energyColor(Math.floor(energy))}`}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* Status text */}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        {isFull
          ? '✅ Energia on täynnä – hyppää pelaamaan!'
          : `⏳ Täynnä ${formatTime(Math.ceil(minsToFull))} kuluttua`}
      </p>

      {/* Ad button */}
      {!isFull && (
        <div className="space-y-2">
          <button
            onClick={handleWatchAd}
            disabled={!canWatchAd() || adWatching}
            className={`w-full py-3 rounded-2xl font-bold text-sm transition-all
              flex items-center justify-center gap-2
              ${canWatchAd() && !adWatching
                ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-px'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
          >
            {adWatching ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                >⏳</motion.span>
                Ladataan mainosta…
              </>
            ) : (
              <>
                📺 Katso mainos (+{AD_ENERGY_REWARD} energiaa)
                {adCooldown > 0 && (
                  <span className="text-xs opacity-70">
                    ({Math.floor(adCooldown / 60)}min)
                  </span>
                )}
              </>
            )}
          </button>

          {/* Hint: answer weak questions */}
          <p className="text-xs text-center text-gray-400 dark:text-gray-500">
            💡 Vastaa oikein <strong>Heikot osa-alueet</strong> -kertauksessa → +1 energia / kysymys
          </p>
        </div>
      )}

      {/* "Just earned" flash */}
      {justEarned && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="text-center text-primary-600 dark:text-primary-400 font-bold text-sm"
        >
          +{AD_ENERGY_REWARD} energiaa ladattu! 🔋
        </motion.p>
      )}
    </div>
  );
}
