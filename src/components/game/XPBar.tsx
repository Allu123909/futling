import { motion } from 'framer-motion';
import { getLevelInfo, getProgressToNextLevel } from '../../data/levels';

interface Props {
  xp: number;
  compact?: boolean;
}

export default function XPBar({ xp, compact = false }: Props) {
  const info = getLevelInfo(xp);
  const progress = getProgressToNextLevel(xp);

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-lg">{info.emoji}</span>
        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 w-10 text-right">
          Taso {info.level}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-sm">
        <span className="font-bold text-gray-700 dark:text-gray-300">
          {info.emoji} Taso {info.level} – {info.title}
        </span>
        <span className="text-gold-600 dark:text-gold-400 font-bold">
          {xp.toLocaleString('fi')} XP
        </span>
      </div>
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>{info.minXP} XP</span>
        <span>{info.maxXP} XP</span>
      </div>
    </div>
  );
}
