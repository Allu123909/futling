import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, computeEnergy } from '../../store/useStore';
import XPBar from '../../components/game/XPBar';
import StreakCounter from '../../components/game/StreakCounter';
import EnergyBar from '../../components/game/EnergyBar';
import { LESSONS } from '../../data/laws';
import { QUESTIONS } from '../../data/questions';

const AVATARS = ['⚽', '🏆', '🎯', '🦁', '🦅', '🐺', '🔥', '⭐', '🎖️', '👑'];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { userProgress, updateProfile, toggleDarkMode, toggleSound, resetProgress } = useStore();
  const { profile, lessonProgress, questionStats } = userProgress;

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const completedLessons = Object.values(lessonProgress).filter(l => l.completed).length;
  const totalAttempts = Object.values(questionStats).reduce((s, q) => s + q.attempts, 0);
  const totalCorrect  = Object.values(questionStats).reduce((s, q) => s + q.correct, 0);
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const weakQuestions = Object.values(questionStats)
    .filter(q => q.weakScore > 0.5)
    .sort((a, b) => b.weakScore - a.weakScore)
    .slice(0, 3);

  const currentEnergy = Math.floor(computeEnergy(profile));

  const saveName = () => {
    if (nameInput.trim()) updateProfile({ name: nameInput.trim() });
    setEditingName(false);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28 space-y-5">
      <h1 className="text-2xl font-black text-gray-900 dark:text-white">Profiili</h1>

      {/* ── Avatar & name ── */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 text-center">
        <div className="text-7xl mb-3">{profile.avatarEmoji}</div>

        {editingName ? (
          <div className="flex gap-2 justify-center mb-2">
            <input
              className="border-2 border-primary-400 rounded-xl px-3 py-2 text-center font-bold
                         bg-white dark:bg-gray-700 dark:text-white focus:outline-none max-w-[180px]"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveName()}
              autoFocus
            />
            <button onClick={saveName} className="btn-primary py-2 px-4 text-sm">OK</button>
          </div>
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="text-xl font-black text-gray-900 dark:text-white hover:text-primary-600 transition-colors"
          >
            {profile.name} ✏️
          </button>
        )}

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Liittynyt {new Date(profile.joinedAt).toLocaleDateString('fi-FI')}
        </p>

        {/* Avatar picker */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {AVATARS.map(a => (
            <button
              key={a}
              onClick={() => updateProfile({ avatarEmoji: a })}
              className={`text-2xl p-1.5 rounded-xl transition-all
                ${profile.avatarEmoji === a
                  ? 'bg-primary-100 dark:bg-primary-900 scale-110'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              {a}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── XP & level ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card p-5">
        <h2 className="font-black text-gray-900 dark:text-white mb-3">Taso & XP</h2>
        <XPBar xp={profile.totalXP} />
      </motion.div>

      {/* ── Energy ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
        <EnergyBar />
      </motion.div>

      {/* ── Stats grid ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 gap-3">
        {[
          { label: 'Suoritettu', value: `${completedLessons}/${LESSONS.length}`, emoji: '📚', sub: 'oppituntia' },
          { label: 'Putki', value: `${profile.streak} pv`, emoji: '🔥', sub: `pisin ${profile.longestStreak} pv` },
          { label: 'Tarkkuus', value: `${overallAccuracy}%`, emoji: '🎯', sub: `${totalAttempts} vastausta` },
          { label: 'Energia', value: `${currentEnergy}/30`, emoji: '🔋', sub: '24h lataus' },
        ].map(({ label, value, emoji, sub }) => (
          <div key={label} className="card p-4">
            <div className="text-2xl mb-1">{emoji}</div>
            <div className="font-black text-lg text-gray-900 dark:text-white">{value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </motion.div>

      {/* ── Weak areas ── */}
      {weakQuestions.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-5">
          <h2 className="font-black text-gray-900 dark:text-white mb-3">💪 Harjoiteltavaa</h2>
          <div className="space-y-2">
            {weakQuestions.map(wq => {
              const q = QUESTIONS.find(q => q.id === wq.questionId);
              if (!q) return null;
              const acc = wq.attempts > 0 ? Math.round((wq.correct / wq.attempts) * 100) : 0;
              return (
                <div key={wq.questionId} className="flex items-start gap-3 p-2 rounded-xl bg-orange-50 dark:bg-orange-950/30">
                  <span className="text-xl">🔄</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 line-clamp-2">{q.question}</p>
                    <p className="text-xs text-orange-500 mt-0.5">{acc}% oikein ({wq.attempts} vastausta)</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* ── Streak ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5 flex items-center gap-5">
        <StreakCounter streak={profile.streak} />
        <div>
          <h2 className="font-black text-gray-900 dark:text-white">Päivittäinen putki</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Pisin putki: {profile.longestStreak} päivää 🏆</p>
          <p className="text-xs text-gray-400 mt-1">Pelaa joka päivä pitääksesi putken!</p>
        </div>
      </motion.div>

      {/* ── Settings ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-5 space-y-3">
        <h2 className="font-black text-gray-900 dark:text-white mb-1">Asetukset</h2>
        {[
          { label: 'Tumma tila', emoji: profile.darkMode ? '🌙' : '☀️', value: profile.darkMode, onToggle: toggleDarkMode },
          { label: 'Äänitehosteet', emoji: profile.soundEnabled ? '🔊' : '🔇', value: profile.soundEnabled, onToggle: toggleSound },
        ].map(({ label, emoji, value, onToggle }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">{emoji} {label}</span>
            <button
              onClick={onToggle}
              className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-6' : 'translate-x-0.5'}`} />
            </button>
          </div>
        ))}

        {/* Admin link */}
        <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => navigate('/admin')}
            className="w-full py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700
                       text-gray-600 dark:text-gray-400 font-bold text-sm
                       hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            🛡️ Admin-paneeli
          </button>
        </div>

        {/* Reset progress */}
        <div>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="w-full py-3 rounded-2xl border-2 border-red-200 dark:border-red-800
                       text-red-600 dark:text-red-400 font-bold text-sm
                       hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          >
            🗑️ Nollaa edistyminen
          </button>
        </div>
      </motion.div>

      {/* ── Reset confirm modal ── */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-6"
            onClick={() => setShowResetConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-3xl p-7 max-w-sm w-full shadow-2xl"
            >
              <div className="text-5xl text-center mb-4">⚠️</div>
              <h2 className="text-xl font-black text-gray-900 dark:text-white text-center mb-2">
                Nollaa edistyminen?
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
                Kaikki oppitunnit, XP, taso, putki ja kysymystilastot nollataan.
                Nimeä ja asetuksia ei muuteta. <strong className="text-red-500">Toimintoa ei voi peruuttaa.</strong>
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    resetProgress();
                    setShowResetConfirm(false);
                  }}
                  className="w-full py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white
                             font-black transition-colors shadow-[0_3px_0_#b91c1c]
                             active:shadow-none active:translate-y-px"
                >
                  🗑️ Kyllä, nollaa kaikki
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="w-full py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-600
                             font-bold text-gray-700 dark:text-gray-300
                             hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Peruuta
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
