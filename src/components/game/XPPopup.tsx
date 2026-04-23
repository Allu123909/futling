import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  xp: number;
  show: boolean;
}

/** Floating "+XP" animation that floats up and fades */
export default function XPPopup({ xp, show }: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={xp + Date.now()}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="fixed top-1/3 left-1/2 -translate-x-1/2 z-[100]
                     pointer-events-none text-2xl font-black text-gold-500
                     drop-shadow-lg"
        >
          +{xp} XP ⭐
        </motion.div>
      )}
    </AnimatePresence>
  );
}
