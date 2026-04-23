import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../ui/ProgressBar';
import { MAX_ENERGY } from '../../data/levels';

interface Props {
  current: number;
  total: number;
  energy: number;
  onQuit?: () => void;
}

/** Colour class for the energy mini-bar inside lesson header */
function energyBarColor(e: number) {
  if (e <= 5)  return 'bg-red-500';
  if (e <= 12) return 'bg-orange-400';
  if (e <= 20) return 'bg-yellow-400';
  return 'bg-primary-500';
}

export default function LessonHeader({ current, total, energy, onQuit }: Props) {
  const navigate = useNavigate();

  const handleQuit = () => {
    if (onQuit) onQuit();
    else navigate('/learn');
  };

  const pct = Math.round((current / Math.max(total, 1)) * 100);
  const energyPct = Math.round((energy / MAX_ENERGY) * 100);
  const low = energy <= 5;

  return (
    <div className="sticky top-0 z-20 bg-white dark:bg-gray-900 px-4 py-3
                    border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-lg mx-auto flex items-center gap-3">
        {/* Quit */}
        <button
          onClick={handleQuit}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
        >
          <X size={20} className="text-gray-500 dark:text-gray-400" />
        </button>

        {/* Lesson progress bar */}
        <div className="flex-1">
          <ProgressBar value={current} max={Math.max(total, 1)} color="bg-primary-500" height="h-3" />
          <p className="text-xs text-center text-gray-400 mt-0.5">{current}/{total}</p>
        </div>

        {/* Energy indicator */}
        <div className="flex-shrink-0 flex items-center gap-1.5" title={`Energia: ${energy}/${MAX_ENERGY}`}>
          <span className="text-base">{low ? '🪫' : '🔋'}</span>
          <div className="flex flex-col gap-0.5">
            <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${energyBarColor(energy)}`}
                style={{ width: `${energyPct}%` }}
              />
            </div>
            <span className={`text-[10px] font-bold leading-none text-right ${low ? 'text-red-500' : 'text-gray-400'}`}>
              {energy}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
