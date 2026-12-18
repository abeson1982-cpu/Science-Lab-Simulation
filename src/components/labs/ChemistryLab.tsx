import React, { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Beaker, Droplets, RotateCcw, ShieldCheck, Thermometer } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

type ReagentId = 'hcl' | 'acetic' | 'water' | 'naoh' | 'ammonia';

interface Reagent {
  id: ReagentId;
  name: string;
  formula: string;
  role: 'strong-acid' | 'weak-acid' | 'neutral' | 'strong-base' | 'weak-base';
  molarity: number;
  tint: string;
}

const REAGENTS: Reagent[] = [
  { id: 'hcl', name: 'Hydrochloric Acid (0.1 M)', formula: 'HCl', role: 'strong-acid', molarity: 0.1, tint: '#FEE2E2' },
  { id: 'acetic', name: 'Acetic Acid (0.1 M)', formula: 'CH₃COOH', role: 'weak-acid', molarity: 0.1, tint: '#FEF3C7' },
  { id: 'water', name: 'Distilled Water', formula: 'H₂O', role: 'neutral', molarity: 0, tint: '#E0F2FE' },
  { id: 'naoh', name: 'Sodium Hydroxide (0.1 M)', formula: 'NaOH', role: 'strong-base', molarity: 0.1, tint: '#E0E7FF' },
  { id: 'ammonia', name: 'Ammonia Solution (0.1 M)', formula: 'NH₃', role: 'weak-base', molarity: 0.1, tint: '#EDE9FE' },
];

function phToColor(ph: number, hasIndicator: boolean): string {
  if (!hasIndicator) return 'rgba(219, 234, 254, 0.72)';
  if (ph < 2.2) return '#EF4444';
  if (ph < 4.0) return '#F97316';
  if (ph < 6.2) return '#EAB308';
  if (ph <= 7.6) return '#10B981';
  if (ph < 10.2) return '#0EA5E9';
  if (ph < 12.0) return '#3B82F6';
  return '#7C3AED';
}

function phLabel(ph: number): string {
  if (ph < 3) return 'Strongly Acidic';
  if (ph < 6.5) return 'Weakly Acidic';
  if (ph <= 7.5) return 'Neutral Solution';
  if (ph < 11) return 'Weakly Alkaline';
  return 'Strongly Alkaline';
}

