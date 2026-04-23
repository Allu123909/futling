import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore, computeEnergy } from '../../store/useStore';
import StreakCounter from '../../components/game/StreakCounter';
import EnergyBar from '../../components/game/EnergyBar';
import { LESSONS, LAWS } from '../../data/laws';
import { getLevelInfo } from '../../data/levels';

function SeasonResetBanner({ version, onDismiss }: { version: string; onDismiss: () => void }) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-4 bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-400 dark:border-amber-600 space-y-3"
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">🆕</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-black text-amber-900 dark:text-amber-200 text-sm">
            Uusi sääntökirja ladattu – {version}
          </h3>
          <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
            Oppitunnit on nollattu sääntömuutosten vuoksi. Aloita kertaamalla uudet muutokset!
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => { navigate('/lesson/l18-1'); onDismiss(); }}
          className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors"
        >
          📋 Aloita sääntömuutoksista →
        </button>
        <button
          onClick={onDismiss}
          className="py-2 px-3 rounded-xl border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 text-xs font-semibold hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
        >
          Selvä
        </button>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { userProgress, recoverEnergy, dismissSeasonNotice } = useStore();
  const { profile, lessonProgress, seasonResetVersion } = userProgress;

  useEffect(() => { recoverEnergy(); }, []);

  const completedCount = Object.values(lessonProgress).filter(l => l.completed).length;
  const levelInfo = getLevelInfo(profile.totalXP);
  const nextLesson = LESSONS.find(l => !lessonProgress[l.id]?.completed);
  const currentEnergy = Math.floor(computeEnergy(profile));

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28 space-y-5">

      {/* Season reset banner */}
      {seasonResetVersion && (
        <SeasonResetBanner
          version={seasonResetVersion}
          onDismiss={dismissSeasonNotice}
        />
      )}

      {/* ── Hero card ── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-5 bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-lg"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-primary-200 text-sm font-semibold">Tervetuloa takaisin!</p>
            <h1 className="text-2xl font-black mt-0.5">{profile.avatarEmoji} {profile.name}</h1>
          </div>
          <StreakCounter streak={profile.streak} />
        </div>

        {/* XP bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-sm text-primary-200">
            <span>{levelInfo.emoji} Taso {levelInfo.level} – {levelInfo.title}</span>
            <span>{profile.totalXP.toLocaleString('fi')} XP</span>
          </div>
          <div className="h-2.5 bg-primary-900/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min(100, ((profile.totalXP - levelInfo.minXP) / (levelInfo.maxXP - levelInfo.minXP)) * 100)}%`
              }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        </div>
      </motion.div>

      {/* ── Quick stats ── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Oppitunnit', value: `${completedCount}/${LESSONS.length}`, emoji: '📚' },
          { label: 'Pisin putki', value: `${profile.longestStreak} pv`, emoji: '🔥' },
          { label: 'Energia', value: `${currentEnergy}/30`, emoji: '🔋' },
        ].map(({ label, value, emoji }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-3 text-center"
          >
            <div className="text-2xl mb-1">{emoji}</div>
            <div className="font-black text-gray-900 dark:text-white text-sm">{value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
          </motion.div>
        ))}
      </div>

      {/* ── Energy card ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <EnergyBar />
      </motion.div>

      {/* ── Continue learning ── */}
      {nextLesson ? (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="font-black text-gray-900 dark:text-white text-lg mb-2">Jatka oppimista</h2>
          <button
            onClick={() => navigate(`/lesson/${nextLesson.id}`)}
            disabled={currentEnergy < 1}
            className={`card p-4 w-full text-left border-2 transition-all group
              ${currentEnergy >= 1
                ? 'hover:border-primary-300 dark:hover:border-primary-600 border-transparent'
                : 'border-transparent opacity-60 cursor-not-allowed'
              }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{nextLesson.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wide">
                  Seuraava oppitunti
                </p>
                <h3 className="font-black text-gray-900 dark:text-white truncate">{nextLesson.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{nextLesson.description}</p>
              </div>
              {currentEnergy >= 1
                ? <span className="text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform text-xl">→</span>
                : <span className="text-sm text-red-400">🪫 Ei energiaa</span>
              }
            </div>
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-6 text-center border-2 border-primary-200 dark:border-primary-700"
        >
          <div className="text-5xl mb-2">🏆</div>
          <h3 className="font-black text-gray-900 dark:text-white text-lg">Kaikki oppitunnit suoritettu!</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Siirry kertaustilaan pitääksesi tietosi tuoreena.</p>
        </motion.div>
      )}

      {/* ── Laws overview ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-black text-gray-900 dark:text-white text-lg">Pelisäännöt</h2>
          <button onClick={() => navigate('/learn')} className="text-primary-600 dark:text-primary-400 text-sm font-bold">
            Näytä kaikki →
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {LAWS.slice(0, 6).map(law => {
            const lawLessons = LESSONS.filter(l => l.lawId === law.id);
            const completedInLaw = lawLessons.filter(l => lessonProgress[l.id]?.completed).length;
            const pct = lawLessons.length > 0 ? Math.round((completedInLaw / lawLessons.length) * 100) : 0;
            return (
              <motion.button
                key={law.id}
                onClick={() => navigate('/learn')}
                whileTap={{ scale: 0.97 }}
                className="card p-3 text-left hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{law.emoji}</span>
                  <span className="text-xs text-gray-400 font-bold">#{law.number}</span>
                </div>
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight mb-2">{law.title}</p>
                <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full ${law.color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-1">{completedInLaw}/{lawLessons.length} oppituntia</p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* ── Review CTA ── */}
      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        onClick={() => navigate('/review')}
        className="card p-4 w-full text-left border-2 border-dashed border-primary-300 dark:border-primary-700
                   hover:bg-primary-50 dark:hover:bg-primary-950 transition-all"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">🔄</span>
          <div>
            <h3 className="font-black text-gray-900 dark:text-white">Päivittäinen kertaus</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Heikot osa-alueet → +1 energia per oikea vastaus
            </p>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
