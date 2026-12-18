import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  HelpCircle,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EXPERIMENT_MAP, EXPERIMENTS } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';
import { ExperimentId } from '../types/science';
import { soundEngine } from '../utils/sound';
import { VolcanoLab } from './labs/VolcanoLab';
import { GravityLab } from './labs/GravityLab';
import { ChemistryLab } from './labs/ChemistryLab';
import { CircuitLab } from './labs/CircuitLab';
import { HumanBodyLab } from './labs/HumanBodyLab';
import { RocketLab } from './labs/RocketLab';
import { ForcesMotionLab } from './labs/ForcesMotionLab';
import { DnaGeneticsLab } from './labs/DnaGeneticsLab';

interface LabWorkspaceProps {
  experimentId: ExperimentId;
  onSelectExperiment: (id: ExperimentId) => void;
  onBackToLabs: () => void;
}

export const LabWorkspace: React.FC<LabWorkspaceProps> = ({
  experimentId,
  onSelectExperiment,
  onBackToLabs,
}) => {
  const { state, toggleSound, completeExperiment, addNotebookEntry, setRecentExperiment } =
    useProgress();
  const meta = EXPERIMENT_MAP[experimentId];

  const [leftTab, setLeftTab] = useState<'procedure' | 'theory' | 'glossary'>('procedure');
  const [isRunning, setIsRunning] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [usedHint, setUsedHint] = useState(false);
  const [activeHintText, setActiveHintText] = useState<string | null>(null);
  const [latestSummary, setLatestSummary] = useState('');

  // Quick Notebook Modal State
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [predictionText, setPredictionText] = useState('');
  const [observationText, setObservationText] = useState('');
  const [conclusionText, setConclusionText] = useState('');

  useEffect(() => {
    setRecentExperiment(experimentId);
    setCompletedSteps([]);
    setUsedHint(false);
    setActiveHintText(null);
    setIsRunning(true);
    setLeftTab('procedure');
  }, [experimentId, setRecentExperiment]);

  const handleReportStepComplete = useCallback((stepIndex: number) => {
    setCompletedSteps((prev) => (prev.includes(stepIndex) ? prev : [...prev, stepIndex]));
  }, []);

  const handleUpdateLatestSummary = useCallback((summary: string) => {
    setLatestSummary(summary);
  }, []);

  const handleRevealHint = () => {
    soundEngine.playClick();
    setUsedHint(true);
    const nextIncomplete = meta.steps.findIndex((_, i) => !completedSteps.includes(i));
    const step = meta.steps[nextIncomplete >= 0 ? nextIncomplete : 0];
    setActiveHintText(`${step.title}: ${step.hint}`);
  };

  const handleComplete = () => {
    setCompletedSteps(meta.steps.map((_, i) => i));
    completeExperiment(experimentId, usedHint, latestSummary || meta.objective);
  };

  const handleSaveQuickNote = (e: React.FormEvent) => {
    e.preventDefault();
    addNotebookEntry({
      experimentId,
      experimentTitle: meta.title,
      objective: meta.objective,
      variablesChanged: meta.educational.variables,
      prediction: predictionText || 'Recorded during interactive laboratory session.',
      observations: observationText || latestSummary || 'Observed real-time simulation behavior.',
      results: latestSummary || 'Simulation verified.',
      conclusion: conclusionText || meta.educational.whyItHappens,
      autoCaptured: false,
    });
    setPredictionText('');
    setObservationText('');
    setConclusionText('');
    setNotebookOpen(false);
  };

  const stepPct = Math.round((completedSteps.length / meta.steps.length) * 100);
  const isAlreadyCompleted = state.completedExperiments.includes(experimentId);

  const renderSimulation = () => {
    const props = {
      isRunning,
      onSetRunning: setIsRunning,
      resetSignal,
      onReportStepComplete: handleReportStepComplete,
      onUpdateLatestSummary: handleUpdateLatestSummary,
    };

    switch (experimentId) {
      case 'volcano':
        return <VolcanoLab {...props} />;
      case 'gravity':
        return <GravityLab {...props} />;
      case 'chemistry':
        return <ChemistryLab {...props} />;
      case 'circuit':
        return <CircuitLab {...props} />;
      case 'human-body':
        return <HumanBodyLab {...props} />;
      case 'rocket':
        return <RocketLab {...props} />;
      case 'forces-motion':
        return <ForcesMotionLab {...props} />;
      case 'dna-genetics':
        return <DnaGeneticsLab {...props} />;
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 pb-16">
      {/* Top Laboratory Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToLabs}
            className="px-3 py-1.5 rounded-lg bg-[#F4F7FB] hover:bg-[#EAF4FF] text-[#102A56] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Labs</span>
          </button>
          <div>
            <p className="text-[11px] font-medium text-slate-500">
              Experiment 0{meta.number} · {meta.category} · {meta.difficulty}
            </p>
            <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#102A56]">
              {meta.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Switch active experiment"
            value={experimentId}
            onChange={(e) => onSelectExperiment(e.target.value as ExperimentId)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#102A56] bg-white"
          >
            {EXPERIMENTS.map((exp) => (
              <option key={exp.id} value={exp.id}>
                0{exp.number}. {exp.shortTitle}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setObservationText(latestSummary);
              setNotebookOpen(true);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#EAF4FF] hover:bg-[#DCEBFF] text-[#102A56] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <NotebookPen className="w-3.5 h-3.5 text-[#1677E8]" />
            <span>Lab Notebook</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={state.soundMuted ? 'Unmute lab audio' : 'Mute lab audio'}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-[#102A56] cursor-pointer"
          >
            {state.soundMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#1677E8]" />
            )}
          </button>
        </div>
      </div>

      {/* Main 3-Zone Workspace Grid: Left Brief + Centre/Right Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANEL */}
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-3 border-b border-slate-200 bg-[#F4F7FB] p-1 gap-1">
            {(
              [
                { id: 'procedure', label: 'Procedure' },
                { id: 'theory', label: 'Science' },
                { id: 'glossary', label: 'Glossary' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLeftTab(tab.id)}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  leftTab === tab.id
                    ? 'bg-white text-[#1677E8] shadow-xs'
                    : 'text-slate-600 hover:text-[#102A56]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 space-y-4 max-h-[620px] overflow-y-auto">
            {leftTab === 'procedure' && (
              <>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Objective
                  </p>
                  <p className="text-xs sm:text-sm text-[#102A56] leading-relaxed">
                    {meta.objective}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Step-by-Step Guide ({completedSteps.length}/{meta.steps.length})
                  </p>
                  <div className="space-y-2">
                    {meta.steps.map((step, idx) => {
                      const done = completedSteps.includes(idx);
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() =>
                            setCompletedSteps((prev) =>
                              prev.includes(idx)
                                ? prev.filter((x) => x !== idx)
                                : [...prev, idx]
                            )
                          }
                          className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                            done
                              ? 'bg-emerald-50/70 border-emerald-200'
                              : 'bg-[#F4F7FB] border-slate-200/80 hover:border-[#1677E8]'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <div>
                              <p className="text-xs font-bold text-[#102A56]">
                                {idx + 1}. {step.title}
                              </p>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                {step.instruction}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Equipment
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {meta.equipment.map((eq) => (
                      <li key={eq}>· {eq}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-xs font-bold text-amber-900 inline-flex items-center gap-1.5 mb-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Lab Safety & Notes
                  </p>
                  {meta.safetyNotes.map((note) => (
                    <p key={note} className="text-xs text-amber-800 leading-relaxed">
                      {note}
                    </p>
                  ))}
                </div>
              </>
            )}

            {leftTab === 'theory' && (
              <div className="space-y-4 text-xs leading-relaxed">
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">1. What are we investigating?</h3>
                  <p className="text-slate-600">{meta.educational.investigating}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">2. Scientific Principle</h3>
                  <p className="text-slate-600">{meta.educational.principle}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">3. Variables & Controls</h3>
                  <p className="text-slate-600">{meta.educational.variables}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">4. What to Observe</h3>
                  <p className="text-slate-600">{meta.educational.observe}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">5. What Happened & Why</h3>
                  <p className="text-slate-600">{meta.educational.whyItHappens}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-2">6. Governing Equations</h3>
                  <div className="space-y-2.5">
                    {meta.educational.equations.map((eq) => (
                      <div
                        key={eq.formula}
                        className="p-3 rounded-xl bg-[#EAF4FF] border border-[#36B8FF]/40"
                      >
                        <p className="font-mono text-sm font-bold text-[#102A56]">{eq.formula}</p>
                        <p className="text-[11px] font-semibold text-[#1677E8] mt-0.5 mb-1.5">
                          {eq.title}
                        </p>
                        <div className="space-y-1">
                          {eq.variables.map((v) => (
                            <p key={v.symbol} className="text-[11px] text-slate-700">
                              <strong className="font-mono">{v.symbol}</strong>: {v.meaning} ({v.unit})
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#102A56] mb-1">7. Real-World Applications</h3>
                  <ul className="space-y-1 text-slate-600">
                    {meta.educational.realWorld.map((rw) => (
                      <li key={rw}>· {rw}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
                  <h4 className="font-bold text-[#102A56] mb-1">Model Assumptions & Limitations</h4>
                  <p className="text-slate-600">{meta.educational.modelLimitations}</p>
                </div>
              </div>
            )}

            {leftTab === 'glossary' && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#1677E8]" /> Key Terminology
                </p>
                {meta.glossary.map((item) => (
                  <div key={item.term} className="p-3 rounded-xl bg-[#F4F7FB] border border-slate-200/80">
                    <p className="text-xs font-bold text-[#102A56]">{item.term}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.definition}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* CENTRE + RIGHT SIMULATION */}
        <div className="lg:col-span-9 space-y-4">
          {renderSimulation()}

          {/* Contextual Hint Banner */}
          {activeHintText && (
            <div className="bg-[#EAF4FF] border border-[#36B8FF] rounded-xl px-4 py-3 flex items-start justify-between gap-3 text-xs text-[#102A56]">
              <div>
                <strong className="text-[#1677E8]">Lab Hint: </strong>
                {activeHintText}
              </div>
              <button
                type="button"
                onClick={() => setActiveHintText(null)}
                className="text-xs font-semibold text-slate-500 hover:text-[#102A56] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* BOTTOM CONTROL & PROGRESS PANEL */}
          <div className="bg-white rounded-2xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-[200px]">
              <div className="w-36">
                <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1 tabular-nums">
                  <span>Progress</span>
                  <span>{stepPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EAF4FF] overflow-hidden">
                  <div
                    className="h-full bg-[#1677E8] transition-all duration-300"
                    style={{ width: `${stepPct}%` }}
                  />
                </div>
              </div>
              <span className="text-xs font-medium text-slate-600">
                Step {Math.min(meta.steps.length, completedSteps.length)} of {meta.steps.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isRunning ? 'Pause' : 'Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setResetSignal((s) => s + 1);
                  setIsRunning(true);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Lab</span>
              </button>

              <button
                type="button"
                onClick={handleRevealHint}
                className="px-3.5 py-2 rounded-xl bg-[#F4F7FB] hover:bg-[#EAF4FF] text-xs font-semibold text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#8067E8]" />
                <span>Hint</span>
              </button>

              <button
                type="button"
                onClick={handleComplete}
                className="px-5 py-2 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isAlreadyCompleted
                    ? 'Experiment Completed'
                    : `Complete Experiment (+${usedHint ? meta.xpReward : meta.xpReward + 50} XP)`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Notebook Entry Modal */}
      {notebookOpen && (
        <div className="fixed inset-0 z-50 bg-[#102A56]/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold text-[#102A56]">
                Record to Lab Notebook
              </h2>
              <button
                type="button"
                onClick={() => setNotebookOpen(false)}
                className="text-xs font-semibold text-slate-500 hover:text-[#102A56] cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveQuickNote} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#102A56] mb-1">
                  Your Hypothesis / Prediction
                </label>
                <textarea
                  rows={2}
                  value={predictionText}
                  onChange={(e) => setPredictionText(e.target.value)}
                  placeholder="What did you expect to happen when changing variables?"
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A56] mb-1">
                  Observations & Results
                </label>
                <textarea
                  rows={3}
                  value={observationText}
                  onChange={(e) => setObservationText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102A56] mb-1">
                  Scientific Conclusion
                </label>
                <textarea
                  rows={2}
                  value={conclusionText}
                  onChange={(e) => setConclusionText(e.target.value)}
                  placeholder="Summarize the principle demonstrated..."
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNotebookOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1677E8] text-white text-xs font-bold cursor-pointer"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
