import { motion } from 'framer-motion';

interface Props {
  streak: number;
  compact?: boolean;
}

export default function StreakCounter({ streak, compact = false }: Props) {
  if (streak === 0) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-1 text-orange-500 font-bold">
        <span>🔥</span>
        <span className="text-sm">{streak}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-4xl"
      >
        🔥
      </motion.div>
      <span className="text-2xl font-black text-orange-500">{streak}</span>
      <span className="text-xs text-gray-500 dark:text-gray-400">päivän putki</span>
    </motion.div>
  );
}
