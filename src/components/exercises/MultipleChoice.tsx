import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Question } from '../../types';

interface Props {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function MultipleChoice({ question, onAnswer, disabled = false }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (disabled || selected !== null) return;
    setSelected(idx);
    const correct = idx === (question.correctAnswer as number);
    onAnswer(correct);
  };

  const getOptionStyle = (idx: number) => {
    if (selected === null) return 'answer-option';
    if (idx === question.correctAnswer) return 'answer-option answer-correct';
    if (idx === selected) return 'answer-option answer-wrong';
    return 'answer-option opacity-50';
  };

  return (
    <div className="space-y-3">
      {question.options?.map((option, idx) => (
        <motion.button
          key={idx}
          onClick={() => handleSelect(idx)}
          disabled={selected !== null || disabled}
          className={getOptionStyle(idx)}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.08 }}
        >
          <span className="flex items-center gap-3">
            {/* Option letter circle */}
            <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
              text-sm font-bold border-2
              ${selected === null
                ? 'border-gray-300 dark:border-gray-500 text-gray-500 dark:text-gray-400'
                : idx === question.correctAnswer
                  ? 'border-primary-500 bg-primary-500 text-white'
                  : idx === selected
                    ? 'border-danger-500 bg-danger-500 text-white'
                    : 'border-gray-200 text-gray-400'
              }`}>
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="text-left">{option}</span>
          </span>
        </motion.button>
      ))}
    </div>
  );
}
