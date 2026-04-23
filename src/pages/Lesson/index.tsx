import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, computeEnergy } from '../../store/useStore';
import { LESSON_MAP, LAW_MAP } from '../../data/laws';
import { QUESTION_MAP } from '../../data/questions';
import { AD_ENERGY_REWARD } from '../../data/levels';
import LessonHeader from '../../components/layout/LessonHeader';
import QuestionCard from '../../components/exercises/QuestionCard';
import FeedbackOverlay from '../../components/game/FeedbackOverlay';
import XPPopup from '../../components/game/XPPopup';
import { playCorrect, playWrong, playComplete } from '../../utils/sound';

// ── Rule reading screen ───────────────────────────────────────

function RuleReadingScreen({
  lesson,
  law,
  onStart,
}: {
  lesson: import('../../types').Lesson;
  law: import('../../types').FootballLaw | undefined;
  onStart: () => void;
}) {
  /** Parse ruleText into segments: {type: 'heading'|'para', text: string} */
  const segments = lesson.ruleText
    .split('\n\n')
    .flatMap(block => block.split('\n'))
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line =>
      line.startsWith('§ ')
        ? { type: 'heading' as const, text: line.slice(2) }
        : { type: 'para' as const, text: line }
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{lesson.emoji}</span>
            <div>
              {law && (
                <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                  Sääntö {law.number} – {law.title}
                </p>
              )}
              <h1 className="text-lg font-black text-gray-900 dark:text-white leading-tight">
                {lesson.title}
              </h1>
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            📖 Lue säännöt ennen harjoitusten aloittamista
          </p>
        </div>
      </div>

      {/* Rule text */}
      <div className="flex-1 overflow-y-auto max-w-lg mx-auto w-full px-4 py-6 pb-36">
        <div className="card p-5 space-y-3">
          {segments.map((seg, i) =>
            seg.type === 'heading' ? (
              <h2
                key={i}
                className="text-sm font-black text-gray-900 dark:text-white mt-4 first:mt-0
                           border-l-4 border-primary-500 pl-3"
              >
                {seg.text}
              </h2>
            ) : (
              <p
                key={i}
                className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                {seg.text}
              </p>
            )
          )}
        </div>
      </div>

      {/* Sticky start button */}
      <div className="fixed bottom-0 inset-x-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm
                      border-t border-gray-200 dark:border-gray-800 px-4 py-4 safe-area-pb">
        <div className="max-w-lg mx-auto">
          <motion.button
            onClick={onStart}
            className="btn-primary w-full text-base py-4 flex items-center justify-center gap-2"
            whileTap={{ scale: 0.97 }}
          >
            Olen lukenut – aloita harjoitukset →
          </motion.button>
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
            {lesson.questionIds.length} kysymystä • {lesson.xpReward} XP
          </p>
        </div>
      </div>
    </div>
  );
}

// ── No-energy wall ────────────────────────────────────────────

