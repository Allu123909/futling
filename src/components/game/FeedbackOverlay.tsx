import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  show: boolean;
  correct: boolean;
  explanation: string;
  xpGained?: number;
  /** True = wrong answer but question will appear again later */
  isRequeue?: boolean;
  onContinue: () => void;
}

export default function FeedbackOverlay({
  show, correct, explanation, xpGained = 0, isRequeue = false, onContinue,
}: Props) {
  const bgClass = correct
    ? 'bg-primary-600 dark:bg-primary-700'
    : 'bg-orange-500 dark:bg-orange-700'; // orange instead of red – no penalty vibe

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl p-6 shadow-2xl ${bgClass}`}
        >
          {/* Header row */}
          <div className="flex items-center gap-3 mb-3">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="text-3xl"
            >
              {correct ? '✅' : '🔄'}
            </motion.span>
            <div>
              <h3 className="text-white font-black text-lg leading-tight">
                {correct ? 'Oikein!' : isRequeue ? 'Harjoitellaan lisää!' : 'Väärin!'}
              </h3>
              {correct && xpGained > 0 && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white/80 text-sm font-semibold"
                >
                  +{xpGained} XP
                </motion.span>
              )}
              {!correct && isRequeue && (
                <p className="text-white/80 text-xs mt-0.5">
                  Kysymys tulee uudelleen myöhemmin 👍
                </p>
              )}
            </div>
          </div>

          {/* Explanation */}
          <p className="text-white/90 text-sm leading-relaxed mb-4">
            {explanation}
          </p>

          {/* Continue button */}
          <button
            onClick={onContinue}
            className={`w-full py-4 rounded-2xl font-black text-base transition-all
              shadow-[0_4px_0_rgba(0,0,0,0.25)] active:shadow-none active:translate-y-px
              ${correct
                ? 'bg-white text-primary-700 hover:bg-primary-50'
                : 'bg-white text-orange-700 hover:bg-orange-50'
              }`}
          >
            {correct ? 'Jatka →' : isRequeue ? 'Selvä, jatketaan →' : 'Jatka →'}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