export const ChemistryLab: React.FC<LabSimulationProps> = ({
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const { recordChallengeCompletion } = useProgress();

  const [gogglesOn, setGogglesOn] = useState(false);
  const [selectedReagent, setSelectedReagent] = useState<ReagentId>('hcl');
  const [pourVolumeMl, setPourVolumeMl] = useState(30);
  const [hasIndicator, setHasIndicator] = useState(false);
  const [stirring, setStirring] = useState(false);

  // Accumulated moles in beaker (mmol)
  const [acidMmol, setAcidMmol] = useState(0);
  const [baseMmol, setBaseMmol] = useState(0);
  const [weakFactor, setWeakFactor] = useState(0); // scales ionization slightly if weak acid/base added
  const [totalVolumeMl, setTotalVolumeMl] = useState(0);
  const [tempC, setTempC] = useState(21.5);
  const [history, setHistory] = useState<{ step: string; ph: number; vol: number }[]>([]);

  const currentPh = useMemo(() => {
    if (totalVolumeMl <= 0) return 7.0;
    const netMmol = acidMmol - baseMmol;
    const volL = totalVolumeMl / 1000;
    if (Math.abs(netMmol) < 0.005) {
      return 7.0;
    }
    if (netMmol > 0) {
      let hConc = netMmol / totalVolumeMl; // mol/L since mmol/mL = M
      if (weakFactor > 0) {
        hConc = Math.sqrt(1.8e-5 * hConc) * weakFactor + hConc * (1 - weakFactor);
      }
      return Math.max(0.5, Math.min(7, -Math.log10(Math.max(1e-7, hConc))));
    } else {
      let ohConc = Math.abs(netMmol) / totalVolumeMl;
      if (weakFactor > 0) {
        ohConc = Math.sqrt(1.8e-5 * ohConc) * weakFactor + ohConc * (1 - weakFactor);
      }
      const pOH = -Math.log10(Math.max(1e-7, ohConc));
      return Math.max(7, Math.min(13.5, 14 - pOH - 0.0 * volL));
    }
  }, [acidMmol, baseMmol, totalVolumeMl, weakFactor]);

  const liquidColor = phToColor(currentPh, hasIndicator);

  const handleReset = () => {
    soundEngine.playClick();
    setAcidMmol(0);
    setBaseMmol(0);
    setWeakFactor(0);
    setTotalVolumeMl(0);
    setHasIndicator(false);
    setStirring(false);
    setTempC(21.5);
    setHistory([]);
  };

  useEffect(() => {
    if (resetSignal > 0) handleReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  useEffect(() => {
    if (gogglesOn && acidMmol > 0) onReportStepComplete(0);
    if (hasIndicator && totalVolumeMl > 0) onReportStepComplete(1);
    if (
      totalVolumeMl >= 20 &&
      acidMmol > 0 &&
      baseMmol > 0 &&
      currentPh >= 6.7 &&
      currentPh <= 7.3
    ) {
      onReportStepComplete(2);
      if (hasIndicator) {
        recordChallengeCompletion(
          'master-chemistry',
          50,
          'Exact acid-base neutralization achieved (pH ~7.0).'
        );
      }
    }

    onUpdateLatestSummary(
      `Beaker Volume: ${totalVolumeMl} mL | pH: ${currentPh.toFixed(2)} (${phLabel(currentPh)}) | Temp: ${tempC.toFixed(1)} °C | Indicator: ${hasIndicator ? 'Active' : 'None'}`
    );

    onEnvStateChange?.({
      ph: currentPh,
      hasIndicator,
      stirring,
      volumeMl: totalVolumeMl,
    });
  }, [
    acidMmol,
    baseMmol,
    currentPh,
    gogglesOn,
    hasIndicator,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    recordChallengeCompletion,
    stirring,
    tempC,
    totalVolumeMl,
  ]);

  const handlePour = () => {
    if (!gogglesOn) {
      soundEngine.playError();
      onWhyEvent?.('Safety first! Put on your virtual safety goggles before pouring acids or bases.');
      return;
    }
    const r = REAGENTS.find((item) => item.id === selectedReagent)!;
    if (totalVolumeMl + pourVolumeMl > 250) {
      soundEngine.playError();
      return;
    }

    soundEngine.playClick();
    const addedMmol = pourVolumeMl * r.molarity;
    let nextAcid = acidMmol;
    let nextBase = baseMmol;
    let nextWeak = weakFactor;

    if (r.role === 'strong-acid') {
      nextAcid += addedMmol;
    } else if (r.role === 'weak-acid') {
      nextAcid += addedMmol;
      nextWeak = Math.min(1, nextWeak + 0.5);
    } else if (r.role === 'strong-base') {
      nextBase += addedMmol;
    } else if (r.role === 'weak-base') {
      nextBase += addedMmol;
      nextWeak = Math.min(1, nextWeak + 0.5);
    }

    const neutralizedDelta =
      Math.min(nextAcid, nextBase) - Math.min(acidMmol, baseMmol);
    const nextTemp = Number((tempC + neutralizedDelta * 0.45).toFixed(1));
    const nextTotal = totalVolumeMl + pourVolumeMl;

    setAcidMmol(nextAcid);
    setBaseMmol(nextBase);
    setWeakFactor(nextWeak);
    setTotalVolumeMl(nextTotal);
    setTempC(nextTemp);

    // Compute resulting pH immediately for chart point
    const net = nextAcid - nextBase;
    let nextPh = 7.0;
    if (Math.abs(net) >= 0.005) {
      if (net > 0) {
        let h = net / nextTotal;
        if (nextWeak > 0) h = Math.sqrt(1.8e-5 * h) * nextWeak + h * (1 - nextWeak);
        nextPh = Math.max(0.5, Math.min(7, -Math.log10(Math.max(1e-7, h))));
      } else {
        let oh = Math.abs(net) / nextTotal;
        if (nextWeak > 0) oh = Math.sqrt(1.8e-5 * oh) * nextWeak + oh * (1 - nextWeak);
        nextPh = Math.max(7, Math.min(13.5, 14 + Math.log10(Math.max(1e-7, oh))));
      }
    }

    setHistory((prev) => [
      ...prev,
      {
        step: `+${pourVolumeMl}mL ${r.formula}`,
        ph: Number(nextPh.toFixed(2)),
        vol: nextTotal,
      },
    ]);

    if (nextPh >= 6.7 && nextPh <= 7.3 && nextAcid > 0 && nextBase > 0) {
      onWhyEvent?.(
        `Neutralization achieved! Equal amounts of acid and base cancelled each other out to form neutral salt water (pH ${nextPh.toFixed(2)}) and released a little warmth!`
      );
    } else if (r.role.includes('acid')) {
      onWhyEvent?.(
        `Added ${pourVolumeMl} mL of acid (${r.formula}). Acids release tiny H⁺ particles, pulling the pH down to ${nextPh.toFixed(2)}.`
      );
    } else if (r.role.includes('base')) {
      onWhyEvent?.(
        `Added ${pourVolumeMl} mL of base (${r.formula}). Bases release OH⁻ particles that cancel acid, raising the pH to ${nextPh.toFixed(2)}.`
      );
    } else {
      onWhyEvent?.(
        `Added ${pourVolumeMl} mL of pure water. Water dilutes the mixture gently without adding extra acid or base!`
      );
    }
  };

  const fillPct = Math.min(100, (totalVolumeMl / 250) * 100);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Centre Interactive Chemistry Bench */}
      <div className="xl:col-span-7 bg-[#0F2347] rounded-2xl border border-[#1E355E] p-5 flex flex-col justify-between text-white min-h-[460px]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">ANALYTICAL TITRATION BENCH</p>
            <p className="font-display font-bold text-sm">
              {totalVolumeMl === 0 ? 'Beaker Empty — Ready for Reagents' : `${phLabel(currentPh)} (pH ${currentPh.toFixed(2)})`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setGogglesOn((g) => !g);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                gogglesOn
                  ? 'bg-emerald-500 text-white'
                  : 'bg-amber-400 text-[#102A56]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{gogglesOn ? 'Safety Goggles: ON' : 'Put On Safety Goggles'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Empty Beaker</span>
            </button>
          </div>
        </div>

        {/* Visual Glassware Stage */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end py-6 flex-1">
          {/* Graduated Cylinder Preview */}
          <div className="sm:col-span-4 flex flex-col items-center">
            <div className="text-[11px] font-mono text-slate-300 mb-2">
              Measuring Cylinder ({pourVolumeMl} mL)
            </div>
            <div className="relative w-14 h-44 rounded-b-lg border-2 border-white/40 border-t-0 bg-white/5 overflow-hidden flex items-end">
              <div
                className="w-full transition-all duration-300"
                style={{
                  height: `${(pourVolumeMl / 50) * 100}%`,
                  backgroundColor:
                    REAGENTS.find((r) => r.id === selectedReagent)?.tint ?? '#E0F2FE',
                  opacity: 0.85,
                }}
              />
              {[40, 30, 20, 10].map((mark) => (
                <div
                  key={mark}
                  className="absolute left-0 right-6 border-t border-white/40 text-[9px] font-mono text-white/70 pl-1"
                  style={{ bottom: `${(mark / 50) * 100}%` }}
                >
                  {mark}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handlePour}
              className="mt-3 px-4 py-2 rounded-xl bg-[#1677E8] hover:bg-[#36B8FF] hover:text-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Beaker className="w-3.5 h-3.5" />
              <span>Pour {pourVolumeMl} mL</span>
            </button>
            {!gogglesOn && (
              <p className="text-[11px] text-amber-300 mt-1.5 text-center">
                Put on safety goggles first!
              </p>
            )}
          </div>

          {/* Central 250 mL Reaction Beaker + pH Probe */}
          <div className="sm:col-span-5 flex flex-col items-center">
            <div className="relative w-44 h-52 rounded-b-2xl border-2 border-white/50 border-t-0 bg-white/5 overflow-hidden flex items-end">
              {/* Digital pH Probe dipping into beaker */}
              <div className="absolute right-4 top-0 w-2.5 h-44 bg-slate-300 rounded-b-full z-10 border border-slate-500">
                <div className="w-full h-4 bg-[#36B8FF] absolute bottom-0 rounded-b-full" />
              </div>

              {/* Liquid level */}
              <div
                className="w-full transition-all duration-500 relative"
                style={{
                  height: `${fillPct}%`,
                  backgroundColor: liquidColor,
                }}
              >
                {stirring && totalVolumeMl > 0 && (
                  <div className="absolute inset-x-0 top-1 h-2 bg-white/30 rounded-full mx-3" />
                )}
              </div>

              {/* Beaker graduation lines */}
              {[200, 150, 100, 50].map((ml) => (
                <div
                  key={ml}
                  className="absolute left-0 w-10 border-t border-white/40 text-[10px] font-mono text-white/75 pl-1"
                  style={{ bottom: `${(ml / 250) * 100}%` }}
                >
                  {ml}
                </div>
              ))}
            </div>

            {/* Magnetic Stirrer Base */}
            <div className="w-52 h-8 rounded-xl bg-slate-800 border border-slate-600 mt-1 flex items-center justify-between px-3">
              <span className="text-[10px] font-mono text-slate-300 tabular-nums">
                {totalVolumeMl} / 250 mL
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setStirring((s) => !s);
                }}
                className={`text-[10px] font-semibold px-2 py-0.5 rounded cursor-pointer ${
                  stirring ? 'bg-[#36B8FF] text-[#102A56]' : 'bg-white/10 text-white'
                }`}
              >
                {stirring ? 'Stirrer: ON' : 'Stir'}
              </button>
            </div>
          </div>

          {/* Pipette & Indicator Dropper */}
          <div className="sm:col-span-3 flex flex-col items-center gap-2">
            <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-center w-full">
              <Droplets className="w-5 h-5 text-[#36B8FF] mx-auto mb-1" />
              <p className="text-xs font-semibold">Universal Indicator</p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                {hasIndicator ? 'Indicator Active' : 'Reveals pH color'}
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setHasIndicator(true);
                  onWhyEvent?.(
                    `Indicator drops added! Because the pH is ${currentPh.toFixed(2)}, the dye turns ${
                      currentPh < 6 ? 'warm red/orange/yellow (acid)' : currentPh > 7.5 ? 'cool blue/purple (base)' : 'emerald green (neutral)'
                    }.`
                  );
                }}
                className={`mt-2 w-full py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  hasIndicator
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#36B8FF] text-[#102A56] hover:bg-white'
                }`}
              >
                {hasIndicator ? 'Added (3 drops)' : 'Add Indicator'}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-center w-full">
              <Thermometer className="w-4 h-4 text-amber-300 mx-auto mb-1" />
              <p className="text-[11px] text-slate-300">Solution Temp</p>
              <p className="font-mono text-sm font-bold tabular-nums">{tempC.toFixed(1)} °C</p>
            </div>
          </div>
        </div>

        {/* Visual pH Scale 0 - 14 */}
        <div className="pt-3 border-t border-white/10">
          <div className="flex justify-between text-[10px] font-mono text-slate-300 mb-1">
            <span>0 Strong Acid</span>
            <span>7 Neutral</span>
            <span>14 Strong Base</span>
          </div>
          <div className="relative h-4 rounded-full overflow-hidden grid grid-cols-14">
            {[
              '#DC2626', '#EF4444', '#F97316', '#FB923C', '#FACC15', '#A3E635', '#4ADE80',
              '#10B981', '#2DD4BF', '#38BDF8', '#0EA5E9', '#3B82F6', '#6366F1', '#7C3AED',
            ].map((c, idx) => (
              <div key={idx} style={{ backgroundColor: c }} className="h-full" />
            ))}
            <div
              className="absolute top-0 bottom-0 w-1.5 bg-white border border-[#102A56] transition-all duration-300"
              style={{ left: `calc(${(currentPh / 14) * 100}% - 3px)` }}
            />
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Select Chemical Solution
          </p>
          <div className="space-y-2">
            {REAGENTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedReagent(r.id)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                  selectedReagent === r.id
                    ? 'border-[#1677E8] bg-[#EAF4FF]'
                    : 'border-slate-200 hover:border-[#1677E8]'
                }`}
              >
                <span className="text-xs font-semibold text-[#102A56]">{r.name}</span>
                <span className="font-mono text-xs text-slate-500">{r.formula}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="chem-vol" className="font-medium text-[#102A56]">
                Cylinder Pour Volume
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {pourVolumeMl} mL
              </span>
            </div>
            <input
              id="chem-vol"
              type="range"
              min={5}
              max={50}
              step={5}
              value={pourVolumeMl}
              onChange={(e) => setPourVolumeMl(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>
        </div>

        {/* Live Measurements */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Live pH</p>
            <p className="font-mono text-xl font-bold text-[#1677E8] tabular-nums">
              {currentPh.toFixed(2)}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Acid / Base</p>
            <p className="font-mono text-xs font-bold text-[#102A56] tabular-nums mt-1">
              {acidMmol.toFixed(1)} / {baseMmol.toFixed(1)} mmol
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Temp ΔT</p>
            <p className="font-mono text-lg font-bold text-[#102A56] tabular-nums">
              +{(tempC - 21.5).toFixed(1)} °C
            </p>
          </div>
        </div>

        {/* Titration pH Curve */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Titration Curve (pH vs. Addition Step)
          </p>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 5, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="vol" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis domain={[0, 14]} tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <ReferenceLine y={7} stroke="#10B981" strokeDasharray="3 3" />
                <Line
                  type="monotone"
                  dataKey="ph"
                  name="Beaker pH"
                  stroke="#1677E8"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
