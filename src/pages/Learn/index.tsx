import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CheckCircle2, Star } from 'lucide-react';
import { useStore, computeEnergy } from '../../store/useStore';
import { LAWS, LESSONS } from '../../data/laws';
import { AD_ENERGY_REWARD } from '../../data/levels';
import Badge from '../../components/ui/Badge';
import type { FootballLaw, Lesson } from '../../types';

const DIFFICULTY_COLORS = {
  easy: 'text-primary-600 dark:text-primary-400',
  medium: 'text-yellow-600 dark:text-yellow-400',
  hard: 'text-red-600 dark:text-red-400',
};
const DIFFICULTY_LABELS = { easy: 'Helppo', medium: 'Normaali', hard: 'Vaikea' };

// ── Energy warning modal ──────────────────────────────────────

interface EnergyWarningProps {
  lesson: Lesson;
  currentEnergy: number;
  adAvailable: boolean;
  onWatchAd: () => void;
  onStartAnyway: () => void;
  onCancel: () => void;
}

function EnergyWarningModal({
  lesson, currentEnergy, adAvailable, onWatchAd, onStartAnyway, onCancel,
}: EnergyWarningProps) {
  const needed = lesson.questionIds.length;
  const shortage = needed - currentEnergy;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-6"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="bg-white dark:bg-gray-800 rounded-3xl p-7 max-w-sm w-full shadow-2xl"
      >
        {/* Icon */}
        <div className="text-5xl text-center mb-4">⚡</div>

        <h2 className="text-xl font-black text-gray-900 dark:text-white text-center mb-1">
          Energia voi loppua kesken!
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-5">
          Oppitunti <strong className="text-gray-700 dark:text-gray-300">{lesson.title}</strong> vaatii{' '}
          <strong>{needed} 🔋</strong>, mutta sinulla on vain{' '}
          <strong className="text-red-500">{currentEnergy} 🔋</strong>.
          {shortage > 0 && ` Puuttuu ${shortage} energiaa.`}
        </p>

        <div className="space-y-3">
          {/* Watch ad */}
          {adAvailable && (
            <button
              onClick={onWatchAd}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              📺 Katso mainos (+{AD_ENERGY_REWARD} 🔋)
            </button>
          )}

          {/* Start anyway */}
          <button
            onClick={onStartAnyway}
            className="w-full py-3 px-4 rounded-2xl border-2 border-gray-200 dark:border-gray-600
                       font-bold text-gray-700 dark:text-gray-300
                       hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Aloita silti ({currentEnergy} kysymystä)
          </button>

          {/* Cancel */}
          <button
            onClick={onCancel}
            className="w-full py-2 text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            Peruuta
          </button>
        </div>

        {/* Tip about weak review */}
        <p className="mt-4 text-xs text-center text-gray-400 dark:text-gray-500">
          💡 Voit myös ansaita energiaa kertaustilassa oikeilla vastauksilla (+1 🔋 / oikea)
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Lesson card ───────────────────────────────────────────────

function LessonCard({
  lesson,
  law,
  onClickLesson,
}: {
  lesson: Lesson;
  law: FootballLaw;
  onClickLesson: (lesson: Lesson) => void;
}) {
  const { getLessonProgress, isLessonUnlocked, activeSession } = useStore();
  const progress = getLessonProgress(lesson.id);
  const unlocked = isLessonUnlocked(lesson.id);

  const isCompleted  = progress.completed;
  const isInProgress = !isCompleted && activeSession?.lessonId === lesson.id;

  const handleClick = () => {
    if (!unlocked) return;
    onClickLesson(lesson);
  };

  // Card border + background based on status
  const cardClass = (() => {
    if (!unlocked)    return 'opacity-60 cursor-not-allowed border-2 border-transparent';
    if (isCompleted)  return 'border-2 border-green-500 dark:border-green-500 bg-green-50 dark:bg-green-950/40 hover:shadow-md hover:border-green-600';
    if (isInProgress) return 'border-2 border-yellow-400 dark:border-yellow-400 bg-yellow-50 dark:bg-yellow-950/30 hover:shadow-md hover:border-yellow-500';
    return 'border-2 border-transparent hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700';
  })();

  // Icon background
  const iconBg = (() => {
    if (isCompleted)  return 'bg-green-100 dark:bg-green-900/60';
    if (isInProgress) return 'bg-yellow-100 dark:bg-yellow-900/50';
    if (unlocked)     return 'bg-gray-100 dark:bg-gray-700';
    return 'bg-gray-100 dark:bg-gray-800';
  })();

  return (
    <motion.button
      onClick={handleClick}
      whileTap={unlocked ? { scale: 0.97 } : {}}
      className={`card p-4 w-full text-left transition-all ${cardClass}`}
    >
      <div className="flex items-start gap-3">
        {/* Lesson icon */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${iconBg}`}>
          {!unlocked ? '🔒' : lesson.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-bold text-gray-900 dark:text-white text-sm truncate">
              {lesson.title}
            </h3>
            {isCompleted && (
              <CheckCircle2 size={15} className="text-green-500 flex-shrink-0" />
            )}
            {isInProgress && (
              <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400 flex-shrink-0">
                ⏳ Kesken
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
            {lesson.description}
          </p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={`text-xs font-semibold ${DIFFICULTY_COLORS[lesson.difficulty]}`}>
              {DIFFICULTY_LABELS[lesson.difficulty]}
            </span>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-xs text-yellow-600 dark:text-yellow-400 font-bold flex items-center gap-0.5">
              <Star size={10} className="fill-current" />
              {lesson.xpReward} XP
            </span>
            {isCompleted && progress.bestAccuracy > 0 && (
              <>
                <span className="text-gray-300 dark:text-gray-600">•</span>
                <span className="text-xs text-green-600 dark:text-green-400 font-semibold">
                  🎯 {progress.bestAccuracy}%
                </span>
              </>
            )}
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <span className="text-xs text-gray-400">
              🔋 {lesson.questionIds.length}
            </span>
          </div>
        </div>

        {/* Right icon */}
        {!unlocked ? (
          <Lock size={16} className="text-gray-400 flex-shrink-0 mt-1" />
        ) : isCompleted ? (
          <span className="text-green-500 dark:text-green-400 font-black text-lg mt-0.5">✓</span>
        ) : isInProgress ? (
          <span className="text-yellow-500 dark:text-yellow-400 font-black text-lg mt-0.5">→</span>
        ) : (
          <span className="text-gray-300 dark:text-gray-600 mt-1">›</span>
        )}
      </div>
    </motion.button>
  );
}

// ── Main page ─────────────────────────────────────────────────

export default function LearnPage() {
  const navigate = useNavigate();
  const visibleLaws = LAWS.filter(law => !law.hidden);
  const [expandedLaw, setExpandedLaw] = useState<string | null>(visibleLaws[0]?.id ?? null);
  const [warningLesson, setWarningLesson] = useState<Lesson | null>(null);

  const { userProgress, watchAd, canWatchAd, recoverEnergy } = useStore();
  const { lessonProgress } = userProgress;

  const currentEnergy = Math.floor(computeEnergy(userProgress.profile));

  const handleLessonClick = (lesson: Lesson) => {
    recoverEnergy();
    const energy = Math.floor(computeEnergy(useStore.getState().userProgress.profile));
    // Warn if energy is not enough to cover all questions
    if (energy < lesson.questionIds.length) {
      setWarningLesson(lesson);
    } else {
      navigate(`/lesson/${lesson.id}`);
    }
  };

  const handleWatchAd = () => {
    watchAd();
    // After watching, recalculate and re-check
    recoverEnergy();
    if (warningLesson) {
      const energy = Math.floor(computeEnergy(useStore.getState().userProgress.profile));
      if (energy >= warningLesson.questionIds.length) {
        // Now enough — go directly
        const lessonId = warningLesson.id;
        setWarningLesson(null);
        navigate(`/lesson/${lessonId}`);
      }
      // If still not enough, keep modal open (energy updated)
    }
  };

  const handleStartAnyway = () => {
    if (!warningLesson) return;
    const lessonId = warningLesson.id;
    setWarningLesson(null);
    navigate(`/lesson/${lessonId}`);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28">
      <div className="mb-5">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">Oppitunnit</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Jalkapallon 17 sääntöä – {LESSONS.filter(l => lessonProgress[l.id]?.completed && visibleLaws.some(law => law.id === l.lawId)).length}/{LESSONS.filter(l => visibleLaws.some(law => law.id === l.lawId)).length} oppituntia suoritettu
        </p>
      </div>

      <div className="space-y-3">
        {visibleLaws.map(law => {
          const lawLessons = LESSONS.filter(l => l.lawId === law.id);
          const completedInLaw = lawLessons.filter(l => lessonProgress[l.id]?.completed).length;
          const isExpanded = expandedLaw === law.id;
          const allDone = completedInLaw === lawLessons.length;

          return (
            <motion.div key={law.id} layout>
              {/* Law header */}
              <button
                onClick={() => setExpandedLaw(isExpanded ? null : law.id)}
                className={`w-full card p-4 flex items-center gap-3 text-left transition-all
                  hover:shadow-md border-2
                  ${allDone
                    ? 'border-green-400 dark:border-green-600 bg-green-50/60 dark:bg-green-950/20'
                    : isExpanded
                      ? 'border-primary-200 dark:border-primary-700'
                      : 'border-transparent'
                  }`}
              >
                {/* Law emoji with color accent */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl
                  ${law.color} bg-opacity-15`}>
                  {law.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="gray" size="sm">Sääntö {law.number}</Badge>
                    {allDone && <CheckCircle2 size={14} className="text-green-500" />}
                  </div>
                  <h3 className="font-black text-gray-900 dark:text-white mt-0.5">
                    {law.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {law.description}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-xs text-gray-400 font-medium">
                    {completedInLaw}/{lawLessons.length}
                  </span>
                  <span className={`transition-transform ${isExpanded ? 'rotate-90' : ''} text-gray-400`}>
                    ›
                  </span>
                </div>
              </button>

              {/* Lessons list */}
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 pl-4 space-y-2"
                >
                  {lawLessons.map(lesson => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      law={law}
                      onClickLesson={handleLessonClick}
                    />
                  ))}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Energy warning modal */}
      <AnimatePresence>
        {warningLesson && (
          <EnergyWarningModal
            lesson={warningLesson}
            currentEnergy={currentEnergy}
            adAvailable={canWatchAd()}
            onWatchAd={handleWatchAd}
            onStartAnyway={handleStartAnyway}
            onCancel={() => setWarningLesson(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
