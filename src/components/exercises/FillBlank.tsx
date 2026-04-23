import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import type { Question } from '../../types';

interface Props {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

export default function FillBlank({ question, onAnswer, disabled = false }: Props) {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Split question text at the blank placeholder "___"
  const parts = question.question.split('___');

  const handleSubmit = () => {
    if (submitted || !value.trim()) return;
    const answer = value.trim().toLowerCase();
    const expected = String(question.correctAnswer).toLowerCase();
    const isCorrect = answer === expected;
    setCorrect(isCorrect);
    setSubmitted(true);
    onAnswer(isCorrect);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="space-y-4">
      {/* Question text with inline input */}
      <div className="text-gray-800 dark:text-gray-200 text-lg font-semibold leading-relaxed flex flex-wrap items-center gap-2">
        <span>{parts[0]}</span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={submitted || disabled}
          placeholder="kirjoita vastaus"
          className={`border-b-2 bg-transparent outline-none px-2 py-1 text-center font-black
            min-w-[80px] w-24 transition-colors
            ${submitted
              ? correct
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-danger-500 text-danger-600 dark:text-danger-400'
              : 'border-primary-400 text-primary-700 dark:text-primary-300 focus:border-primary-600'
            }`}
          autoFocus
        />
        {parts[1] && <span>{parts[1]}</span>}
      </div>

      {/* Show correct answer if wrong */}
      {submitted && !correct && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-danger-600 dark:text-danger-400"
        >
          Oikea vastaus: <strong>{question.correctAnswer}</strong>
        </motion.p>
      )}

      {/* Submit button */}
      {!submitted && (
        <motion.button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          className="btn-primary w-full disabled:opacity-40"
          whileTap={{ scale: 0.97 }}
        >
          Tarkista
        </motion.button>
      )}
    </div>
  );
}
