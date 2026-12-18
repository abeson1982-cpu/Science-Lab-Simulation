import React, { useState } from 'react';
import { Download, NotebookPen, Plus, Printer, Trash2 } from 'lucide-react';
import { EXPERIMENTS } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';
import { ExperimentId } from '../types/science';

export const NotebookView: React.FC = () => {
  const { state, addNotebookEntry, deleteNotebookEntry } = useProgress();

  const [filterId, setFilterId] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const [experimentId, setExperimentId] = useState<ExperimentId | 'general'>('volcano');
  const [objective, setObjective] = useState('');
  const [variablesChanged, setVariablesChanged] = useState('');
  const [prediction, setPrediction] = useState('');
  const [observations, setObservations] = useState('');
  const [results, setResults] = useState('');
  const [conclusion, setConclusion] = useState('');

  const filteredEntries =
    filterId === 'all'
      ? state.notebookEntries
      : state.notebookEntries.filter((e) => e.experimentId === filterId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const exp = EXPERIMENTS.find((x) => x.id === experimentId);
    addNotebookEntry({
      experimentId,
      experimentTitle: exp ? exp.title : 'General Scientific Investigation',
      objective: objective || exp?.objective || 'Investigate physical variables.',
      variablesChanged: variablesChanged || 'Custom test parameters',
      prediction: prediction || 'Recorded hypothesis.',
      observations: observations || 'Observed live simulation metrics.',
      results: results || 'Logged empirical result.',
      conclusion: conclusion || 'Verified scientific relationship.',
      autoCaptured: false,
    });
    setObjective('');
    setVariablesChanged('');
    setPrediction('');
    setObservations('');
    setResults('');
    setConclusion('');
    setShowForm(false);
  };

  const handleExportMarkdown = () => {
    const content = state.notebookEntries
      .map(
        (entry) =>
          `# ${entry.experimentTitle}\nDate: ${new Date(entry.createdAt).toLocaleString()}\n\n- **Objective:** ${entry.objective}\n- **Variables Changed:** ${entry.variablesChanged}\n- **Prediction:** ${entry.prediction}\n- **Observations:** ${entry.observations}\n- **Results:** ${entry.results}\n- **Conclusion:** ${entry.conclusion}\n`
      )
      .join('\n---\n\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'virtual-science-lab-notebook.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 no-print">
        <div>
          <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider mb-1">
            Personal Research Records
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A56]">
            Experiment Notebook
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">
            Record predictions, variable changes, live measurements, and conclusions like a working scientist.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter notebook by experiment"
            value={filterId}
            onChange={(e) => setFilterId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#102A56]"
          >
            <option value="all">All Experiments ({state.notebookEntries.length})</option>
            {EXPERIMENTS.map((exp) => (
              <option key={exp.id} value={exp.id}>
                {exp.shortTitle}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportMarkdown}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#1677E8]" />
            <span>Export Notes</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#1677E8] text-xs font-semibold text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#1677E8]" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="px-4 py-2 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Entry</span>
          </button>
        </div>
      </div>

      {/* New Entry Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#1677E8] p-6 mb-8 space-y-4 no-print"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#102A56]">
              Create Structured Lab Entry
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-semibold text-slate-500 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Experiment
              </label>
              <select
                value={experimentId}
                onChange={(e) => setExperimentId(e.target.value as ExperimentId | 'general')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
              >
                {EXPERIMENTS.map((exp) => (
                  <option key={exp.id} value={exp.id}>
                    {exp.title}
                  </option>
                ))}
                <option value="general">General Science Note</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Objective
              </label>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="What question are you testing?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Variables Changed
              </label>
              <input
                type="text"
                value={variablesChanged}
                onChange={(e) => setVariablesChanged(e.target.value)}
                placeholder="e.g. Gas pressure = 180 MPa, Viscosity = 80%"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Hypothesis / Prediction
              </label>
              <input
                type="text"
                value={prediction}
                onChange={(e) => setPrediction(e.target.value)}
                placeholder="What did you predict would happen?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Observations
              </label>
              <textarea
                rows={3}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Visual changes or trends observed..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Measured Results
              </label>
              <textarea
                rows={3}
                value={results}
                onChange={(e) => setResults(e.target.value)}
                placeholder="Numerical measurements and data..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#102A56] mb-1">
                Scientific Conclusion
              </label>
              <textarea
                rows={3}
                value={conclusion}
                onChange={(e) => setConclusion(e.target.value)}
                placeholder="What scientific law explains this?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1677E8] text-white text-xs font-bold cursor-pointer"
            >
              Save to Notebook
            </button>
          </div>
        </form>
      )}

      {/* Notebook Entries List */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <NotebookPen className="w-8 h-8 text-[#1677E8] mx-auto mb-2" />
          <p className="font-display font-bold text-[#102A56]">No entries recorded yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Complete an experiment or click "New Entry" above to start logging scientific findings.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className="bg-white rounded-2xl border border-slate-200 p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 font-mono">
                    {new Date(entry.createdAt).toLocaleDateString()} ·{' '}
                    {entry.autoCaptured ? 'Auto-Captured Result' : 'Researcher Entry'}
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#102A56] mt-0.5">
                    {entry.experimentTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => deleteNotebookEntry(entry.id)}
                  aria-label="Delete notebook entry"
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer no-print"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="font-semibold text-[#102A56] mb-1">Objective</p>
                  <p className="text-slate-600 leading-relaxed">{entry.objective}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="font-semibold text-[#102A56] mb-1">Variables Changed</p>
                  <p className="text-slate-600 leading-relaxed">{entry.variablesChanged}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="font-semibold text-[#102A56] mb-1">Prediction</p>
                  <p className="text-slate-600 leading-relaxed">{entry.prediction}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="font-semibold text-[#102A56] mb-1">Observations</p>
                  <p className="text-slate-600 leading-relaxed">{entry.observations}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#EAF4FF]">
                  <p className="font-semibold text-[#102A56] mb-1">Results</p>
                  <p className="font-mono text-[#102A56] leading-relaxed">{entry.results}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#EAF4FF]">
                  <p className="font-semibold text-[#102A56] mb-1">Scientific Conclusion</p>
                  <p className="text-[#102A56] leading-relaxed">{entry.conclusion}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
