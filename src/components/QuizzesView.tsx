import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzesAndChallenges';
import { useProgress } from '../context/ProgressContext';
import { LabDiscipline } from '../types/science';
import { soundEngine } from '../utils/sound';

export const QuizzesView: React.FC = () => {
  const { state, recordQuizAnswer } = useProgress();

  const [disciplineFilter, setDisciplineFilter] = useState<LabDiscipline | 'All'>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const discMatch = disciplineFilter === 'All' || q.discipline === disciplineFilter;
      const diffMatch = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      return discMatch && diffMatch;
    });
  }, [difficultyFilter, disciplineFilter]);

  const currentQuestion = filteredQuestions[currentIdx] ?? filteredQuestions[0];

  const handleSubmit = () => {
    if (!currentQuestion || selectedOption === null || submitted) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setSubmitted(true);
    setSessionTotal((t) => t + 1);
    if (isCorrect) {
      soundEngine.playSuccess();
      setSessionCorrect((c) => c + 1);
    } else {
      soundEngine.playError();
    }
    const nextCorrect = isCorrect ? sessionCorrect + 1 : sessionCorrect;
    recordQuizAnswer(currentQuestion.id, isCorrect, `${disciplineFilter}-${difficultyFilter}`, nextCorrect);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setSubmitted(false);
    setCurrentIdx((idx) => (idx + 1) % filteredQuestions.length);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setSessionCorrect(0);
    setSessionTotal(0);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-[#1677E8] uppercase tracking-wider mb-1">
            Knowledge Testing & Visual Feedback
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102A56]">
            Science Knowledge Quizzes
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">
            Verify concepts from all 8 labs with immediate scientific explanations and visual comparisons (+10 XP per new mastery).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter quiz discipline"
            value={disciplineFilter}
            onChange={(e) => {
              setDisciplineFilter(e.target.value as LabDiscipline | 'All');
              handleRestart();
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#102A56]"
          >
            <option value="All">All Disciplines</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Physics">Physics</option>
            <option value="Earth & Space">Earth & Space</option>
            <option value="Biology">Biology</option>
          </select>

          <select
            aria-label="Filter quiz difficulty"
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(
                e.target.value as 'All' | 'Beginner' | 'Intermediate' | 'Advanced'
              );
              handleRestart();
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#102A56]"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-sm text-slate-600 mb-3">No questions match this exact filter combination.</p>
          <button
            type="button"
            onClick={() => {
              setDisciplineFilter('All');
              setDifficultyFilter('All');
            }}
            className="px-4 py-2 rounded-xl bg-[#1677E8] text-white text-xs font-semibold cursor-pointer"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-4 mb-5 border-b border-slate-100">
              <span>
                Question {currentIdx + 1} of {filteredQuestions.length} ·{' '}
                {currentQuestion.discipline} · {currentQuestion.difficulty} ·{' '}
                <span className="capitalize">{currentQuestion.type.replace('-', ' ')}</span>
              </span>
              <span className="font-mono text-[#1677E8] font-semibold tabular-nums">
                {state.answeredQuizIds.includes(currentQuestion.id) ? 'Mastered' : '+10 XP'}
              </span>
            </div>

            {currentQuestion.visualContext && (
              <div className="mb-5 p-4 rounded-xl bg-[#EAF4FF] border border-[#36B8FF]/40">
                <p className="text-xs font-mono font-bold text-[#102A56]">
                  {currentQuestion.visualContext.label}
                </p>
                {currentQuestion.visualContext.kind === 'gravity-bars' && (
                  <div className="mt-2.5 space-y-1.5 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="w-14 text-[#102A56]">Earth</span>
                      <div className="h-2.5 bg-[#1677E8] rounded-full w-44" />
                      <span>117.7 N (12 kg)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-14 text-slate-600">Moon</span>
                      <div className="h-2.5 bg-slate-500 rounded-full w-8" />
                      <span>19.4 N (12 kg)</span>
                    </div>
                  </div>
                )}
                {currentQuestion.visualContext.kind === 'ph-scale' && (
                  <div className="mt-2.5 h-3 rounded-full overflow-hidden grid grid-cols-7">
                    <div className="bg-red-500" />
                    <div className="bg-orange-400" />
                    <div className="bg-yellow-400" />
                    <div className="bg-emerald-500" />
                    <div className="bg-sky-400" />
                    <div className="bg-blue-600" />
                    <div className="bg-violet-600" />
                  </div>
                )}
              </div>
            )}

            <h2 className="font-display text-xl font-bold text-[#102A56] mb-5 leading-snug">
              {currentQuestion.prompt}
            </h2>

            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let cls = 'border-slate-200 hover:border-[#1677E8] bg-white text-[#102A56]';

                if (submitted) {
                  if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  else if (isSelected) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                } else if (isSelected) {
                  cls = 'border-[#1677E8] bg-[#EAF4FF] text-[#102A56]';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer ${cls}`}
                  >
                    <span>{opt}</span>
                    {submitted && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {submitted && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="p-4 rounded-2xl bg-[#F4F7FB] border border-slate-200 mb-5 space-y-2">
                <p className="text-xs font-bold text-[#102A56]">
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Correct — Why this works:'
                    : 'Not quite — Scientific explanation:'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                {currentQuestion.comparisonNote && (
                  <p className="text-xs font-mono text-[#1677E8] pt-1">
                    {currentQuestion.comparisonNote}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#102A56] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Session</span>
              </button>

              {!submitted ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleSubmit}
                  className="px-6 py-2.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-[#102A56] hover:bg-[#1677E8] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Quiz Scoreboard & Topic Coverage */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Session Performance
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="text-xs text-slate-500">Session Score</p>
                  <p className="font-mono text-2xl font-bold text-[#1677E8] tabular-nums">
                    {sessionCorrect} / {sessionTotal}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F4F7FB]">
                  <p className="text-xs text-slate-500">Mastered Total</p>
                  <p className="font-mono text-2xl font-bold text-[#102A56] tabular-nums">
                    {state.answeredQuizIds.length} / {QUIZ_QUESTIONS.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Jump to Question
              </p>
              <div className="grid grid-cols-4 gap-2">
                {filteredQuestions.map((q, idx) => {
                  const mastered = state.answeredQuizIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setSelectedOption(null);
                        setSubmitted(false);
                      }}
                      className={`py-2 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                        idx === currentIdx
                          ? 'bg-[#1677E8] text-white border-[#1677E8]'
                          : mastered
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-[#F4F7FB] text-[#102A56] border-slate-200'
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
