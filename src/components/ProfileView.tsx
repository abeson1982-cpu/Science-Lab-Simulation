import React from 'react';
import {
  Atom,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  FlaskConical,
  Globe,
  Lock,
  Rocket,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { EXPERIMENTS } from '../data/experiments';
import { ACHIEVEMENTS, LEVELS } from '../data/quizzesAndChallenges';
import { useProgress } from '../context/ProgressContext';
import { ExperimentId } from '../types/science';

interface ProfileViewProps {
  onOpenExperiment: (id: ExperimentId) => void;
}

const BADGE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  FlaskConical,
  Atom,
  Zap,
  Rocket,
  Award,
  Globe,
  BookOpen,
  Flame,
};

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenExperiment }) => {
  const {
    state,
    levelInfo,
    nextLevelProgressPct,
    toggleSound,
    resetAllProgress,
  } = useProgress();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-10">
      {/* Header & Rank Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider">
            Researcher Progress & Achievements
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#102A56]">
            Level {levelInfo.level} — {levelInfo.title}
          </h1>
          <div className="max-w-md">
            <div className="flex justify-between text-xs font-mono text-slate-600 mb-1.5 tabular-nums">
              <span>{state.xp} Total XP</span>
              <span>Next Rank: {levelInfo.nextXp} XP</span>
            </div>
            <div className="h-3 rounded-full bg-[#EAF4FF] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1677E8] to-[#8067E8] transition-all duration-500"
                style={{ width: `${nextLevelProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] inline-flex items-center gap-2 cursor-pointer"
          >
            {state.soundMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#1677E8]" />
            )}
            <span>{state.soundMuted ? 'Sound Effects: Muted' : 'Sound Effects: Active'}</span>
          </button>

          <button
            type="button"
            onClick={resetAllProgress}
            className="px-4 py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-semibold text-rose-700 inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Progress</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Experiments Completed</p>
          <p className="font-mono text-2xl font-bold text-[#1677E8] mt-1 tabular-nums">
            {state.completedExperiments.length} / {EXPERIMENTS.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Perfect Experiments</p>
          <p className="font-mono text-2xl font-bold text-[#8067E8] mt-1 tabular-nums">
            {state.perfectExperiments.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Challenges Cleared</p>
          <p className="font-mono text-2xl font-bold text-[#102A56] mt-1 tabular-nums">
            {state.completedChallenges.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Active Streak</p>
          <p className="font-mono text-2xl font-bold text-[#102A56] mt-1 tabular-nums">
            {state.streakDays} {state.streakDays === 1 ? 'Day' : 'Days'}
          </p>
        </div>
      </div>

      {/* Achievements Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold text-[#102A56]">
            Achievements ({state.unlockedAchievements.length} / {ACHIEVEMENTS.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = state.unlockedAchievements.includes(ach.id);
            const IconComp = BADGE_ICONS[ach.iconName] ?? Award;
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition-all ${
                  unlocked
                    ? 'bg-white border-[#8067E8]'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      unlocked
                        ? 'bg-[#8067E8] text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {unlocked ? <IconComp className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <span className="font-mono text-xs font-bold text-[#8067E8] tabular-nums">
                    +{ach.xpBonus} XP
                  </span>
                </div>
                <h3 className="font-display font-bold text-[#102A56] text-base">
                  {ach.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Level Ladder & Experiment Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-bold text-[#102A56] mb-4">
            Scientific Rank Ladder
          </h2>
          <div className="space-y-2.5">
            {LEVELS.map((lvl) => {
              const reached = state.xp >= lvl.minXp;
              const current = levelInfo.level === lvl.level;
              return (
                <div
                  key={lvl.level}
                  className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs ${
                    current
                      ? 'bg-[#EAF4FF] border-[#1677E8] font-bold text-[#102A56]'
                      : reached
                      ? 'bg-emerald-50/50 border-emerald-200 text-[#102A56]'
                      : 'bg-[#F4F7FB] border-slate-200 text-slate-500'
                  }`}
                >
                  <span>
                    Level {lvl.level} — {lvl.title}
                  </span>
                  <span className="font-mono tabular-nums">{lvl.minXp} XP</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-bold text-[#102A56] mb-4">
            Laboratory Completion Matrix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EXPERIMENTS.map((exp) => {
              const done = state.completedExperiments.includes(exp.id);
              const perfect = state.perfectExperiments.includes(exp.id);
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => onOpenExperiment(exp.id)}
                  className="text-left p-4 rounded-xl border border-slate-200 hover:border-[#1677E8] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <p className="text-[11px] text-slate-500">{exp.category}</p>
                    <p className="font-display font-bold text-sm text-[#102A56]">
                      {exp.shortTitle}
                    </p>
                  </div>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {perfect ? 'Perfect' : 'Done'}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#1677E8] shrink-0">
                      Open →
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
