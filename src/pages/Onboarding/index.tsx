import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

const STEPS = [
  {
    emoji: '⚽',
    title: 'Tervetuloa FootballRules-sovellukseen!',
    body: 'Opi jalkapallon 17 virallista sääntöä interaktiivisesti – Duolingon tapaan.',
  },
  {
    emoji: '🏆',
    title: 'Ansaitse XP ja nouse tasoilla',
    body: 'Jokainen oikea vastaus tuo XP-pisteitä. Kerää tarittävästi XP:tä noustaksesi tasolta toiselle.',
  },
  {
    emoji: '🔥',
    title: 'Pidä putki voimassa',
    body: 'Pelaa joka päivä ja pidä oppimisputkesi voimassa. Putkia voi kasvaa hyvin pitkiksi!',
  },
  {
    emoji: '❤️',
    title: 'Varo virheitä',
    body: 'Sinulla on 5 elämää. Jokainen väärä vastaus vie yhden – ne palautuvat 30 min välein.',
  },
  {
    emoji: '🔄',
    title: 'Kertaa säännöllisesti',
    body: 'Kertaustila auttaa sinua palauttamaan mieliin heikot kohdat ja valmistautumaan kauteen.',
  },
];

const AVATARS = ['⚽', '🏆', '🎯', '🦁', '🦅', '🐺', '🔥', '⭐'];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { updateProfile, completeOnboarding } = useStore();

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('⚽');
  const [showNameStep, setShowNameStep] = useState(false);

  const isLast = step === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      setShowNameStep(true);
    } else {
      setStep(s => s + 1);
    }
  };

  const handleStart = () => {
    updateProfile({
      name: name.trim() || 'Pelaaja',
      avatarEmoji: avatar,
    });
    completeOnboarding();
    navigate('/');
  };

  if (showNameStep) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-b from-primary-600 to-primary-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center w-full max-w-sm"
        >
          <div className="text-6xl mb-4">{avatar}</div>
          <h1 className="text-2xl font-black text-white mb-2">Mikä on nimesi?</h1>
          <p className="text-primary-200 text-sm mb-6">Voit muuttaa tätä myöhemmin profiilissasi.</p>

          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Syötä nimesi"
            className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/50
                       rounded-2xl px-4 py-3 font-bold text-lg text-center focus:outline-none
                       focus:border-white mb-4"
            onKeyDown={e => e.key === 'Enter' && handleStart()}
            autoFocus
          />

          <p className="text-white font-semibold mb-3">Valitse avatar:</p>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {AVATARS.map(a => (
              <button
                key={a}
                onClick={() => setAvatar(a)}
                className={`text-3xl p-2 rounded-2xl transition-all
                  ${avatar === a
                    ? 'bg-white scale-110 shadow-lg'
                    : 'bg-white/20 hover:bg-white/30'
                  }`}
              >
                {a}
              </button>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="bg-white text-primary-700 font-black py-4 px-8 rounded-2xl w-full
                       shadow-[0_4px_0_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-1
                       transition-all text-lg"
          >
            Aloitetaan! 🚀
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-primary-600 to-primary-800">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ type: 'spring', damping: 25 }}
            className="text-center max-w-sm"
          >
            <motion.div
              className="text-8xl mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
            >
              {STEPS[step].emoji}
            </motion.div>
            <h1 className="text-2xl font-black text-white mb-3">
              {STEPS[step].title}
            </h1>
            <p className="text-primary-100 text-base leading-relaxed">
              {STEPS[step].body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 pb-4">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all
              ${i === step ? 'bg-white w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>

      {/* Next button */}
      <div className="px-6 pb-12">
        <button
          onClick={handleNext}
          className="bg-white text-primary-700 font-black py-4 rounded-2xl w-full
                     shadow-[0_4px_0_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-1
                     transition-all text-lg"
        >
          {isLast ? 'Luo profiili →' : 'Seuraava →'}
        </button>
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            className="w-full text-center text-white/60 text-sm mt-3"
          >
            ← Takaisin
          </button>
        )}
      </div>
    </div>
  );
}
