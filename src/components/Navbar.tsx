import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../types/science';
import { useProgress } from '../context/ProgressContext';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { state, levelInfo } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Dashboard' },
    { id: 'labs', label: 'Laboratories' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'quizzes', label: 'Quizzes' },
    { id: 'notebook', label: 'Notebook' },
  ];

  const handleSelect = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200 no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-lg font-extrabold tracking-tight text-[#102A56] whitespace-nowrap shrink-0 flex items-center gap-2.5 cursor-pointer"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="9.5" stroke="#1677E8" strokeWidth="1.75" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(35 12 12)" stroke="#36B8FF" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="2.5" fill="#102A56" />
          </svg>
          <span>Virtual Science</span>
        </button>

        {/* Zone 2: Clean Single-Line Typography Nav Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active =
              currentView === item.id ||
              (item.id === 'labs' && currentView === 'experiment');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#1677E8] font-semibold'
                    : 'text-slate-600 hover:text-[#102A56]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1677E8] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Progress Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('progress')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              currentView === 'progress'
                ? 'bg-[#102A56] text-white'
                : 'bg-[#1677E8] text-white hover:bg-[#102A56]'
            }`}
          >
            Lvl {levelInfo.level} · {state.xp} XP
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-[#102A56] hover:bg-[#EAF4FF] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-[#EAF4FF] text-[#1677E8] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
