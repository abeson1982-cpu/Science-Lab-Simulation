import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Play, RotateCcw } from 'lucide-react';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

type SurfaceId = 'ice' | 'steel' | 'wood' | 'concrete';

const SURFACES: { id: SurfaceId; name: string; mu: number; color: string }[] = [
  { id: 'ice', name: 'Wet Ice', mu: 0.03, color: '#BAE6FD' },
  { id: 'steel', name: 'Polished Steel', mu: 0.15, color: '#CBD5E1' },
  { id: 'wood', name: 'Dry Wood', mu: 0.35, color: '#D97706' },
  { id: 'concrete', name: 'Rubber on Concrete', mu: 0.75, color: '#64748B' },
];

export const ForcesMotionLab: React.FC<LabSimulationProps> = ({
  isRunning,
  onSetRunning,
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const [massKg, setMassKg] = useState(5);
  const [angleDeg, setAngleDeg] = useState(15);
  const [surfaceId, setSurfaceId] = useState<SurfaceId>('wood');
  const [appliedForceN, setAppliedForceN] = useState(0);

  const [simActive, setSimActive] = useState(false);
  const [motion, setMotion] = useState({
    timeS: 0,
    distanceM: 0,
    velocityMs: 0,
  });
  const [series, setSeries] = useState<{ t: string; d: number; v: number; a: number }[]>([
    { t: '0.0s', d: 0, v: 0, a: 0 },
  ]);

  const surface = SURFACES.find((s) => s.id === surfaceId) ?? SURFACES[2];

  const physics = useMemo(() => {
    const g = 9.81;
    const rad = (angleDeg * Math.PI) / 180;
    const gravityParallel = massKg * g * Math.sin(rad);
    const normalForce = massKg * g * Math.cos(rad);
    const maxFriction = surface.mu * normalForce;
    const drivingForce = appliedForceN + gravityParallel;

    let netForce = 0;
    let frictionForce = 0;
    if (drivingForce > maxFriction) {
      frictionForce = maxFriction;
      netForce = drivingForce - frictionForce;
    } else {
      frictionForce = drivingForce;
      netForce = 0;
    }

    const accelMs2 = netForce / massKg;

    return {
      gravityParallel,
      normalForce,
      maxFriction,
      frictionForce,
      netForce,
      accelMs2,
      isStatic: netForce <= 0.001,
    };
  }, [angleDeg, appliedForceN, massKg, surface.mu]);

  const animRef = useRef({
    t: 0,
    d: 0,
    v: 0,
    lastSample: 0,
  });

  const handleReset = () => {
    soundEngine.playClick();
    setSimActive(false);
    animRef.current = { t: 0, d: 0, v: 0, lastSample: 0 };
    setMotion({ timeS: 0, distanceM: 0, velocityMs: 0 });
    setSeries([{ t: '0.0s', d: 0, v: 0, a: Number(physics.accelMs2.toFixed(2)) }]);
  };

  useEffect(() => {
    if (resetSignal > 0) handleReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  // Physics loop
  useEffect(() => {
    if (!simActive || !isRunning) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const s = animRef.current;
      if (s.d < 20) {
        s.t += dt;
        s.v += physics.accelMs2 * dt;
        s.d = Math.min(20, s.d + s.v * dt);

        setMotion({ timeS: s.t, distanceM: s.d, velocityMs: s.v });

        if (s.t - s.lastSample >= 0.25) {
          s.lastSample = s.t;
          setSeries((prev) => [
            ...prev.slice(-20),
            {
              t: `${s.t.toFixed(1)}s`,
              d: Number(s.d.toFixed(2)),
              v: Number(s.v.toFixed(2)),
              a: Number(physics.accelMs2.toFixed(2)),
            },
          ]);
        }
      }
      if (s.d < 20) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isRunning, physics.accelMs2, simActive]);

  useEffect(() => {
    if (angleDeg === 0 && appliedForceN > physics.maxFriction) {
      onReportStepComplete(0);
    }
    if (surfaceId === 'ice' && angleDeg >= 20 && simActive) {
      onReportStepComplete(1);
    }
    if ((surfaceId === 'concrete' || surfaceId === 'steel') && angleDeg >= 15) {
      onReportStepComplete(2);
    }
    onUpdateLatestSummary(
      `Mass: ${massKg} kg | Angle: ${angleDeg}° | Surface: ${surface.name} (μ=${surface.mu}) | Net Force: ${physics.netForce.toFixed(1)} N | Accel: ${physics.accelMs2.toFixed(2)} m/s²`
    );

    onEnvStateChange?.({
      accelMs2: physics.accelMs2,
      isMoving: simActive && !physics.isStatic,
    });
  }, [
    angleDeg,
    appliedForceN,
    massKg,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    physics.accelMs2,
    physics.isStatic,
    physics.maxFriction,
    physics.netForce,
    simActive,
    surface.mu,
    surface.name,
    surfaceId,
  ]);

  const handleRelease = () => {
    soundEngine.playClick();
    animRef.current = { t: 0, d: 0, v: 0, lastSample: 0 };
    setMotion({ timeS: 0, distanceM: 0, velocityMs: 0 });
    setSeries([{ t: '0.0s', d: 0, v: 0, a: Number(physics.accelMs2.toFixed(2)) }]);
    setSimActive(true);
    onSetRunning(true);
    onWhyEvent?.(
      physics.isStatic
        ? `Friction (${physics.maxFriction.toFixed(0)} N max grip) is stronger than the downhill pull right now, so the block stays completely still! Try tilting steeper, pushing harder, or picking Ice.`
        : `Leftover Net Force (${physics.netForce.toFixed(1)} N) beat friction! The block accelerates smoothly at ${physics.accelMs2.toFixed(2)} m/s².`
    );
  };

  // Ramp coordinates for SVG (pivot at right-bottom (490, 250))
  const trackLenPx = 380;
  const rad = (angleDeg * Math.PI) / 180;
  const startX = 490 - Math.cos(rad) * trackLenPx;
  const startY = 250 - Math.sin(rad) * trackLenPx;
  const blockProgress = motion.distanceM / 20;
  const blockX = startX + (490 - startX) * blockProgress;
  const blockY = startY + (250 - startY) * blockProgress;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Interactive Inclined Plane & Force Vector Stage */}
      <div className="xl:col-span-7 bg-[#0C1B36] rounded-2xl border border-[#1E355E] p-5 flex flex-col justify-between text-white min-h-[460px]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">INCLINED PLANE & FRICTION TRACK</p>
            <p className="font-display font-bold text-sm">
              {physics.isStatic
                ? 'Static Equilibrium — Friction Holds Block'
                : `Accelerating Down/Along Track (${physics.accelMs2.toFixed(2)} m/s²)`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRelease}
              className="px-4 py-2 rounded-lg bg-[#1677E8] hover:bg-[#36B8FF] hover:text-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Release Block</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* SVG Inclined Track + Live Free-Body Vectors */}
        <div className="my-3 bg-[#071124] rounded-xl border border-white/10 p-2">
          <svg viewBox="0 0 560 300" className="w-full h-auto select-none">
            {/* Baseline ground */}
            <line x1="40" y1="250" x2="520" y2="250" stroke="#334155" strokeWidth="3" />

            {/* Wedge support */}
            <polygon
              points={`${startX},${startY} 490,250 ${startX},250`}
              fill="#1E293B"
              fillOpacity="0.85"
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Surface Strip */}
            <line
              x1={startX}
              y1={startY}
              x2="490"
              y2="250"
              stroke={surface.color}
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* End Bumper */}
            <rect x="490" y="232" width="10" height="22" rx="2" fill="#EF4444" />

            {/* Sliding Block + Force Arrows */}
            <g transform={`translate(${blockX}, ${blockY}) rotate(${angleDeg})`}>
              <rect x="-24" y="-38" width="48" height="34" rx="5" fill="#1677E8" stroke="#EAF4FF" strokeWidth="2" />
              <text x="0" y="-17" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                {massKg}kg
              </text>

              {/* Friction Vector (Opposing) */}
              {physics.frictionForce > 0.5 && (
                <g>
                  <line
                    x1="-24"
                    y1="-20"
                    x2={-24 - Math.min(55, physics.frictionForce * 0.6)}
                    y2="-20"
                    stroke="#F59E0B"
                    strokeWidth="3"
                  />
                  <text x="-52" y="-26" fill="#FBBF24" fontSize="9" fontFamily="monospace">
                    f={physics.frictionForce.toFixed(0)}N
                  </text>
                </g>
              )}

              {/* Net Force Vector (Forward) */}
              {physics.netForce > 0.5 && (
                <g>
                  <line
                    x1="24"
                    y1="-20"
                    x2={24 + Math.min(70, physics.netForce * 0.6)}
                    y2="-20"
                    stroke="#10B981"
                    strokeWidth="3.5"
                  />
                  <text x="45" y="-26" fill="#34D399" fontSize="9" fontFamily="monospace">
                    Fnet={physics.netForce.toFixed(0)}N
                  </text>
                </g>
              )}
            </g>

            <text x="54" y="278" fill="#94A3B8" fontSize="11" fontFamily="monospace">
              Surface: {surface.name} (μ = {surface.mu}) | Angle: {angleDeg}° | Track: 20.0 m
            </text>
          </svg>
        </div>

        {/* Live Telemetry Readout */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2.5 rounded-xl bg-white/10">
            <p className="text-[11px] text-slate-300">Distance</p>
            <p className="font-mono text-lg font-bold text-[#36B8FF] tabular-nums">
              {motion.distanceM.toFixed(2)} m
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10">
            <p className="text-[11px] text-slate-300">Velocity</p>
            <p className="font-mono text-lg font-bold text-white tabular-nums">
              {motion.velocityMs.toFixed(2)} m/s
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10">
            <p className="text-[11px] text-slate-300">Acceleration</p>
            <p className="font-mono text-lg font-bold text-emerald-400 tabular-nums">
              {physics.accelMs2.toFixed(2)} m/s²
            </p>
          </div>
        </div>
      </div>

      {/* Right Control & Kinematic Graphs */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3.5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Force & Surface Parameters
          </p>

          <div className="grid grid-cols-2 gap-2">
            {SURFACES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSurfaceId(s.id);
                  onWhyEvent?.(
                    `Switched surface to ${s.name} (grip μ = ${s.mu}). ${
                      s.mu <= 0.1
                        ? 'Super slippery — almost nothing slows the block down!'
                        : s.mu >= 0.6
                        ? 'Very grippy — friction holds on tightly!'
                        : 'Medium grip — great for comparing steeper vs. flatter slopes.'
                    }`
                  );
                }}
                className={`p-2 rounded-xl border text-left cursor-pointer transition-colors ${
                  surfaceId === s.id
                    ? 'border-[#1677E8] bg-[#EAF4FF]'
                    : 'border-slate-200 hover:border-[#1677E8]'
                }`}
              >
                <p className="text-xs font-bold text-[#102A56]">{s.name}</p>
                <p className="text-[11px] font-mono text-slate-600 tabular-nums">μ = {s.mu}</p>
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="fm-mass" className="font-medium text-[#102A56]">
                Block Mass (m)
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">{massKg} kg</span>
            </div>
            <input
              id="fm-mass"
              type="range"
              min={1}
              max={25}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="fm-angle" className="font-medium text-[#102A56]">
                Ramp Angle (θ)
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">{angleDeg}°</span>
            </div>
            <input
              id="fm-angle"
              type="range"
              min={0}
              max={45}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="fm-force" className="font-medium text-[#102A56]">
                Applied Push Force
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {appliedForceN} N
              </span>
            </div>
            <input
              id="fm-force"
              type="range"
              min={0}
              max={200}
              step={5}
              value={appliedForceN}
              onChange={(e) => setAppliedForceN(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>
        </div>

        {/* Multi-Graph: Distance, Velocity, Acceleration vs Time */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Kinematics: Distance (m), Velocity (m/s) & Accel (m/s²)
          </p>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="t" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Line type="monotone" dataKey="d" name="Distance (m)" stroke="#1677E8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="v" name="Velocity (m/s)" stroke="#8067E8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="a" name="Accel (m/s²)" stroke="#10B981" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
