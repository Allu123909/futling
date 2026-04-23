import { motion } from 'framer-motion';
import type { Question } from '../../types';
import MultipleChoice from './MultipleChoice';
import TrueFalse from './TrueFalse';
import FillBlank from './FillBlank';
import SituationQuestion from './SituationQuestion';
import Badge from '../ui/Badge';

interface Props {
  question: Question;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}

const DIFFICULTY_LABELS = { easy: 'Helppo', medium: 'Normaali', hard: 'Vaikea' };
const DIFFICULTY_VARIANTS = { easy: 'primary', medium: 'gold', hard: 'danger' } as const;
const TYPE_LABELS = {
  'multiple-choice': 'Monivalinta',
  'true-false': 'Tosi/Epätosi',
  'fill-blank': 'Täydennys',
  'situation': 'Tilannekysymys',
};

export default function QuestionCard({ question, onAnswer, disabled = false }: Props) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="space-y-4"
    >
      {/* Type & difficulty badges */}
      <div className="flex gap-2 flex-wrap">
        <Badge variant="gray">{TYPE_LABELS[question.type]}</Badge>
        <Badge variant={DIFFICULTY_VARIANTS[question.difficulty]}>
          {DIFFICULTY_LABELS[question.difficulty]}
        </Badge>
        <Badge variant="gold">⭐ {question.xpReward} XP</Badge>
      </div>

      {/* Question text */}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-snug">
        {question.type !== 'fill-blank' ? question.question : null}
      </h2>

      {/* Exercise component */}
      {question.type === 'multiple-choice' && (
        <MultipleChoice question={question} onAnswer={onAnswer} disabled={disabled} />
      )}
      {question.type === 'true-false' && (
        <TrueFalse question={question} onAnswer={onAnswer} disabled={disabled} />
      )}
      {question.type === 'fill-blank' && (
        <FillBlank question={question} onAnswer={onAnswer} disabled={disabled} />
      )}
      {question.type === 'situation' && (
        <SituationQuestion question={question} onAnswer={onAnswer} disabled={disabled} />
      )}
    </motion.div>
  );
}