function NoEnergyScreen({ onWatchAd, adAvailable, onQuit }: {
  onWatchAd: () => void;
  adAvailable: boolean;
  onQuit: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-6"
    >
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="text-6xl mb-4">🪫</div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Energia loppu!</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
          Energiasi on loppunut. Se latautuu automaattisesti 24 tunnissa täyteen.
        </p>
        <div className="space-y-3">
          {adAvailable && (
            <button
              onClick={onWatchAd}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              📺 Katso mainos (+{AD_ENERGY_REWARD} energiaa)
            </button>
          )}
          <button onClick={onQuit} className="btn-secondary w-full">
            Lopeta oppitunti
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Lesson completion screen ──────────────────────────────────

function CompletionScreen({ correct, wrong, xpGained, lessonTitle, onContinue }: {
  correct: number; wrong: number; xpGained: number; lessonTitle: string; onContinue: () => void;
}) {
  const total = correct + wrong;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 pb-10 text-center
                 bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950"
    >
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', delay: 0.1, stiffness: 200 }}
        className="text-8xl mb-4"
      >
        🏆
      </motion.div>
      <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-1">
        Oppitunti suoritettu!
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{lessonTitle}</p>

      <div className="grid grid-cols-3 gap-4 w-full max-w-xs mb-8">
        {[
          { label: 'Oikein', value: correct, emoji: '✅', color: 'text-primary-600 dark:text-primary-400' },
          { label: 'Tarkkuus', value: `${accuracy}%`, emoji: '🎯', color: 'text-blue-600 dark:text-blue-400' },
          { label: 'XP saatu', value: `+${xpGained}`, emoji: '⭐', color: 'text-yellow-600 dark:text-yellow-400' },
        ].map(({ label, value, emoji, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="card p-3 text-center"
          >
            <div className="text-2xl mb-1">{emoji}</div>
            <div className={`font-black text-lg ${color}`}>{value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={onContinue}
        className="btn-primary w-full max-w-xs"
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Jatka oppimista →
      </motion.button>
    </motion.div>
  );
}

// ── Main Lesson page ──────────────────────────────────────────

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    userProgress, activeSession,
    startLesson, answerQuestion, completeLesson, abandonLesson,
    spendEnergy, watchAd, canWatchAd, recoverEnergy,
  } = useStore();

  const lesson = lessonId ? LESSON_MAP[lessonId] : null;

  // ── Phase: 'reading' first unless resuming an in-progress session ──
  const [phase, setPhase] = useState<'reading' | 'questions'>(() =>
    // If there's already an active session for this exact lesson, skip reading
    activeSession?.lessonId === lessonId ? 'questions' : 'reading'
  );

  // ── Local UI state ────────────────────────────────────────
  const [feedback, setFeedback] = useState<{
    show: boolean; correct: boolean; explanation: string; xpGained: number; isRequeue: boolean;
  }>({ show: false, correct: false, explanation: '', xpGained: 0, isRequeue: false });

  const [showXP, setShowXP] = useState(false);
  const [xpAmount, setXpAmount] = useState(0);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [noEnergy, setNoEnergy] = useState(false);

  // Tracks whether the lesson should complete after the feedback is dismissed.
  // Set synchronously right after answerQuestion() so handleContinue never
  // reads a potentially-stale version of the store.
  const lessonDoneRef = useRef(false);

  // Snapshot of results — captured RIGHT BEFORE completeLesson() clears activeSession
  const [completionData, setCompletionData] = useState<{
    correct: number; wrong: number; xpGained: number;
  } | null>(null);

  const soundEnabled = userProgress.profile.soundEnabled;

  // ── Passive energy recovery tick ────────────────────────
  useEffect(() => {
    recoverEnergy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Start questions when user finishes reading ───────────
  const handleStartQuestions = () => {
    if (!lessonId) return;
    // If somehow already started (e.g., navigated away and back), just proceed
    if (!activeSession || activeSession.lessonId !== lessonId) {
      startLesson(lessonId);
    }
    setPhase('questions');
  };

  // ── Guard: lesson not found ──────────────────────────────
  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Oppituntia ei löydy.</p>
      </div>
    );
  }

  // ── Reading phase ────────────────────────────────────────
  if (phase === 'reading') {
    const law = LAW_MAP[lesson.lawId];
    return (
      <RuleReadingScreen
        lesson={lesson}
        law={law}
        onStart={handleStartQuestions}
      />
    );
  }

  // ── Completion screen (uses local snapshot, NOT activeSession) ──
  if (completionData) {
    return (
      <CompletionScreen
        correct={completionData.correct}
        wrong={completionData.wrong}
        xpGained={completionData.xpGained}
        lessonTitle={lesson.title}
        onContinue={() => navigate('/learn')}
      />
    );
  }

  // ── Wait for session to be initialised ──────────────────
  if (!activeSession) return null;

  const currentQuestionId = activeSession.questionIds[activeSession.currentIndex];
  const currentQuestion = currentQuestionId ? QUESTION_MAP[currentQuestionId] : undefined;

  // ── Handle answer ────────────────────────────────────────
  const handleAnswer = (correct: boolean) => {
    if (waitingForNext || !currentQuestion) return;

    // Re-queued questions (already answered wrong once) are free — only
    // first-time answers cost energy.
    const isAlreadyRequeued = activeSession.requeuedIds.includes(currentQuestion.id);
    if (!isAlreadyRequeued) {
      const hadEnergy = spendEnergy(1);
      if (!hadEnergy) {
        setNoEnergy(true);
        return;
      }
    }

    setWaitingForNext(true);

    const isRequeue = !correct && !activeSession.requeuedIds.includes(currentQuestion.id);

    if (correct) {
      playCorrect(soundEnabled);
      setXpAmount(currentQuestion.xpReward);
      setShowXP(true);
      setTimeout(() => setShowXP(false), 1000);
    } else {
      playWrong(soundEnabled);
    }

    // Update store (this may append question to queue if wrong & not yet requeued)
    answerQuestion(currentQuestion.id, correct);

    // Decide whether the lesson is done RIGHT NOW, immediately after the
    // synchronous store update. Storing in a ref avoids any timing issues
    // in handleContinue reading a stale snapshot.
    const fresh = useStore.getState().activeSession;
    lessonDoneRef.current = !fresh || fresh.currentIndex >= fresh.questionIds.length;

    setFeedback({
      show: true,
      correct,
      explanation: currentQuestion.explanation,
      xpGained: correct ? currentQuestion.xpReward : 0,
      isRequeue,
    });
  };

  // ── Handle continue after feedback ───────────────────────
  const handleContinue = () => {
    setFeedback(f => ({ ...f, show: false }));
    setWaitingForNext(false);

    if (lessonDoneRef.current) {
      lessonDoneRef.current = false;
      const results = completeLesson();
      playComplete(soundEnabled);
      setCompletionData(results);
    }
    // Otherwise the next question (or re-queued question) renders automatically
    // via the Zustand subscription — no extra logic needed.
  };

  // ── Ad watch handler ────────────────────────────────────
  const handleWatchAd = () => {
    // Mock: simulate a brief "ad" then grant energy
    watchAd();
    setNoEnergy(false);
  };

  // ── Quit lesson ──────────────────────────────────────────
  const handleQuit = () => {
    abandonLesson();
    navigate('/learn');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <LessonHeader
        current={activeSession.currentIndex}
        total={activeSession.questionIds.length}
        energy={Math.floor(computeEnergy(userProgress.profile))}
        onQuit={handleQuit}
      />

      <div className="max-w-lg mx-auto px-4 py-6 pb-48">
        {/* Re-queue hint */}
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <QuestionCard
              key={`${currentQuestion.id}-${activeSession.currentIndex}`}
              question={currentQuestion}
              onAnswer={handleAnswer}
              disabled={waitingForNext}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Feedback overlay */}
      <FeedbackOverlay
        show={feedback.show}
        correct={feedback.correct}
        explanation={feedback.explanation}
        xpGained={feedback.xpGained}
        isRequeue={feedback.isRequeue}
        onContinue={handleContinue}
      />

      {/* Floating XP popup */}
      <XPPopup xp={xpAmount} show={showXP} />

      {/* No-energy wall */}
      {noEnergy && (
        <NoEnergyScreen
          onWatchAd={handleWatchAd}
          adAvailable={canWatchAd()}
          onQuit={handleQuit}
        />
      )}
    </div>
  );
}
