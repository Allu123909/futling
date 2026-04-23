import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Question } from '../../types';

interface Props {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function SituationQuestion({ question, onAnswer, disabled = false }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (disabled || selected !== null) return;
    setSelected(idx);
    const correct = idx === (question.correctAnswer as number);
    onAnswer(correct);
  };

  const getOptionStyle = (idx: number) => {
    const base = 'w-full text-left p-4 rounded-2xl border-2 font-semibold transition-all cursor-pointer';
    if (selected === null) {
      return `${base} border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800
              text-gray-800 dark:text-gray-100 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950`;
    }
    if (idx === question.correctAnswer) {
      return `${base} border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-800 dark:text-primary-200`;
    }
    if (idx === selected) {
      return `${base} border-danger-500 bg-red-50 dark:bg-red-950 text-danger-800 dark:text-red-200`;
    }
    return `${base} border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-400 opacity-50`;
  };

  return (
    <div className="space-y-3">
      {/* Illustration */}
      {question.illustration && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center justify-center text-5xl py-3
                     bg-gray-50 dark:bg-gray-800 rounded-2xl"
        >
          {question.illustration}
        </motion.div>
      )}

      {question.options?.map((option, idx) => (
        <motion.button
          key={idx}
          onClick={() => handleSelect(idx)}
          disabled={selected !== null || disabled}
          className={getOptionStyle(idx)}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.07 }}
        >
          <span className="flex items-start gap-3">
            <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
              text-xs font-bold border-2 mt-0.5
              ${selected === null
                ? 'border-gray-300 dark:border-gray-500 text-gray-500'
                : idx === question.correctAnswer
                  ? 'border-primary-500 bg-primary-500 text-white'
                  : idx === selected
                    ? 'border-danger-500 bg-danger-500 text-white'
                    : 'border-gray-200 text-gray-400'
              }`}>
              {String.fromCharCode(65 + idx)}
            </span>
            <span>{option}</span>
          </span>
        </motion.button>
      ))}
    </div>
  );
}
