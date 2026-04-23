import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useStore, computeEnergy } from '../../store/useStore';
import { QUESTION_MAP } from '../../data/questions';
import LessonHeader from '../../components/layout/LessonHeader';
import QuestionCard from '../../components/exercises/QuestionCard';
import FeedbackOverlay from '../../components/game/FeedbackOverlay';
import XPPopup from '../../components/game/XPPopup';
import { playCorrect, playWrong, playComplete } from '../../utils/sound';
import type { ReviewMode } from '../../types';

// ── Mode selection screen ─────────────────────────────────────

const MODES: { mode: ReviewMode; title: string; desc: string; emoji: string; color: string }[] = [
  {
    mode: 'all',
    title: 'Kaikki säännöt',
    desc: 'Kertaa kaikki 17 sääntöä sekoitetussa järjestyksessä',
    emoji: '📚',
    color: 'bg-blue-500',
  },
  {
    mode: 'weak',
    title: 'Heikot osa-alueet',
    desc: 'Oikeat vastaukset lataavat energiaa (+1 🔋 per oikea vastaus)',
    emoji: '💪',
    color: 'bg-orange-500',
  },
  {
    mode: 'seasonal',
    title: 'Kausikertaus',
    desc: 'Täydellinen läpikäynti kaikesta – esim. talvitauon jälkeen',
    emoji: '🏆',
    color: 'bg-purple-600',
  },
];

function ModeSelector({ onSelect }: { onSelect: (mode: ReviewMode) => void }) {
  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">Kertaus</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Valitse kertaustapa
        </p>
      </div>

      <div className="space-y-3">
        {MODES.map(({ mode, title, desc, emoji, color }, i) => (
          <motion.button
            key={mode}
            onClick={() => onSelect(mode)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            className="card p-4 w-full text-left hover:shadow-md transition-all
                       border-2 border-transparent hover:border-primary-200 dark:hover:border-primary-700"
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-3xl flex-shrink-0`}>
                {emoji}
              </div>
              <div>
                <h3 className="font-black text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 bg-primary-50 dark:bg-primary-950 rounded-2xl"
      >
        <p className="text-sm text-primary-700 dark:text-primary-300">
          💡 <strong>Vinkki:</strong> Heikkojen osa-alueiden kertaus perustuu vastauksiisi –
          mitä useammin vastaat väärin, sitä todennäköisemmin kysymys tulee uudelleen.
        </p>
      </motion.div>
    </div>
  );
}

// ── Results screen ────────────────────────────────────────────

interface ResultsProps {
  correct: number;
  wrong: number;
  xpGained: number;
  mode: ReviewMode;
  onDone: () => void;
}

function ResultsScreen({ correct, wrong, xpGained, mode, onDone }: ResultsProps) {
  const total = correct + wrong;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const modeLabel = MODES.find(m => m.mode === mode)?.title ?? 'Kertaus';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 pb-10 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="text-8xl mb-4"
      >
        {accuracy >= 80 ? '🌟' : accuracy >= 50 ? '👍' : '📖'}
      </motion.div>

      <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-1">
        Kertaus valmis!
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{modeLabel}</p>

      <div className="grid grid-cols-3 gap-4 w-full max-w-xs mb-8">
        {[
          { label: 'Oikein', value: correct, emoji: '✅', color: 'text-primary-600' },
          { label: 'Tarkkuus', value: `${accuracy}%`, emoji: '🎯', color: 'text-blue-600' },
          { label: 'XP saatu', value: `+${xpGained}`, emoji: '⭐', color: 'text-yellow-600' },
        ].map(({ label, value, emoji, color }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-3 text-center"
          >
            <div className="text-2xl mb-1">{emoji}</div>
            <div className={`font-black text-lg ${color}`}>{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={onDone}
        className="btn-primary w-full max-w-xs"
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Takaisin
      </motion.button>
    </motion.div>
  );
}

// ── Main Review page ──────────────────────────────────────────

export default function ReviewPage() {
  const navigate = useNavigate();
  const {
    userProgress, activeReview,
    startReview, answerReviewQuestion, completeReview,
  } = useStore();
  const soundEnabled = userProgress.profile.soundEnabled;

  const [feedback, setFeedback] = useState<{
    show: boolean; correct: boolean; explanation: string; xpGained: number;
  }>({ show: false, correct: false, explanation: '', xpGained: 0 });
  const [showXP, setShowXP] = useState(false);
  const [xpAmount, setXpAmount] = useState(0);
  const [done, setDone] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);

  const handleSelectMode = (mode: ReviewMode) => {
    setDone(false);
    startReview(mode);
  };

  const handleAnswer = useCallback((correct: boolean) => {
    if (waitingForNext || !activeReview) return;
    setWaitingForNext(true);

    const questionId = activeReview.questionIds[activeReview.currentIndex];
    const question = QUESTION_MAP[questionId];

    if (correct) {
      playCorrect(soundEnabled);
      const xp = 5;
      setXpAmount(xp);
      setShowXP(true);
      setTimeout(() => setShowXP(false), 1000);
    } else {
      playWrong(soundEnabled);
    }

    answerReviewQuestion(questionId, correct);
    setFeedback({
      show: true,
      correct,
      explanation: question?.explanation ?? '',
      xpGained: correct ? 5 : 0,
    });
  }, [waitingForNext, activeReview, soundEnabled, answerReviewQuestion]);

  const handleContinue = () => {
    setFeedback(f => ({ ...f, show: false }));
    setWaitingForNext(false);

    if (!activeReview) return;
    const nextIndex = activeReview.currentIndex;
    if (nextIndex >= activeReview.questionIds.length) {
      playComplete(soundEnabled);
      setDone(true);
      completeReview();
    }
  };

  // ── No active session: show mode selector ─────────────────
  if (!activeReview) {
    return <ModeSelector onSelect={handleSelectMode} />;
  }

  // ── Done: show results ────────────────────────────────────
  if (done || activeReview.currentIndex >= activeReview.questionIds.length) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
        <ResultsScreen
          correct={activeReview.correct}
          wrong={activeReview.wrong}
          xpGained={Math.round(activeReview.correct * 5)}
          mode={activeReview.mode}
          onDone={() => navigate('/')}
        />
      </div>
    );
  }

  // ── Active question ───────────────────────────────────────
  const questionId = activeReview.questionIds[activeReview.currentIndex];
  const question = QUESTION_MAP[questionId];

  if (!question) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <LessonHeader
        current={activeReview.currentIndex}
        total={activeReview.questionIds.length}
        energy={Math.floor(computeEnergy(userProgress.profile))}
        onQuit={() => { completeReview(); navigate('/'); }}
      />

      <div className="max-w-lg mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <QuestionCard
            key={question.id}
            question={question}
            onAnswer={handleAnswer}
            disabled={waitingForNext}
          />
        </AnimatePresence>
      </div>

      <FeedbackOverlay
        show={feedback.show}
        correct={feedback.correct}
        explanation={feedback.explanation}
        xpGained={feedback.xpGained}
        onContinue={handleContinue}
      />

      <XPPopup xp={xpAmount} show={showXP} />
    </div>
  );
}
