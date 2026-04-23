import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useStore } from './store/useStore';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import HomePage from './pages/Home';
import LearnPage from './pages/Learn';
import LessonPage from './pages/Lesson';
import ReviewPage from './pages/Review';
import ProfilePage from './pages/Profile';
import AdminPage from './pages/Admin';
import ChangesPage from './pages/Changes';
import RulebookPage from './pages/Rulebook';
import OnboardingPage from './pages/Onboarding';

// These routes hide the standard chrome (header + bottom nav)
const FULL_SCREEN_PREFIXES = ['/lesson/', '/onboarding'];

export default function App() {
  const { userProgress, recoverEnergy } = useStore();
  const { profile } = userProgress;
  const location = useLocation();

  // Apply dark mode on first render + whenever it changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', profile.darkMode);
  }, [profile.darkMode]);

  // Periodically recover energy (every 60 s)
  useEffect(() => {
    recoverEnergy();
    const interval = setInterval(recoverEnergy, 60_000);
    return () => clearInterval(interval);
  }, [recoverEnergy]);

  const hideShell = FULL_SCREEN_PREFIXES.some(p => location.pathname.startsWith(p));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      {!hideShell && <Header />}

      <main>
        <Routes>
          <Route
            path="/"
            element={profile.onboarded ? <HomePage /> : <Navigate to="/onboarding" replace />}
          />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/changes" element={<ChangesPage />} />
          <Route path="/rulebook" element={<RulebookPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!hideShell && <BottomNav />}
    </div>
  );
}
