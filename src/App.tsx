import React, { useState } from 'react';
import { Award, CheckCircle2, X } from 'lucide-react';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { AppView, ExperimentId, LabDiscipline } from './types/science';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { LabsExplorer } from './components/LabsExplorer';
import { LabWorkspace } from './components/LabWorkspace';
import { ChallengesView } from './components/ChallengesView';
import { QuizzesView } from './components/QuizzesView';
import { NotebookView } from './components/NotebookView';
import { ProfileView } from './components/ProfileView';

const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useProgress();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0 no-print">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto rounded-2xl border p-4 shadow-lg flex items-start gap-3 ${
            toast.kind === 'achievement'
              ? 'bg-[#102A56] text-white border-[#8067E8]'
              : 'bg-white text-[#102A56] border-[#1677E8]'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              toast.kind === 'achievement'
                ? 'bg-[#8067E8] text-white'
                : 'bg-[#EAF4FF] text-[#1677E8]'
            }`}
          >
            {toast.kind === 'achievement' ? (
              <Award className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-xs font-bold truncate">{toast.title}</p>
              {toast.xp && (
                <span className="font-mono text-xs font-bold text-[#36B8FF] shrink-0">
                  +{toast.xp} XP
                </span>
              )}
            </div>
            <p
              className={`text-xs mt-0.5 leading-snug ${
                toast.kind === 'achievement' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {toast.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-current cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

const VirtualScienceShell: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeExperiment, setActiveExperiment] = useState<ExperimentId>('volcano');
  const [labFilter, setLabFilter] = useState<LabDiscipline | 'All'>('All');

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    if (view === 'labs') {
      setLabFilter('All');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExperiment = (id: ExperimentId) => {
    setActiveExperiment(id);
    setCurrentView('experiment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLabDiscipline = (discipline: LabDiscipline) => {
    setLabFilter(discipline);
    setCurrentView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#102A56]">
      <Navbar currentView={currentView} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenExperiment={openExperiment}
            onOpenLabDiscipline={openLabDiscipline}
          />
        )}

        {currentView === 'labs' && (
          <LabsExplorer
            initialDiscipline={labFilter}
            onOpenExperiment={openExperiment}
          />
        )}

        {currentView === 'experiment' && (
          <LabWorkspace
            experimentId={activeExperiment}
            onSelectExperiment={openExperiment}
            onBackToLabs={() => navigateTo('labs')}
          />
        )}

        {currentView === 'challenges' && (
          <ChallengesView onOpenExperiment={openExperiment} />
        )}

        {currentView === 'quizzes' && <QuizzesView />}

        {currentView === 'notebook' && <NotebookView />}

        {currentView === 'progress' && (
          <ProfileView onOpenExperiment={openExperiment} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 no-print">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-sm text-[#102A56]">
              Virtual Science
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Discover it · Experiment with it · Understand it
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <button type="button" onClick={() => navigateTo('labs')} className="hover:text-[#1677E8] cursor-pointer">
              Laboratories
            </button>
            <button type="button" onClick={() => navigateTo('challenges')} className="hover:text-[#1677E8] cursor-pointer">
              Challenges
            </button>
            <button type="button" onClick={() => navigateTo('quizzes')} className="hover:text-[#1677E8] cursor-pointer">
              Quizzes
            </button>
            <button type="button" onClick={() => navigateTo('notebook')} className="hover:text-[#1677E8] cursor-pointer">
              Notebook
            </button>
            <button type="button" onClick={() => navigateTo('progress')} className="hover:text-[#1677E8] cursor-pointer">
              My Progress
            </button>
          </div>
        </div>
      </footer>

      <ToastStack />
    </div>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <VirtualScienceShell />
    </ProgressProvider>
  );
}
