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
import { Lightbulb, Power, RotateCcw, Zap } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

type Topology = 'series' | 'parallel';
type SlotComponent = 'bulb' | 'resistor' | 'wire' | 'open';

export const CircuitLab: React.FC<LabSimulationProps> = ({
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const { recordChallengeCompletion } = useProgress();

  const [topology, setTopology] = useState<Topology>('series');
  const [batteryCount, setBatteryCount] = useState(2); // 1 cell = 1.5V, or preset 9V
  const [voltageV, setVoltageV] = useState(9.0);
  const [switchClosed, setSwitchClosed] = useState(true);
  const [slotA, setSlotA] = useState<SlotComponent>('bulb');
  const [slotB, setSlotB] = useState<SlotComponent>('resistor');
  const [resistorOhms, setResistorOhms] = useState(10);
  const [bulbOhms] = useState(20);

  const handleReset = () => {
    soundEngine.playClick();
    setTopology('series');
    setBatteryCount(2);
    setVoltageV(9.0);
    setSwitchClosed(true);
    setSlotA('bulb');
    setSlotB('resistor');
    setResistorOhms(10);
  };

  useEffect(() => {
    if (resetSignal > 0) handleReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  const circuit = useMemo(() => {
    const getR = (comp: SlotComponent): number | null => {
      if (comp === 'bulb') return bulbOhms;
      if (comp === 'resistor') return resistorOhms;
      if (comp === 'wire') return 0.001; // negligible wire resistance
      return null; // open circuit
    };

    const rA = getR(slotA);
    const rB = getR(slotB);

    if (!switchClosed) {
      return {
        closed: false,
        shortCircuit: false,
        totalR: Infinity,
        totalI: 0,
        iA: 0,
        iB: 0,
        powerA: 0,
        powerB: 0,
        brightnessA: 0,
        brightnessB: 0,
      };
    }

    if (topology === 'series') {
      if (rA === null || rB === null) {
        return {
          closed: false,
          shortCircuit: false,
          totalR: Infinity,
          totalI: 0,
          iA: 0,
          iB: 0,
          powerA: 0,
          powerB: 0,
          brightnessA: 0,
          brightnessB: 0,
        };
      }
      const totalR = rA + rB;
      if (totalR < 0.5) {
        return {
          closed: true,
          shortCircuit: true,
          totalR: 0.01,
          totalI: 99,
          iA: 99,
          iB: 99,
          powerA: 0,
          powerB: 0,
          brightnessA: 0,
          brightnessB: 0,
        };
      }
      const totalI = voltageV / totalR;
      const powerA = slotA === 'bulb' ? totalI * totalI * bulbOhms : 0;
      const powerB = slotB === 'bulb' ? totalI * totalI * bulbOhms : 0;
      return {
        closed: true,
        shortCircuit: false,
        totalR,
        totalI,
        iA: totalI,
        iB: totalI,
        powerA,
        powerB,
        brightnessA: Math.min(1, powerA / 4.5),
        brightnessB: Math.min(1, powerB / 4.5),
      };
    } else {
      // Parallel
      const validA = rA !== null;
      const validB = rB !== null;
      if (!validA && !validB) {
        return {
          closed: false,
          shortCircuit: false,
          totalR: Infinity,
          totalI: 0,
          iA: 0,
          iB: 0,
          powerA: 0,
          powerB: 0,
          brightnessA: 0,
          brightnessB: 0,
        };
      }
      if ((validA && rA! < 0.5) || (validB && rB! < 0.5)) {
        return {
          closed: true,
          shortCircuit: true,
          totalR: 0.01,
          totalI: 99,
          iA: 99,
          iB: 99,
          powerA: 0,
          powerB: 0,
          brightnessA: 0,
          brightnessB: 0,
        };
      }
      const invR = (validA ? 1 / rA! : 0) + (validB ? 1 / rB! : 0);
      const totalR = 1 / invR;
      const iA = validA ? voltageV / rA! : 0;
      const iB = validB ? voltageV / rB! : 0;
      const totalI = iA + iB;
      const powerA = slotA === 'bulb' ? iA * iA * bulbOhms : 0;
      const powerB = slotB === 'bulb' ? iB * iB * bulbOhms : 0;
      return {
        closed: true,
        shortCircuit: false,
        totalR,
        totalI,
        iA,
        iB,
        powerA,
        powerB,
        brightnessA: Math.min(1, powerA / 4.5),
        brightnessB: Math.min(1, powerB / 4.5),
      };
    }
  }, [bulbOhms, resistorOhms, slotA, slotB, switchClosed, topology, voltageV]);

  const ohmsCurve = useMemo(() => {
    return [10, 20, 30, 40, 60, 80, 100, 120].map((r) => ({
      r: `${r}Ω`,
      current: Number((voltageV / r).toFixed(2)),
    }));
  }, [voltageV]);

  useEffect(() => {
    if (circuit.closed && !circuit.shortCircuit && (slotA === 'bulb' || slotB === 'bulb')) {
      onReportStepComplete(0);
    }
    if (circuit.closed && resistorOhms !== 10) {
      onReportStepComplete(1);
    }
    if (topology === 'parallel' && slotA === 'bulb' && slotB === 'bulb' && circuit.closed) {
      onReportStepComplete(2);
    }

    if (
      circuit.closed &&
      !circuit.shortCircuit &&
      Math.abs(voltageV - 9) < 0.2 &&
      Math.abs(circuit.totalI - 0.3) <= 0.02
    ) {
      recordChallengeCompletion(
        'master-circuit',
        50,
        'Circuit tuned to exactly 0.30 A at 9.0 V!'
      );
    }

    onUpdateLatestSummary(
      `Topology: ${topology.toUpperCase()} | V = ${voltageV.toFixed(1)} V | R_eq = ${
        Number.isFinite(circuit.totalR) ? circuit.totalR.toFixed(1) + ' Ω' : 'Open'
      } | I_total = ${circuit.totalI.toFixed(2)} A`
    );

    onEnvStateChange?.({
      currentA: circuit.shortCircuit ? 5 : circuit.totalI,
      voltageV,
      switchClosed,
    });
  }, [
    circuit,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    recordChallengeCompletion,
    resistorOhms,
    slotA,
    slotB,
    switchClosed,
    topology,
    voltageV,
  ]);

  const applyPreset = (preset: 'basic' | 'series2' | 'parallel2') => {
    soundEngine.playClick();
    setSwitchClosed(true);
    if (preset === 'basic') {
      setTopology('series');
      setSlotA('bulb');
      setSlotB('resistor');
      setVoltageV(9);
      setResistorOhms(10);
    } else if (preset === 'series2') {
      setTopology('series');
      setSlotA('bulb');
      setSlotB('bulb');
      setVoltageV(9);
    } else {
      setTopology('parallel');
      setSlotA('bulb');
      setSlotB('bulb');
      setVoltageV(9);
      onWhyEvent?.('Parallel 2-Bulb loaded! Each bulb gets its own direct lane to the 9 V battery, so both shine at full brightness.');
      return;
    }
    if (preset === 'series2') {
      onWhyEvent?.('Series 2-Bulb loaded! Both bulbs share one single path, so each only gets half the voltage and looks dimmer.');
    } else {
      onWhyEvent?.('Basic loop loaded! Adjust Voltage or Resistance to watch Ohm’s Law (V = I × R) change the flow.');
    }
  };

  const flowDuration = circuit.closed && !circuit.shortCircuit && circuit.totalI > 0
    ? Math.max(0.45, 2.2 / Math.max(0.15, circuit.totalI))
    : 0;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Interactive Circuit Board Canvas */}
      <div className="xl:col-span-7 bg-[#0B1933] rounded-2xl border border-[#1E355E] p-5 flex flex-col justify-between text-white min-h-[460px]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">LIVE CIRCUIT WORKBENCH</p>
            <p className="font-display font-bold text-sm">
              {circuit.shortCircuit
                ? 'Short Circuit Warning — Add Load Resistance!'
                : circuit.closed
                ? `${topology === 'series' ? 'Series' : 'Parallel'} Circuit Active · ${circuit.totalI.toFixed(2)} A`
                : 'Circuit Open — Close Switch to Flow'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset('basic')}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
            >
              Basic Loop
            </button>
            <button
              type="button"
              onClick={() => applyPreset('series2')}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
            >
              Series 2-Bulb
            </button>
            <button
              type="button"
              onClick={() => applyPreset('parallel2')}
              className="px-2.5 py-1.5 rounded-lg bg-[#1677E8] hover:bg-[#36B8FF] hover:text-[#102A56] text-[11px] font-semibold cursor-pointer"
            >
              Parallel 2-Bulb
            </button>
          </div>
        </div>

        {/* Interactive SVG Circuit Schematic */}
        <div className="my-4 bg-[#071124] rounded-xl border border-white/10 p-3 flex items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 600 320" className="w-full max-w-[580px] h-auto select-none">
            <defs>
              <radialGradient id="bulbGlowA" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity={circuit.brightnessA * 0.9} />
                <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="bulbGlowB" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity={circuit.brightnessB * 0.9} />
                <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Main Outer Bus Wires */}
            {topology === 'series' ? (
              <>
                <rect
                  x="90"
                  y="65"
                  width="420"
                  height="190"
                  rx="16"
                  fill="none"
                  stroke={circuit.closed && !circuit.shortCircuit ? '#36B8FF' : '#475569'}
                  strokeWidth="5"
                />
                {circuit.closed && !circuit.shortCircuit && flowDuration > 0 && (
                  <rect
                    x="90"
                    y="65"
                    width="420"
                    height="190"
                    rx="16"
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="4"
                    strokeDasharray="6 22"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-28"
                      dur={`${flowDuration}s`}
                      repeatCount="indefinite"
                    />
                  </rect>
                )}
              </>
            ) : (
              <>
                {/* Parallel Left Rail + Two Branches */}
                <path
                  d="M 90 65 H 510 V 255 H 90 Z M 300 65 V 255"
                  fill="none"
                  stroke={circuit.closed && !circuit.shortCircuit ? '#36B8FF' : '#475569'}
                  strokeWidth="5"
                />
                {circuit.closed && !circuit.shortCircuit && flowDuration > 0 && (
                  <path
                    d="M 90 65 H 510 V 255 H 90 Z"
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="4"
                    strokeDasharray="6 22"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-28"
                      dur={`${flowDuration}s`}
                      repeatCount="indefinite"
                    />
                  </path>
                )}
              </>
            )}

            {/* Battery Power Pack (Left side) */}
            <g transform="translate(55, 125)">
              <rect width="70" height="70" rx="10" fill="#1E293B" stroke="#36B8FF" strokeWidth="2" />
              <text x="35" y="28" textAnchor="middle" fill="#36B8FF" fontSize="11" fontFamily="monospace">
                DC CELL
              </text>
              <text x="35" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
                {voltageV.toFixed(1)}V
              </text>
            </g>

            {/* Interactive Toggle Switch (Top Center) */}
            <g
              transform="translate(175, 42)"
              onClick={() => {
                soundEngine.playClick();
                setSwitchClosed((s) => !s);
              }}
              className="cursor-pointer"
            >
              <rect width="92" height="44" rx="10" fill="#102A56" stroke={switchClosed ? '#10B981' : '#F59E0B'} strokeWidth="2" />
              <circle cx="20" cy="22" r="4" fill="#E2E8F0" />
              <circle cx="72" cy="22" r="4" fill="#E2E8F0" />
              <line
                x1="20"
                y1="22"
                x2="70"
                y2={switchClosed ? 22 : 8}
                stroke={switchClosed ? '#10B981' : '#F59E0B'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <text x="46" y="39" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                {switchClosed ? 'CLOSED' : 'OPEN'}
              </text>
            </g>

            {/* Ammeter Readout (Bottom Center) */}
            <g transform="translate(175, 232)">
              <rect width="105" height="44" rx="10" fill="#0F172A" stroke="#8067E8" strokeWidth="2" />
              <text x="52" y="17" textAnchor="middle" fill="#C4B5FD" fontSize="9" fontFamily="monospace">
                AMMETER
              </text>
              <text x="52" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">
                {circuit.shortCircuit ? 'MAX!' : `${circuit.totalI.toFixed(2)} A`}
              </text>
            </g>

            {/* Component Slot A */}
            <g transform={topology === 'series' ? 'translate(355, 36)' : 'translate(260, 128)'}>
              {slotA === 'bulb' && (
                <>
                  <circle cx="40" cy="29" r="46" fill="url(#bulbGlowA)" />
                  <circle
                    cx="40"
                    cy="29"
                    r="22"
                    fill={circuit.brightnessA > 0.05 ? '#FEF08A' : '#1E293B'}
                    stroke="#FACC15"
                    strokeWidth="2.5"
                  />
                  <text x="40" y="33" textAnchor="middle" fill={circuit.brightnessA > 0.2 ? '#102A56' : '#E2E8F0'} fontSize="11" fontWeight="bold" fontFamily="monospace">
                    {bulbOhms}Ω
                  </text>
                </>
              )}
              {slotA === 'resistor' && (
                <>
                  <rect width="80" height="42" y="8" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                  <text x="40" y="33" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="monospace">
                    R: {resistorOhms}Ω
                  </text>
                </>
              )}
              {slotA === 'wire' && (
                <rect width="80" height="16" y="21" rx="8" fill="#36B8FF" />
              )}
              {slotA === 'open' && (
                <rect width="80" height="28" y="15" rx="6" fill="#0F172A" stroke="#EF4444" strokeDasharray="4 4" />
              )}
            </g>

            {/* Component Slot B */}
            <g transform="translate(470, 128)">
              {slotB === 'bulb' && (
                <>
                  <circle cx="40" cy="29" r="46" fill="url(#bulbGlowB)" />
                  <circle
                    cx="40"
                    cy="29"
                    r="22"
                    fill={circuit.brightnessB > 0.05 ? '#FEF08A' : '#1E293B'}
                    stroke="#FACC15"
                    strokeWidth="2.5"
                  />
                  <text x="40" y="33" textAnchor="middle" fill={circuit.brightnessB > 0.2 ? '#102A56' : '#E2E8F0'} fontSize="11" fontWeight="bold" fontFamily="monospace">
                    {bulbOhms}Ω
                  </text>
                </>
              )}
              {slotB === 'resistor' && (
                <>
                  <rect width="80" height="42" y="8" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                  <text x="40" y="33" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="monospace">
                    R: {resistorOhms}Ω
                  </text>
                </>
              )}
              {slotB === 'wire' && (
                <rect width="80" height="16" y="21" rx="8" fill="#36B8FF" />
              )}
              {slotB === 'open' && (
                <rect width="80" height="28" y="15" rx="6" fill="#0F172A" stroke="#EF4444" strokeDasharray="4 4" />
              )}
            </g>
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              const next = !switchClosed;
              setSwitchClosed(next);
              onWhyEvent?.(
                next
                  ? 'Switch closed! Now electricity has a complete unbroken loop to flow around the circuit.'
                  : 'Switch opened! Breaking the loop stops electric current immediately.'
              );
            }}
            className={`px-4 py-2 rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              switchClosed ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-[#102A56]'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>{switchClosed ? 'Switch: CLOSED' : 'Switch: OPEN'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Circuit</span>
          </button>
        </div>
      </div>

      {/* Right Control & Multimeter Panel */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Voltage (V)</p>
            <p className="font-mono text-xl font-bold text-[#1677E8] tabular-nums">
              {voltageV.toFixed(1)} V
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Current (I)</p>
            <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums">
              {circuit.shortCircuit ? 'MAX' : `${circuit.totalI.toFixed(2)} A`}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FB]">
            <p className="text-[11px] text-slate-500">Total R</p>
            <p className="font-mono text-xl font-bold text-[#8067E8] tabular-nums">
              {Number.isFinite(circuit.totalR) ? `${circuit.totalR.toFixed(1)} Ω` : '∞'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Circuit Configuration
            </p>
            <div className="flex items-center gap-1 p-1 bg-[#F4F7FB] rounded-lg">
              {(['series', 'parallel'] as Topology[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopology(t)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                    topology === t ? 'bg-[#1677E8] text-white' : 'text-slate-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="slot-a" className="block text-xs font-semibold text-[#102A56] mb-1">
                Component Slot A
              </label>
              <select
                id="slot-a"
                value={slotA}
                onChange={(e) => setSlotA(e.target.value as SlotComponent)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold bg-white"
              >
                <option value="bulb">Light Bulb (20 Ω)</option>
                <option value="resistor">Resistor ({resistorOhms} Ω)</option>
                <option value="wire">Direct Copper Wire</option>
                <option value="open">Empty / Open Gap</option>
              </select>
            </div>
            <div>
              <label htmlFor="slot-b" className="block text-xs font-semibold text-[#102A56] mb-1">
                Component Slot B
              </label>
              <select
                id="slot-b"
                value={slotB}
                onChange={(e) => setSlotB(e.target.value as SlotComponent)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold bg-white"
              >
                <option value="bulb">Light Bulb (20 Ω)</option>
                <option value="resistor">Resistor ({resistorOhms} Ω)</option>
                <option value="wire">Direct Copper Wire</option>
                <option value="open">Empty / Open Gap</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-[#102A56] inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-[#1677E8]" /> Battery Supply ({batteryCount} cells)
              </span>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {voltageV.toFixed(1)} V
              </span>
            </div>
            <input
              type="range"
              min={1.5}
              max={12}
              step={1.5}
              value={voltageV}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVoltageV(v);
                setBatteryCount(Math.round(v / 1.5));
              }}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-[#102A56] inline-flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Variable Resistor Value
              </span>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {resistorOhms} Ω
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={120}
              step={5}
              value={resistorOhms}
              onChange={(e) => setResistorOhms(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>
        </div>

        {/* Live Ohm's Law Curve */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Ohm’s Law Response at {voltageV.toFixed(1)} V (I = V / R)
          </p>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ohmsCurve} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="r" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="current"
                  name="Current (A)"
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
