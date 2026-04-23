import { useNavigate } from 'react-router-dom';
import { Settings, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { EnergyCompact } from '../game/EnergyBar';
import StreakCounter from '../game/StreakCounter';

export default function Header() {
  const navigate = useNavigate();
  const { userProgress, toggleDarkMode, toggleSound } = useStore();
  const { profile } = userProgress;

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm
                       border-b border-gray-100 dark:border-gray-800 px-4 py-3">
      <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-black text-primary-600 dark:text-primary-400 text-lg flex-shrink-0"
        >
          ⚽ <span className="hidden sm:inline">FootballRules</span>
        </button>

        {/* Centre: streak + energy */}
        <div className="flex items-center gap-3 flex-1 justify-center">
          <StreakCounter streak={profile.streak} compact />
          <EnergyCompact />
        </div>

        {/* Right: settings */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={toggleSound}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={profile.soundEnabled ? 'Ääni päällä' : 'Ääni pois'}
          >
            {profile.soundEnabled
              ? <Volume2 size={18} className="text-gray-600 dark:text-gray-400" />
              : <VolumeX size={18} className="text-gray-400" />}
          </button>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Vaihda teema"
          >
            {profile.darkMode
              ? <Sun size={18} className="text-yellow-400" />
              : <Moon size={18} className="text-gray-600" />}
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Settings size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
