import React, { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, Heart, Wind } from 'lucide-react';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

type BodySystem = 'circulatory' | 'respiratory' | 'digestive' | 'nervous' | 'muscular';

interface OrganInfo {
  id: string;
  name: string;
  system: BodySystem;
  x: number;
  y: number;
  summary: string;
}

const ORGANS: OrganInfo[] = [
  {
    id: 'brain',
    name: 'Brain & Brainstem',
    system: 'nervous',
    x: 150,
    y: 44,
    summary: 'Autonomic centers in the brainstem continuously adjust heart rate and breathing depth based on blood CO₂ sensors.',
  },
  {
    id: 'lungs',
    name: 'Lungs & Alveoli',
    system: 'respiratory',
    x: 150,
    y: 120,
    summary: 'Millions of thin-walled alveoli diffuse inhaled O₂ into hemoglobin and expel metabolic CO₂ during exhalation.',
  },
  {
    id: 'heart',
    name: 'Four-Chamber Heart',
    system: 'circulatory',
    x: 158,
    y: 138,
    summary: 'Right side pumps deoxygenated blood to the lungs; left side pumps oxygen-rich blood through the aorta to the entire body.',
  },
  {
    id: 'stomach',
    name: 'Stomach & GI Tract',
    system: 'digestive',
    x: 145,
    y: 196,
    summary: 'Acidic gastric enzymes and intestinal villi break food into glucose, amino acids, and lipids absorbed into the bloodstream.',
  },
  {
    id: 'muscles',
    name: 'Skeletal Muscle Fibers',
    system: 'muscular',
    x: 92,
    y: 225,
    summary: 'Contracting muscles consume ATP and oxygen rapidly, triggering increased local blood flow during physical exercise.',
  },
];

