// ── Web Audio API sound effects ────────────────────────────────
// No external audio files needed – synthesised tones

let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainValue = 0.3
) {
  try {
    const audioCtx = getCtx();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(gainValue, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + duration);
  } catch {
    // Audio not available – silently ignore
  }
}

/** Happy "correct" chime */
export function playCorrect(enabled: boolean) {
  if (!enabled) return;
  playTone(523, 0.1);  // C5
  setTimeout(() => playTone(659, 0.1), 100); // E5
  setTimeout(() => playTone(784, 0.2), 200); // G5
}

/** Sad "wrong" buzz */
export function playWrong(enabled: boolean) {
  if (!enabled) return;
  playTone(200, 0.3, 'sawtooth', 0.15);
}

/** Lesson complete fanfare */
export function playComplete(enabled: boolean) {
  if (!enabled) return;
  const notes = [523, 659, 784, 1047];
  notes.forEach((f, i) => setTimeout(() => playTone(f, 0.15), i * 120));
}

/** Button click tick */
export function playClick(enabled: boolean) {
  if (!enabled) return;
  playTone(800, 0.05, 'square', 0.1);
}

/** Streak achievement */
export function playStreak(enabled: boolean) {
  if (!enabled) return;
  [392, 523, 659, 880].forEach((f, i) =>
    setTimeout(() => playTone(f, 0.12), i * 80)
  );
}
