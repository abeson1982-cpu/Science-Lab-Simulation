import React, { useState } from 'react';
import { ArrowRight, Box, CheckCircle2, Clock, FlaskConical } from 'lucide-react';
import { EXPERIMENTS, LAB_FACILITIES } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';
import { ExperimentId, LabDiscipline } from '../types/science';
import { soundEngine } from '../utils/sound';

interface LabsExplorerProps {
  initialDiscipline: LabDiscipline | 'All';
  onOpenExperiment: (id: ExperimentId) => void;
}

export const LabsExplorer: React.FC<LabsExplorerProps> = ({
  initialDiscipline,
  onOpenExperiment,
}) => {
  const { state } = useProgress();
  const [filter, setFilter] = useState<LabDiscipline | 'All'>(initialDiscipline);

  const disciplines: (LabDiscipline | 'All')[] = [
    'All',
    'Chemistry',
    'Physics',
    'Earth & Space',
    'Biology',
  ];

  const filteredExperiments =
    filter === 'All'
      ? EXPERIMENTS
      : EXPERIMENTS.filter((exp) => exp.discipline === filter);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      {/* Header & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider mb-1.5">
            Virtual Laboratory Facilities
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A56]">
            Explore Laboratories & Experiments
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Every experiment opens an interactive simulation bay with adjustable physical variables,
            real-time measurements, equations, and a connected lab notebook.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl">
          {disciplines.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setFilter(d);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === d
                  ? 'bg-[#1677E8] text-white'
                  : 'text-slate-600 hover:text-[#102A56] hover:bg-slate-50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Lab Facilities Overview Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {LAB_FACILITIES.map((lab) => {
          const active = filter === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setFilter(active ? 'All' : lab.id)}
              className={`text-left rounded-2xl border overflow-hidden transition-all cursor-pointer bg-white ${
                active
                  ? 'border-[#1677E8] ring-2 ring-[#1677E8]/20'
                  : 'border-slate-200 hover:border-[#1677E8]'
              }`}
            >
              <div className="h-32 w-full overflow-hidden bg-[#EAF4FF]">
                <img
                  src={lab.image}
                  alt={lab.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-[#1677E8]">{lab.subtitle}</p>
                <h2 className="font-display text-base font-bold text-[#102A56] mt-0.5">
                  {lab.name}
                </h2>
              </div>
            </button>
          );
        })}
      </div>

      {/* All 8 Experiments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredExperiments.map((exp) => {
          const isCompleted = state.completedExperiments.includes(exp.id);
          const isPerfect = state.perfectExperiments.includes(exp.id);

          return (
            <div
              key={exp.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#1677E8] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                  <span>
                    Experiment 0{exp.number} · {exp.category} · {exp.difficulty}
                  </span>
                  <span className="font-mono text-[#8067E8] font-semibold tabular-nums">
                    +{exp.xpReward} XP
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-display text-xl font-bold text-[#102A56]">
                    {exp.title}
                  </h3>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {isPerfect ? 'Perfect' : 'Completed'}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <div className="bg-[#F4F7FB] rounded-xl p-3.5 border border-slate-200/70 mb-5">
                  <p className="text-xs font-semibold text-[#102A56] mb-1">
                    Investigation Objective
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {exp.objective}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-4 text-xs text-slate-500 font-mono tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#1677E8]" />
                    {exp.durationMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Box className="w-3.5 h-3.5 text-[#1677E8]" />
                    {exp.is3D ? '3D Simulation' : 'Interactive Lab'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenExperiment(exp.id);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>{isCompleted ? 'Re-enter Lab' : 'Start Experiment'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