export const HumanBodyLab: React.FC<LabSimulationProps> = ({
  isRunning,
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const [activeSystem, setActiveSystem] = useState<BodySystem>('circulatory');
  const [selectedOrganId, setSelectedOrganId] = useState('heart');
  const [heartRate, setHeartRate] = useState(72);
  const [exploredSystems, setExploredSystems] = useState<BodySystem[]>(['circulatory']);
  const [beatPhase, setBeatPhase] = useState(false);

  const selectedOrgan = ORGANS.find((o) => o.id === selectedOrganId) ?? ORGANS[2];

  const physiology = useMemo(() => {
    const strokeVolumeMl = heartRate > 120 ? 95 : 72;
    const cardiacOutputLMin = (heartRate * strokeVolumeMl) / 1000;
    const breathingRate = Math.round(12 + ((heartRate - 55) / 135) * 26);
    const o2DeliveryPct = Math.min(100, Math.round(68 + ((heartRate - 50) / 140) * 30));
    const condition =
      heartRate < 62
        ? 'Deep Rest / Sleep'
        : heartRate < 90
        ? 'Resting Baseline'
        : heartRate < 135
        ? 'Moderate Aerobic Activity'
        : 'High-Intensity Sprint';

    return {
      cardiacOutputLMin,
      breathingRate,
      o2DeliveryPct,
      condition,
    };
  }, [heartRate]);

  // Animated heartbeat pulse synced to BPM
  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = Math.max(280, Math.round(60000 / heartRate));
    const timer = window.setInterval(() => {
      setBeatPhase((b) => !b);
    }, intervalMs / 2);
    return () => clearInterval(timer);
  }, [heartRate, isRunning]);

  // Simulated ECG-style waveform points
  const pulseWaveform = useMemo(() => {
    const cycles = Math.max(2, Math.round(heartRate / 35));
    const points = [];
    for (let i = 0; i < 36; i++) {
      const phase = ((i * cycles) / 36) % 1;
      let mv = 0;
      if (phase > 0.15 && phase < 0.25) mv = 0.2;
      else if (phase >= 0.35 && phase < 0.4) mv = -0.25;
      else if (phase >= 0.4 && phase < 0.47) mv = 1.15;
      else if (phase >= 0.47 && phase < 0.53) mv = -0.35;
      else if (phase >= 0.65 && phase < 0.8) mv = 0.32;
      points.push({ sample: i, mv: Number(mv.toFixed(2)) });
    }
    return points;
  }, [heartRate]);

  useEffect(() => {
    if (resetSignal > 0) {
      setActiveSystem('circulatory');
      setHeartRate(72);
      setSelectedOrganId('heart');
    }
  }, [resetSignal]);

  useEffect(() => {
    if (exploredSystems.length >= 3) onReportStepComplete(0);
    if (heartRate >= 150) onReportStepComplete(1);
    if (activeSystem === 'respiratory' || selectedOrganId === 'lungs') onReportStepComplete(2);

    onUpdateLatestSummary(
      `Condition: ${physiology.condition} | HR: ${heartRate} BPM | Breathing: ${physiology.breathingRate} breaths/min | Cardiac Output: ${physiology.cardiacOutputLMin.toFixed(1)} L/min (Educational Simulation)`
    );

    onEnvStateChange?.({
      heartRate,
      activeSystem,
    });
  }, [
    activeSystem,
    exploredSystems.length,
    heartRate,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    physiology,
    selectedOrganId,
  ]);

  const selectSystem = (sys: BodySystem) => {
    soundEngine.playClick();
    setActiveSystem(sys);
    setExploredSystems((prev) => Array.from(new Set([...prev, sys])));
    const match = ORGANS.find((o) => o.system === sys);
    if (match) {
      setSelectedOrganId(match.id);
      onWhyEvent?.(`Exploring ${match.name}: ${match.summary}`);
    }
  };

  const flowDur = `${Math.max(0.7, 3.2 - (heartRate / 190) * 2.2).toFixed(2)}s`;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Interactive Anatomical Viewport */}
      <div className="xl:col-span-7 bg-[#0B1933] rounded-2xl border border-[#1E355E] p-5 flex flex-col justify-between text-white min-h-[470px]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">HUMAN PHYSIOLOGY SIMULATOR</p>
            <p className="font-display font-bold text-sm">
              {physiology.condition} · Reference Model (Non-Diagnostic)
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {(['circulatory', 'respiratory', 'digestive', 'nervous', 'muscular'] as BodySystem[]).map(
              (sys) => (
                <button
                  key={sys}
                  type="button"
                  onClick={() => selectSystem(sys)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize cursor-pointer transition-colors ${
                    activeSystem === sys
                      ? 'bg-[#1677E8] text-white'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {sys}
                </button>
              )
            )}
          </div>
        </div>

        {/* Anatomical SVG + Interactive Organ Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-3 flex-1">
          <div className="md:col-span-7 flex justify-center">
            <svg viewBox="0 0 300 360" className="w-full max-w-[290px] h-auto">
              {/* Human Silhouette */}
              <path
                d="M150 18 C166 18 176 30 176 46 C176 60 166 72 150 72 C134 72 124 60 124 46 C124 30 134 18 150 18 Z
                   M115 80 Q150 72 185 80 L225 145 L210 156 L186 112 L182 205 L196 340 L172 340 L156 225 L144 225 L128 340 L104 340 L118 205 L114 112 L90 156 L75 145 Z"
                fill="#142B52"
                stroke="#2E4C80"
                strokeWidth="2"
              />

              {/* Circulatory Vessels (Animated Oxygenated & Deoxygenated Paths) */}
              <path
                d="M158 138 C178 118 175 105 150 96 C125 105 125 130 144 138"
                fill="none"
                stroke={activeSystem === 'circulatory' ? '#36B8FF' : '#334155'}
                strokeWidth="3"
              />
              <path
                d="M156 142 V 230 L 176 320 M 156 230 L 124 320 M 150 96 V 48"
                fill="none"
                stroke={activeSystem === 'circulatory' ? '#EF4444' : '#334155'}
                strokeWidth="3.5"
                strokeDasharray="6 10"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-32"
                  dur={flowDur}
                  repeatCount="indefinite"
                />
              </path>

              {/* Respiratory Trachea & Lungs */}
              <g opacity={activeSystem === 'respiratory' || activeSystem === 'circulatory' ? 0.9 : 0.35}>
                <line x1="150" y1="68" x2="150" y2="108" stroke="#93C5FD" strokeWidth="4" />
                <ellipse cx="132" cy="122" rx="16" ry="22" fill="#0EA5E9" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.5" />
                <ellipse cx="168" cy="122" rx="16" ry="22" fill="#0EA5E9" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.5" />
              </g>

              {/* Beating Heart */}
              <g
                transform={`translate(158, 138) scale(${beatPhase ? 1.14 : 0.96})`}
                className="cursor-pointer transition-transform duration-150"
                onClick={() => setSelectedOrganId('heart')}
              >
                <circle r="13" fill="#EF4444" fillOpacity="0.9" stroke="#FCA5A5" strokeWidth="2" />
              </g>

              {/* Clickable Organ Hotspots */}
              {ORGANS.map((org) => {
                const isSelected = selectedOrganId === org.id;
                const isSystemMatch = activeSystem === org.system;
                return (
                  <g
                    key={org.id}
                    transform={`translate(${org.x}, ${org.y})`}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedOrganId(org.id);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      r={isSelected ? 10 : 7}
                      fill={isSystemMatch ? '#36B8FF' : '#8067E8'}
                      fillOpacity={isSelected ? 0.95 : 0.65}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 2.5 : 1.2}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Organ Explanation + Alveolar Gas Exchange */}
          <div className="md:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <p className="text-[11px] font-mono text-[#36B8FF] uppercase">
                Selected Structure · {selectedOrgan.system}
              </p>
              <h4 className="font-display font-bold text-base mt-0.5">{selectedOrgan.name}</h4>
              <p className="text-xs text-slate-200 leading-relaxed mt-2">
                {selectedOrgan.summary}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#071124] border border-white/10">
              <p className="text-[11px] font-mono text-emerald-400 mb-1.5">
                ALVEOLAR GAS EXCHANGE
              </p>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-sky-300">O₂ In → Blood</span>
                <span className="font-mono font-bold tabular-nums">{physiology.o2DeliveryPct}% Load</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden mb-2">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${physiology.o2DeliveryPct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-300">
                CO₂ diffuses from capillary blood into alveoli to be exhaled ({physiology.breathingRate} breaths/min).
              </p>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 border-t border-white/10 pt-2">
          Click any glowing organ marker to inspect its function. Values shown are educational physiological estimates.
        </p>
      </div>

      {/* Right Control & Biometric Telemetry Panel */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-500" /> Heart Rate
            </p>
            <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums mt-0.5">
              {heartRate} <span className="text-xs font-normal text-slate-500">BPM</span>
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
              <Wind className="w-3 h-3 text-[#1677E8]" /> Breathing
            </p>
            <p className="font-mono text-xl font-bold text-[#1677E8] tabular-nums mt-0.5">
              {physiology.breathingRate} <span className="text-xs font-normal text-slate-500">/min</span>
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
              <Activity className="w-3 h-3 text-[#8067E8]" /> Output
            </p>
            <p className="font-mono text-xl font-bold text-[#8067E8] tabular-nums mt-0.5">
              {physiology.cardiacOutputLMin.toFixed(1)}{' '}
              <span className="text-xs font-normal text-slate-500">L/m</span>
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Activity & Heart Rate Simulation
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: 'Sleep', bpm: 55 },
              { label: 'Resting', bpm: 72 },
              { label: 'Brisk Walk', bpm: 110 },
              { label: 'Sprint', bpm: 165 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setHeartRate(preset.bpm);
                  onWhyEvent?.(
                    preset.bpm >= 140
                      ? `During a ${preset.label.toLowerCase()} (${preset.bpm} BPM), working muscles burn fuel fast — so your heart pumps faster to deliver more fresh oxygen!`
                      : `Switched to ${preset.label} (${preset.bpm} BPM). Your body needs less oxygen right now, so heart rate and breathing relax.`
                  );
                }}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  Math.abs(heartRate - preset.bpm) < 8
                    ? 'border-[#1677E8] bg-[#EAF4FF] text-[#1677E8]'
                    : 'border-slate-200 text-[#102A56] hover:border-[#1677E8]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="hr-slider" className="font-medium text-[#102A56]">
                Simulated Heart Rate
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {heartRate} BPM
              </span>
            </div>
            <input
              id="hr-slider"
              type="range"
              min={45}
              max={190}
              value={heartRate}
              onChange={(e) => setHeartRate(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>
        </div>

        {/* Live Cardiac Pulse Waveform */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Simulated Cardiac Pulse Cadence
          </p>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pulseWaveform} margin={{ top: 5, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="sample" hide />
                <YAxis domain={[-0.6, 1.4]} tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="mv"
                  name="Pulse Amplitude"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
