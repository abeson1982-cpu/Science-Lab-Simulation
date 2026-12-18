import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FlaskConical,
  Sparkles,
  Zap,
} from 'lucide-react';
import { EXPERIMENTS, HERO_IMAGE, LAB_FACILITIES } from '../data/experiments';
import { DAILY_DISCOVERIES } from '../data/quizzesAndChallenges';
import { useProgress } from '../context/ProgressContext';
import { AppView, ExperimentId, LabDiscipline } from '../types/science';
import { soundEngine } from '../utils/sound';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  onOpenExperiment: (id: ExperimentId) => void;
  onOpenLabDiscipline: (discipline: LabDiscipline) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenExperiment,
  onOpenLabDiscipline,
}) => {
  const { state, levelInfo, nextLevelProgressPct, recordDailyDiscovery } = useProgress();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Pick daily discovery deterministically by calendar date
  const dayIndex = new Date().getDate() % DAILY_DISCOVERIES.length;
  const dailyQuestion = DAILY_DISCOVERIES[dayIndex];
  const todayKey = new Date().toISOString().slice(0, 10);
  const dailyDone = state.dailyChallengeDates.includes(todayKey);

  const [selectedDailyOption, setSelectedDailyOption] = useState<number | null>(null);
  const [dailySubmitted, setDailySubmitted] = useState(false);

  const featuredExperiments = EXPERIMENTS.slice(0, 4);
  const recentExperiment =
    EXPERIMENTS.find((e) => e.id === state.recentExperimentId) ?? EXPERIMENTS[0];

  const handleDailySubmit = () => {
    if (selectedDailyOption === null) return;
    setDailySubmitted(true);
    if (selectedDailyOption === dailyQuestion.correctIndex) {
      recordDailyDiscovery(25);
    } else {
      soundEngine.playError();
    }
  };

  return (
    <div className="pb-20">
      {/* HERO SECTION */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 18%, #EAF4FF 0%, transparent 45%), radial-gradient(circle at 88% 82%, #E2F2FF 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#1677E8] uppercase mb-4">
                Discover it · Experiment with it · Understand it
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-tight text-[#102A56] leading-[1.08] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Stop reading about science. Start experimenting.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Enter the virtual laboratory. Explore the impossible. Manipulate real scientific
                variables, observe 3D and live physics simulations, and discover how the universe works.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenExperiment(recentExperiment.id);
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>Enter the Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('labs');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EAF4FF] hover:bg-[#DCEBFF] text-[#102A56] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4 text-[#1677E8]" />
                  <span>Explore Experiments</span>
                </button>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-6 flex">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#102A56] min-h-[300px] lg:h-full"
              >
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Virtual Science interactive research laboratory with glassware, holographic molecules, and planetary models"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover min-h-[300px]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-[#102A56] via-[#1677E8] to-[#36B8FF] flex items-center justify-center p-8 text-white">
                    <div className="text-center">
                      <FlaskConical className="w-12 h-12 mx-auto mb-3 text-[#36B8FF]" />
                      <p className="font-display font-bold text-xl">Interactive Research Facility</p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/85 via-[#102A56]/15 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-mono text-[#36B8FF] mb-1">
                      ACTIVE SIMULATION BAY
                    </p>
                    <p className="font-display text-lg font-bold">
                      8 Interactive Laboratories Ready
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenExperiment('volcano')}
                    className="px-4 py-2 rounded-lg bg-white text-[#102A56] hover:bg-[#EAF4FF] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Launch 3D Volcano Lab
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Full-width 4-Column Telemetry / Capability Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
            <div className="bg-[#F4F7FB] rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs font-medium text-slate-500">Interactive Simulations</p>
              <p className="font-mono text-2xl font-bold text-[#102A56] mt-1 tabular-nums">8 Core Labs</p>
              <p className="text-xs text-slate-500 mt-1">3D WebGL & live physics models</p>
            </div>
            <div className="bg-[#F4F7FB] rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs font-medium text-slate-500">Experiments Completed</p>
              <p className="font-mono text-2xl font-bold text-[#1677E8] mt-1 tabular-nums">
                {state.completedExperiments.length} / {EXPERIMENTS.length}
              </p>
              <p className="text-xs text-slate-500 mt-1">Earn 100 XP per lab + 50 bonus</p>
            </div>
            <div className="bg-[#F4F7FB] rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs font-medium text-slate-500">Researcher Rank</p>
              <p className="font-display text-xl font-bold text-[#102A56] mt-1 truncate">
                {levelInfo.title}
              </p>
              <p className="text-xs font-mono text-[#8067E8] mt-1 tabular-nums">
                Level {levelInfo.level} · {state.xp} XP
              </p>
            </div>
            <div className="bg-[#F4F7FB] rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs font-medium text-slate-500">Lab Notebook & Badges</p>
              <p className="font-mono text-2xl font-bold text-[#102A56] mt-1 tabular-nums">
                {state.unlockedAchievements.length} / 8
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {state.notebookEntries.length} saved research logs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LABORATORIES */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A56]">
              Featured Laboratories
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Choose a specialized scientific facility and test real-time phenomena.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className="text-sm font-semibold text-[#1677E8] hover:text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>View all 8 experiments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LAB_FACILITIES.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenLabDiscipline(lab.id);
              }}
              className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#1677E8] transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAF4FF] relative">
                <img
                  src={lab.image}
                  alt={lab.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-medium text-[#1677E8] mb-1">
                  {lab.subtitle} · {lab.experimentIds.length} labs
                </p>
                <h3 className="font-display text-lg font-bold text-[#102A56] mb-2">
                  {lab.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {lab.description}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1677E8]">
                  <span>Enter {lab.id} Wing</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED EXPERIMENTS */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A56]">
              Featured Experiments
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Hands-on simulations with live variable controls, equations, and graphs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] cursor-pointer whitespace-nowrap shrink-0"
          >
            Browse All 8 Labs
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredExperiments.map((exp) => {
            const isDone = state.completedExperiments.includes(exp.id);
            return (
              <div
                key={exp.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#1677E8] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span>
                      {exp.category} · {exp.difficulty}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#102A56] mb-2">
                    {exp.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {exp.summary}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-mono text-slate-500 pb-3 mb-3 border-b border-slate-100 flex items-center justify-between tabular-nums">
                    <span>{exp.durationMinutes} min · {exp.is3D ? '3D WebGL' : 'Interactive 2D'}</span>
                    <span className="text-[#8067E8] font-semibold">+{exp.xpReward} XP</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenExperiment(exp.id);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Start Experiment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTINUE YOUR DISCOVERY + DAILY SCIENCE CHALLENGE */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Continue Your Discovery */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider">
                  Continue Your Discovery
                </p>
                <h2 className="font-display text-2xl font-bold text-[#102A56] mt-1">
                  Level {levelInfo.level} — {levelInfo.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="text-xs font-semibold text-[#1677E8] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Full Profile
              </button>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-mono text-slate-600 mb-2 tabular-nums">
                <span>Current XP: {state.xp} XP</span>
                <span>Next Rank: {levelInfo.nextXp} XP</span>
              </div>
              <div className="h-3 w-full rounded-full bg-[#EAF4FF] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1677E8] to-[#36B8FF] transition-all duration-500"
                  style={{ width: `${nextLevelProgressPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-[#F4F7FB] border border-slate-200/70">
                <p className="text-xs text-slate-500">Streak</p>
                <p className="font-mono text-lg font-bold text-[#102A56] tabular-nums mt-0.5">
                  {state.streakDays} {state.streakDays === 1 ? 'Day' : 'Days'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7FB] border border-slate-200/70">
                <p className="text-xs text-slate-500">Challenges</p>
                <p className="font-mono text-lg font-bold text-[#102A56] tabular-nums mt-0.5">
                  {state.completedChallenges.length} Cleared
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7FB] border border-slate-200/70">
                <p className="text-xs text-slate-500">Badges</p>
                <p className="font-mono text-lg font-bold text-[#8067E8] tabular-nums mt-0.5">
                  {state.unlockedAchievements.length} / 8
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">Recommended Next Lab</p>
              <p className="font-display font-bold text-[#102A56]">{recentExperiment.title}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenExperiment(recentExperiment.id)}
              className="px-4 py-2.5 rounded-xl bg-[#102A56] hover:bg-[#1677E8] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Resume Experiment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Daily Science Challenge */}
        <div className="lg:col-span-6 bg-[#102A56] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#36B8FF] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Daily Science Challenge
              </span>
              <span className="text-xs font-mono text-[#EAF4FF]/80 tabular-nums">
                +25 XP Reward
              </span>
            </div>

            <h3 className="font-display text-xl font-bold mb-2">
              {dailyQuestion.title}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              {dailyQuestion.question}
            </p>

            <div className="space-y-2 mb-4">
              {dailyQuestion.options.map((opt, idx) => {
                const isSelected = selectedDailyOption === idx;
                const isCorrect = idx === dailyQuestion.correctIndex;
                let styleClass =
                  'bg-white/10 hover:bg-white/15 border-white/15 text-white';

                if (dailySubmitted) {
                  if (isCorrect) {
                    styleClass = 'bg-emerald-500/25 border-emerald-400 text-white';
                  } else if (isSelected) {
                    styleClass = 'bg-rose-500/25 border-rose-400 text-white';
                  }
                } else if (isSelected) {
                  styleClass = 'bg-[#1677E8] border-[#36B8FF] text-white';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={dailySubmitted}
                    onClick={() => setSelectedDailyOption(idx)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${styleClass}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {dailySubmitted && (
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-xs text-slate-100 leading-relaxed mb-4">
                <strong className="text-[#36B8FF]">Scientific Explanation: </strong>
                {dailyQuestion.explanation}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="text-xs font-semibold text-[#36B8FF] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>More Science Challenges</span>
            </button>

            {!dailySubmitted ? (
              <button
                type="button"
                disabled={selectedDailyOption === null}
                onClick={handleDailySubmit}
                className="px-4 py-2 rounded-lg bg-[#36B8FF] hover:bg-white text-[#102A56] text-xs font-bold disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {dailyDone ? 'Check Answer' : 'Submit Daily Answer'}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <Award className="w-4 h-4" />
                {selectedDailyOption === dailyQuestion.correctIndex ? 'Verified!' : 'Try Challenges for more XP'}
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
