import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { Question } from '../../types';

interface Props {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function TrueFalse({ question, onAnswer, disabled = false }: Props) {
  const [selected, setSelected] = useState<'true' | 'false' | null>(null);

  const handleSelect = (value: 'true' | 'false') => {
    if (disabled || selected !== null) return;
    setSelected(value);
    const correct = value === question.correctAnswer;
    onAnswer(correct);
  };

  const getBtnStyle = (value: 'true' | 'false', accent: string, accentDark: string) => {
    const base = 'flex-1 py-6 rounded-2xl font-black text-lg flex flex-col items-center gap-2 transition-all';
    if (selected === null) {
      return `${base} ${accent} border-2 border-transparent hover:border-current`;
    }
    const isCorrect = value === question.correctAnswer;
    const isSelected = selected === value;
    if (isCorrect) return `${base} bg-primary-500 text-white border-2 border-primary-600`;
    if (isSelected) return `${base} bg-danger-500 text-white border-2 border-danger-600`;
    return `${base} ${accentDark} opacity-30`;
  };

  return (
    <div className="flex gap-4 mt-2">
      <motion.button
        onClick={() => handleSelect('true')}
        disabled={selected !== null || disabled}
        className={getBtnStyle(
          'true',
          'bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300',
          'bg-gray-100 dark:bg-gray-800 text-gray-400'
        )}
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Check size={28} />
        TOSI
      </motion.button>

      <motion.button
        onClick={() => handleSelect('false')}
        disabled={selected !== null || disabled}
        className={getBtnStyle(
          'false',
          'bg-red-50 dark:bg-red-950 text-danger-700 dark:text-red-300',
          'bg-gray-100 dark:bg-gray-800 text-gray-400'
        )}
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <X size={28} />
        EPÄTOSI
      </motion.button>
    </div>
  );
}
