import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  Lightbulb,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import {
  DAILY_DISCOVERIES,
  ESCAPE_ROOM_STAGES,
  EXPERIMENT_MASTER_CHALLENGES,
  PREDICT_CHALLENGES,
  QUIZ_QUESTIONS,
} from '../data/quizzesAndChallenges';
import { useProgress } from '../context/ProgressContext';
import { ExperimentId } from '../types/science';
import { soundEngine } from '../utils/sound';

interface ChallengesViewProps {
  onOpenExperiment: (id: ExperimentId) => void;
}

type ChallengeTab = 'quick-fire' | 'predict' | 'master' | 'escape' | 'daily';

export const ChallengesView: React.FC<ChallengesViewProps> = ({ onOpenExperiment }) => {
  const {
    state,
    recordChallengeCompletion,
    recordEscapeStage,
    recordDailyDiscovery,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<ChallengeTab>('quick-fire');

  // Quick Fire State
  const [qfActive, setQfActive] = useState(false);
  const [qfTimeLeft, setQfTimeLeft] = useState(60);
  const [qfIndex, setQfIndex] = useState(0);
  const [qfScore, setQfScore] = useState(0);
  const [qfFinished, setQfFinished] = useState(false);

  // Predict State
  const [predIndex, setPredIndex] = useState(0);
  const [predChoice, setPredChoice] = useState<number | null>(null);
  const [predRevealed, setPredRevealed] = useState(false);

  // Escape Room State
  const [escapeStageIdx, setEscapeStageIdx] = useState(0);
  const [escapeInput, setEscapeInput] = useState('');
  const [escapeFeedback, setEscapeFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Daily Discovery State
  const dayIndex = new Date().getDate() % DAILY_DISCOVERIES.length;
  const daily = DAILY_DISCOVERIES[dayIndex];
  const [dailyChoice, setDailyChoice] = useState<number | null>(null);
  const [dailyDoneLocal, setDailyDoneLocal] = useState(false);

  useEffect(() => {
    if (!qfActive || qfFinished) return;
    const timer = window.setInterval(() => {
      setQfTimeLeft((t) => {
        if (t <= 1) {
          setQfActive(false);
          setQfFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [qfActive, qfFinished]);

  const handleQuickFireAnswer = (optIdx: number) => {
    const q = QUIZ_QUESTIONS[qfIndex % QUIZ_QUESTIONS.length];
    const correct = optIdx === q.correctIndex;
    if (correct) {
      soundEngine.playSuccess();
      const bonus = qfTimeLeft > 30 ? 15 : 10;
      setQfScore((s) => s + bonus);
    } else {
      soundEngine.playError();
    }
    if (qfIndex + 1 >= 6) {
      setQfActive(false);
      setQfFinished(true);
      recordChallengeCompletion('quick-fire-sprint', 50, 'Completed Quick Fire Science sprint!');
    } else {
      setQfIndex((i) => i + 1);
    }
  };

  const currentPredict = PREDICT_CHALLENGES[predIndex];
  const handleRevealPredict = () => {
    if (predChoice === null) return;
    setPredRevealed(true);
    if (predChoice === currentPredict.correctIndex) {
      recordChallengeCompletion(
        currentPredict.id,
        50,
        `Predicted "${currentPredict.title}" accurately!`
      );
    } else {
      soundEngine.playError();
    }
  };

  const currentEscape = ESCAPE_ROOM_STAGES[escapeStageIdx];
  const handleEscapeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let solved = false;
    if (currentEscape.inputType === 'number') {
      const val = Number(escapeInput);
      const target = Number(currentEscape.correctAnswer);
      const tol = currentEscape.tolerance ?? 0.5;
      solved = !Number.isNaN(val) && Math.abs(val - target) <= tol;
    } else {
      solved = escapeInput === String(currentEscape.correctAnswer);
    }

    if (solved) {
      recordEscapeStage(currentEscape.id, 30);
      setEscapeFeedback({ ok: true, msg: `Unlocked! ${currentEscape.explanation}` });
    } else {
      soundEngine.playError();
      setEscapeFeedback({ ok: false, msg: 'Incorrect reading — check the scientific clue and try again.' });
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider mb-1">
            Interactive Science Games & Missions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A56]">
            Science Challenges
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">
            Test your scientific instincts under time pressure, solve escape room locks, and hit experimental targets.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-slate-200 rounded-xl">
          {(
            [
              { id: 'quick-fire', label: 'Quick Fire' },
              { id: 'predict', label: 'Predict Outcome' },
              { id: 'master', label: 'Experiment Master' },
              { id: 'escape', label: 'Escape Room' },
              { id: 'daily', label: 'Daily Discovery' },
            ] as { id: ChallengeTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(t.id);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                activeTab === t.id
                  ? 'bg-[#1677E8] text-white'
                  : 'text-slate-600 hover:text-[#102A56]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. QUICK FIRE SCIENCE */}
      {activeTab === 'quick-fire' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h2 className="font-display text-xl font-bold text-[#102A56] inline-flex items-center gap-2">
                <Timer className="w-5 h-5 text-[#1677E8]" /> Quick Fire Science Sprint
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Answer 6 rapid questions before the 60-second timer runs out (+50 XP on finish).
              </p>
            </div>
            <div className="flex items-center gap-4 font-mono text-sm font-bold tabular-nums">
              <span className="text-[#1677E8]">Score: {qfScore}</span>
              <span className={qfTimeLeft <= 10 ? 'text-rose-600' : 'text-[#102A56]'}>
                {qfTimeLeft}s
              </span>
            </div>
          </div>

          {!qfActive && !qfFinished && (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-5">
                Fast, accurate answers earn speed bonus points. Ready to test your recall across physics, chemistry, and biology?
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setQfIndex(0);
                  setQfScore(0);
                  setQfTimeLeft(60);
                  setQfFinished(false);
                  setQfActive(true);
                }}
                className="px-6 py-3 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-sm font-bold cursor-pointer"
              >
                Start 60-Second Sprint
              </button>
            </div>
          )}

          {qfActive && !qfFinished && (
            <div>
              <p className="text-xs font-mono text-slate-500 mb-2">
                Question {qfIndex + 1} of 6 · {QUIZ_QUESTIONS[qfIndex % QUIZ_QUESTIONS.length].discipline}
              </p>
              <h3 className="font-display text-lg font-bold text-[#102A56] mb-4">
                {QUIZ_QUESTIONS[qfIndex % QUIZ_QUESTIONS.length].prompt}
              </h3>
              <div className="space-y-2.5">
                {QUIZ_QUESTIONS[qfIndex % QUIZ_QUESTIONS.length].options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleQuickFireAnswer(idx)}
                    className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#1677E8] hover:bg-[#EAF4FF] text-sm font-medium text-[#102A56] cursor-pointer transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {qfFinished && (
            <div className="py-6 text-center space-y-4">
              <p className="font-display text-2xl font-extrabold text-[#102A56]">
                Sprint Complete — {qfScore} Points
              </p>
              <p className="text-sm text-slate-600">
                Time remaining: {qfTimeLeft}s. Challenge progress saved!
              </p>
              <button
                type="button"
                onClick={() => {
                  setQfIndex(0);
                  setQfScore(0);
                  setQfTimeLeft(60);
                  setQfFinished(false);
                  setQfActive(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#1677E8] text-white text-xs font-bold cursor-pointer"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. PREDICT THE OUTCOME */}
      {activeTab === 'predict' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2.5">
            {PREDICT_CHALLENGES.map((item, idx) => {
              const cleared = state.completedChallenges.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPredIndex(idx);
                    setPredChoice(null);
                    setPredRevealed(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer bg-white ${
                    predIndex === idx
                      ? 'border-[#1677E8] ring-2 ring-[#1677E8]/15'
                      : 'border-slate-200 hover:border-[#1677E8]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>{item.discipline}</span>
                    {cleared && (
                      <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Cleared
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold text-[#102A56]">{item.title}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider mb-1">
              Predict Before Simulating · +50 XP
            </p>
            <h2 className="font-display text-2xl font-bold text-[#102A56] mb-3">
              {currentPredict.title}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              {currentPredict.scenario}
            </p>
            <div className="p-3.5 rounded-xl bg-[#EAF4FF] border border-[#36B8FF]/40 text-xs font-semibold text-[#102A56] mb-5">
              Variable Change: {currentPredict.variableChange}
            </div>

            <div className="space-y-2.5 mb-5">
              {currentPredict.options.map((opt, idx) => {
                const isSelected = predChoice === idx;
                const isRight = idx === currentPredict.correctIndex;
                let cls = 'border-slate-200 hover:border-[#1677E8]';
                if (predRevealed) {
                  if (isRight) cls = 'border-emerald-500 bg-emerald-50';
                  else if (isSelected) cls = 'border-rose-400 bg-rose-50';
                } else if (isSelected) {
                  cls = 'border-[#1677E8] bg-[#EAF4FF]';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={predRevealed}
                    onClick={() => setPredChoice(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium text-[#102A56] cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!predRevealed ? (
              <button
                type="button"
                disabled={predChoice === null}
                onClick={handleRevealPredict}
                className="px-5 py-2.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Lock In Prediction & Reveal Result
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white border border-slate-200">
                    <p className="text-[11px] text-slate-500">{currentPredict.metricBefore.label}</p>
                    <p className="font-mono text-sm font-bold text-[#102A56] mt-0.5">
                      {currentPredict.metricBefore.value}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#1677E8]">
                    <p className="text-[11px] text-[#1677E8]">{currentPredict.metricAfter.label}</p>
                    <p className="font-mono text-sm font-bold text-[#1677E8] mt-0.5">
                      {currentPredict.metricAfter.value}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Outcome: </strong>
                  {currentPredict.outcomeSummary}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. EXPERIMENT MASTER */}
      {activeTab === 'master' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIMENT_MASTER_CHALLENGES.map((ch) => {
            const cleared = state.completedChallenges.includes(ch.id);
            return (
              <div
                key={ch.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>
                      {ch.discipline} · +{ch.xpReward} XP
                    </span>
                    {cleared && (
                      <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102A56] mb-2">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {ch.targetDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenExperiment(ch.experimentId)}
                  className="px-4 py-2.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Open Lab to Attempt</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. SCIENCE ESCAPE ROOM */}
      {activeTab === 'escape' && (
        <div className="bg-[#102A56] text-white rounded-2xl p-6 sm:p-8 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
            <div>
              <p className="text-xs font-mono text-[#36B8FF] inline-flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" /> SCIENCE ESCAPE ROOM
              </p>
              <h2 className="font-display text-2xl font-bold mt-1">
                Observatory Lockdown Protocol
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              {ESCAPE_ROOM_STAGES.map((st, idx) => {
                const done = state.completedEscapeStages.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setEscapeStageIdx(idx);
                      setEscapeInput('');
                      setEscapeFeedback(null);
                    }}
                    className={`w-9 h-9 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                      escapeStageIdx === idx
                        ? 'bg-[#36B8FF] text-[#102A56]'
                        : done
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {st.stageNumber}
                  </button>
                );
              })}
            </div>
          </div>

          <h3 className="font-display text-lg font-bold text-[#36B8FF] mb-2">
            {currentEscape.title}
          </h3>
          <p className="text-sm text-slate-200 leading-relaxed mb-4">{currentEscape.story}</p>

          <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-xs text-sky-200 mb-5 inline-flex items-start gap-2 w-full">
            <Lightbulb className="w-4 h-4 text-[#36B8FF] shrink-0 mt-0.5" />
            <span>
              <strong>Clue:</strong> {currentEscape.clue}
            </span>
          </div>

          <form onSubmit={handleEscapeSubmit} className="space-y-4">
            <label className="block text-sm font-semibold">{currentEscape.question}</label>

            {currentEscape.inputType === 'number' ? (
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  step="any"
                  value={escapeInput}
                  onChange={(e) => setEscapeInput(e.target.value)}
                  placeholder="Enter numerical answer"
                  className="px-4 py-2.5 rounded-xl bg-white text-[#102A56] font-mono text-sm font-bold w-48"
                />
                <span className="font-mono text-sm text-[#36B8FF]">{currentEscape.unit}</span>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {currentEscape.choices?.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setEscapeInput(choice)}
                    className={`p-3 rounded-xl border font-mono text-xs font-bold cursor-pointer ${
                      escapeInput === choice
                        ? 'bg-[#1677E8] border-[#36B8FF] text-white'
                        : 'bg-white/10 border-white/15 text-slate-200'
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#36B8FF] hover:bg-white text-[#102A56] text-xs font-bold cursor-pointer"
              >
                Verify Security Lock
              </button>

              {escapeFeedback?.ok && escapeStageIdx < ESCAPE_ROOM_STAGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setEscapeStageIdx((i) => i + 1);
                    setEscapeInput('');
                    setEscapeFeedback(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer"
                >
                  Advance to Stage {escapeStageIdx + 2} →
                </button>
              )}
            </div>
          </form>

          {escapeFeedback && (
            <div
              className={`mt-4 p-3.5 rounded-xl text-xs ${
                escapeFeedback.ok
                  ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-100'
                  : 'bg-rose-500/20 border border-rose-400 text-rose-100'
              }`}
            >
              {escapeFeedback.msg}
            </div>
          )}
        </div>
      )}

      {/* 5. DAILY DISCOVERY */}
      {activeTab === 'daily' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-2xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Today’s Science Discovery
            </span>
            <span className="font-mono text-xs font-bold text-[#8067E8]">+25 XP</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#102A56] mb-3">{daily.title}</h2>
          <p className="text-sm text-slate-700 leading-relaxed mb-5">{daily.question}</p>

          <div className="space-y-2.5 mb-5">
            {daily.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                disabled={dailyDoneLocal}
                onClick={() => setDailyChoice(idx)}
                className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium cursor-pointer ${
                  dailyDoneLocal
                    ? idx === daily.correctIndex
                      ? 'border-emerald-500 bg-emerald-50 text-[#102A56]'
                      : idx === dailyChoice
                      ? 'border-rose-400 bg-rose-50 text-[#102A56]'
                      : 'border-slate-200 text-slate-500'
                    : dailyChoice === idx
                    ? 'border-[#1677E8] bg-[#EAF4FF] text-[#102A56]'
                    : 'border-slate-200 hover:border-[#1677E8] text-[#102A56]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {!dailyDoneLocal ? (
            <button
              type="button"
              disabled={dailyChoice === null}
              onClick={() => {
                setDailyDoneLocal(true);
                if (dailyChoice === daily.correctIndex) {
                  recordDailyDiscovery(25);
                } else {
                  soundEngine.playError();
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1677E8] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              Submit Answer
            </button>
          ) : (
            <div className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#102A56]">Explanation: </strong>
              {daily.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
