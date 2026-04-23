import { NavLink } from 'react-router-dom';
import { Home, BookOpen, RotateCcw, User, Sparkles, Library } from 'lucide-react';

const LINKS = [
  { to: '/',         label: 'Koti',      Icon: Home },
  { to: '/learn',    label: 'Oppi',      Icon: BookOpen },
  { to: '/changes',  label: 'Muutokset', Icon: Sparkles },
  { to: '/rulebook', label: 'Kirja',     Icon: Library },
  { to: '/review',   label: 'Kertaus',   Icon: RotateCcw },
  { to: '/profile',  label: 'Profiili',  Icon: User },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30
                    bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800
                    pb-safe">
      <ul className="max-w-lg mx-auto flex">
        {LINKS.map(({ to, label, Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2 transition-colors
                 ${isActive
                   ? 'text-primary-600 dark:text-primary-400'
                   : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                 }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                  <span className="text-[10px] font-semibold">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
