import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowDownToLine, RotateCcw } from 'lucide-react';
import { createThreeScene } from '../../utils/threeSetup';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

interface PlanetDef {
  id: string;
  name: string;
  g: number;
  color: number;
  skyColor: number;
  accentHex: string;
}

const PLANETS: PlanetDef[] = [
  { id: 'earth', name: 'Earth', g: 9.81, color: 0x2563eb, skyColor: 0x0c1b36, accentHex: '#1677E8' },
  { id: 'moon', name: 'Moon', g: 1.62, color: 0x94a3b8, skyColor: 0x090f1d, accentHex: '#64748B' },
  { id: 'mars', name: 'Mars', g: 3.71, color: 0xc2410c, skyColor: 0x22100d, accentHex: '#EA580C' },
  { id: 'jupiter', name: 'Jupiter', g: 24.79, color: 0xd97706, skyColor: 0x1e150c, accentHex: '#D97706' },
  { id: 'saturn', name: 'Saturn', g: 10.44, color: 0xeab308, skyColor: 0x1c190d, accentHex: '#CA8A04' },
  { id: 'mercury', name: 'Mercury', g: 3.70, color: 0x78716c, skyColor: 0x121316, accentHex: '#78716C' },
];

export const GravityLab: React.FC<LabSimulationProps> = ({
  isRunning,
  onSetRunning,
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [planetId, setPlanetId] = useState('earth');
  const [comparePlanetId, setComparePlanetId] = useState('moon');
  const [dualMode, setDualMode] = useState(false);
  const [massKg, setMassKg] = useState(10);
  const [dropHeightM, setDropHeightM] = useState(30);

  const [dropping, setDropping] = useState(false);
  const [elapsedA, setElapsedA] = useState(0);
  const [elapsedB, setElapsedB] = useState(0);
  const [testedPlanets, setTestedPlanets] = useState<string[]>([]);
  const [testedMasses, setTestedMasses] = useState<number[]>([]);

  const primaryPlanet = PLANETS.find((p) => p.id === planetId) ?? PLANETS[0];
  const secondaryPlanet = PLANETS.find((p) => p.id === comparePlanetId) ?? PLANETS[1];

  const stats = useMemo(() => {
    const weightA = massKg * primaryPlanet.g;
    const fallTimeA = Math.sqrt((2 * dropHeightM) / primaryPlanet.g);
    const impactVelA = primaryPlanet.g * fallTimeA;

    const weightB = massKg * secondaryPlanet.g;
    const fallTimeB = Math.sqrt((2 * dropHeightM) / secondaryPlanet.g);
    const impactVelB = secondaryPlanet.g * fallTimeB;

    return {
      weightA,
      fallTimeA,
      impactVelA,
      weightB,
      fallTimeB,
      impactVelB,
    };
  }, [dropHeightM, massKg, primaryPlanet.g, secondaryPlanet.g]);

  const velocityGraphData = useMemo(() => {
    const maxT = Math.max(stats.fallTimeA, dualMode ? stats.fallTimeB : 0);
    const points = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = (maxT * i) / steps;
      const vA = t <= stats.fallTimeA ? primaryPlanet.g * t : stats.impactVelA;
      const vB = t <= stats.fallTimeB ? secondaryPlanet.g * t : stats.impactVelB;
      points.push({
        t: `${t.toFixed(1)}s`,
        [primaryPlanet.name]: Number(vA.toFixed(1)),
        ...(dualMode ? { [secondaryPlanet.name]: Number(vB.toFixed(1)) } : {}),
      });
    }
    return points;
  }, [dualMode, primaryPlanet, secondaryPlanet, stats]);

  const simRef = useRef({
    dropping,
    isRunning,
    gA: primaryPlanet.g,
    gB: secondaryPlanet.g,
    dualMode,
    heightM: dropHeightM,
    massKg,
    colorA: primaryPlanet.color,
    colorB: secondaryPlanet.color,
    skyColor: primaryPlanet.skyColor,
    fallStartTime: 0,
    resetTrigger: 0,
  });

  useEffect(() => {
    simRef.current.dropping = dropping;
    simRef.current.isRunning = isRunning;
    simRef.current.gA = primaryPlanet.g;
    simRef.current.gB = secondaryPlanet.g;
    simRef.current.dualMode = dualMode;
    simRef.current.heightM = dropHeightM;
    simRef.current.massKg = massKg;
    simRef.current.colorA = primaryPlanet.color;
    simRef.current.colorB = secondaryPlanet.color;
    simRef.current.skyColor = primaryPlanet.skyColor;
  }, [dropping, isRunning, primaryPlanet, secondaryPlanet, dualMode, dropHeightM, massKg]);

  useEffect(() => {
    if (resetSignal > 0) {
      setDropping(false);
      setElapsedA(0);
      setElapsedB(0);
      simRef.current.resetTrigger += 1;
    }
  }, [resetSignal]);

  useEffect(() => {
    if (testedPlanets.includes('earth') && testedPlanets.includes('moon')) {
      onReportStepComplete(0);
    }
    if (testedMasses.length >= 2) {
      onReportStepComplete(1);
    }
    if (dualMode && dropping) {
      onReportStepComplete(2);
    }

    onUpdateLatestSummary(
      `${primaryPlanet.name} (g=${primaryPlanet.g} m/s²): Mass ${massKg} kg -> Weight ${stats.weightA.toFixed(1)} N, Fall Time (${dropHeightM} m) = ${stats.fallTimeA.toFixed(2)} s`
    );

    onEnvStateChange?.({
      planetId: primaryPlanet.id,
      planetName: primaryPlanet.name,
    });
  }, [
    dropHeightM,
    dropping,
    dualMode,
    massKg,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    primaryPlanet,
    stats,
    testedMasses.length,
    testedPlanets,
  ]);

  // Three.js 3D Drop Rig
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeScene(container, {
      backgroundColor: 0x0c1b36,
      fov: 42,
    });
    const { renderer, scene, camera, isSoftwareGl, afterDraw, dispose } = ctx;

    camera.position.set(0, 4.6, 11.5);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.target.set(0, 3.2, 0);
    controls.minDistance = 6;
    controls.maxDistance = 18;

    // Platform Floor
    const floorGeo = new THREE.CylinderGeometry(5.5, 5.8, 0.4, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.75,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.2;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    // Impact Landing Pads
    const padMat = new THREE.MeshStandardMaterial({
      color: 0x36b8ff,
      emissive: 0x1677e8,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.6,
    });
    const padA = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.14, 28), padMat);
    padA.position.set(0, 0.07, 0);
    scene.add(padA);

    const padB = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.14, 28), padMat);
    padB.position.set(1.8, 0.07, 0);
    padB.visible = false;
    scene.add(padB);

    // Vertical Calibrated Drop Tower Mast
    const mastGroup = new THREE.Group();
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 });
    const postLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.2, 12), railMat);
    postLeft.position.set(-1.3, 3.6, -0.4);
    mastGroup.add(postLeft);

    const crossArm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.3), railMat);
    crossArm.position.set(0.2, 7.1, -0.2);
    mastGroup.add(crossArm);

    for (let y = 1; y <= 6; y++) {
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.05, 0.05), padMat);
      tick.position.set(-1.1, y, -0.4);
      mastGroup.add(tick);
    }
    scene.add(mastGroup);

    // Composite 3D Test Sphere Group A
    const createPayload = (colorHex: number) => {
      const grp = new THREE.Group();
      const sphereMat = new THREE.MeshPhysicalMaterial({
        color: colorHex,
        metalness: 0.45,
        roughness: 0.25,
        clearcoat: 0.8,
      });
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 28), sphereMat);
      core.castShadow = !isSoftwareGl;
      grp.add(core);

      const collarMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.85,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.05, 12, 32), collarMat);
      ring.rotation.x = Math.PI / 2;
      grp.add(ring);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.14, 16), collarMat);
      cap.position.y = 0.42;
      grp.add(cap);

      return { grp, sphereMat };
    };

    const payloadA = createPayload(0x2563eb);
    payloadA.grp.position.set(0, 6.4, 0);
    scene.add(payloadA.grp);

    const payloadB = createPayload(0x94a3b8);
    payloadB.grp.position.set(1.8, 6.4, 0);
    payloadB.grp.visible = false;
    scene.add(payloadB.grp);

    const TOP_Y = 6.4;
    const FLOOR_Y = 0.56;
    let tA = 0;
    let tB = 0;
    let lastReset = 0;
    const clock = new THREE.Clock();
    let frameId = 0;

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const s = simRef.current;

      (scene.background as THREE.Color).setHex(s.skyColor);
      payloadA.sphereMat.color.setHex(s.colorA);
      payloadB.sphereMat.color.setHex(s.colorB);

      const scaleFactor = 0.72 + (s.massKg / 50) * 0.6;
      payloadA.grp.scale.setScalar(scaleFactor);
      payloadB.grp.scale.setScalar(scaleFactor);

      if (s.dualMode) {
        payloadA.grp.position.x = -0.9;
        padA.position.x = -0.9;
        payloadB.grp.visible = true;
        padB.visible = true;
        payloadB.grp.position.x = 1.1;
        padB.position.x = 1.1;
      } else {
        payloadA.grp.position.x = 0;
        padA.position.x = 0;
        payloadB.grp.visible = false;
        padB.visible = false;
      }

      if (s.resetTrigger !== lastReset) {
        lastReset = s.resetTrigger;
        tA = 0;
        tB = 0;
        payloadA.grp.position.y = TOP_Y;
        payloadB.grp.position.y = TOP_Y;
      }

      if (s.dropping && s.isRunning) {
        const totalTimeA = Math.sqrt((2 * s.heightM) / s.gA);
        const totalTimeB = Math.sqrt((2 * s.heightM) / s.gB);

        if (tA < totalTimeA) {
          tA = Math.min(totalTimeA, tA + dt);
          setElapsedA(tA);
        }
        if (s.dualMode && tB < totalTimeB) {
          tB = Math.min(totalTimeB, tB + dt);
          setElapsedB(tB);
        }

        const fracA = Math.min(1, (0.5 * s.gA * tA * tA) / s.heightM);
        const fracB = Math.min(1, (0.5 * s.gB * tB * tB) / s.heightM);

        payloadA.grp.position.y = THREE.MathUtils.lerp(TOP_Y, FLOOR_Y, fracA);
        payloadB.grp.position.y = THREE.MathUtils.lerp(TOP_Y, FLOOR_Y, fracB);
      } else if (!s.dropping) {
        tA = 0;
        tB = 0;
        payloadA.grp.position.y = TOP_Y;
        payloadB.grp.position.y = TOP_Y;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) frameId = afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      dispose();
    };
  }, []);

  const handleDrop = () => {
    soundEngine.playClick();
    setElapsedA(0);
    setElapsedB(0);
    simRef.current.resetTrigger += 1;
    setDropping(true);
    onSetRunning(true);
    setTestedPlanets((prev) => Array.from(new Set([...prev, planetId])));
    setTestedMasses((prev) => Array.from(new Set([...prev, massKg])));
    onWhyEvent?.(
      dualMode
        ? `Racing ${primaryPlanet.name} (${primaryPlanet.g} m/s²) against ${secondaryPlanet.name} (${secondaryPlanet.g} m/s²)! The world with stronger gravity pulls its ball down much faster.`
        : `Dropped ${massKg} kg on ${primaryPlanet.name}! In an airless tower, changing mass changes weight (${stats.weightA.toFixed(1)} N) — but NOT fall time (${stats.fallTimeA.toFixed(2)} s).`
    );
  };

  const handleReset = () => {
    soundEngine.playClick();
    setDropping(false);
    setElapsedA(0);
    setElapsedB(0);
    simRef.current.resetTrigger += 1;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* 3D Drop Tower Viewport */}
      <div className="xl:col-span-7 flex flex-col bg-[#0C1B36] rounded-2xl border border-[#1E355E] overflow-hidden min-h-[440px]">
        <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">3D VACUUM DROP CHAMBER</p>
            <p className="font-display font-bold text-sm">
              {primaryPlanet.name} (g = {primaryPlanet.g} m/s²)
              {dualMode ? ` vs. ${secondaryPlanet.name} (g = ${secondaryPlanet.g} m/s²)` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDrop}
              className="px-4 py-2 rounded-lg bg-[#1677E8] hover:bg-[#36B8FF] hover:text-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Drop Object</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div ref={mountRef} className="flex-1 w-full min-h-[360px] cursor-grab active:cursor-grabbing" />

        <div className="px-4 py-2 bg-black/25 text-[11px] font-mono text-slate-300 flex flex-wrap items-center justify-between gap-2 tabular-nums">
          <span>
            {primaryPlanet.name} Timer: {elapsedA.toFixed(2)}s / {stats.fallTimeA.toFixed(2)}s
          </span>
          {dualMode && (
            <span>
              {secondaryPlanet.name} Timer: {elapsedB.toFixed(2)}s / {stats.fallTimeB.toFixed(2)}s
            </span>
          )}
        </div>
      </div>

      {/* Right Panel: Planet Selector, Weight Calculator & Velocity Chart */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Select Celestial Body
            </p>
            <button
              type="button"
              onClick={() => {
                setDualMode((d) => !d);
                handleReset();
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                dualMode
                  ? 'bg-[#1677E8] text-white'
                  : 'bg-[#EAF4FF] text-[#102A56] hover:bg-[#DCEBFF]'
              }`}
            >
              {dualMode ? 'Dual Comparison: ON' : 'Compare 2 Planets'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {PLANETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPlanetId(p.id);
                  handleReset();
                  onWhyEvent?.(
                    `Switched to ${p.name} (${p.g} m/s²). A ${massKg} kg ball weighs ${(massKg * p.g).toFixed(1)} N here — ${
                      p.g > 9.81 ? 'stronger' : p.g < 9.81 ? 'gentler' : 'the same'
                    } pull compared to Earth!`
                  );
                }}
                className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  planetId === p.id
                    ? 'border-[#1677E8] bg-[#EAF4FF]'
                    : 'border-slate-200 hover:border-[#1677E8]'
                }`}
              >
                <p className="text-xs font-bold text-[#102A56]">{p.name}</p>
                <p className="text-[11px] font-mono text-slate-600 tabular-nums">{p.g} m/s²</p>
              </button>
            ))}
          </div>

          {dualMode && (
            <div className="mt-3 pt-3 border-t border-slate-100">
              <label htmlFor="compare-planet" className="block text-xs font-medium text-slate-600 mb-1">
                Comparison Planet (Right Track)
              </label>
              <select
                id="compare-planet"
                value={comparePlanetId}
                onChange={(e) => {
                  setComparePlanetId(e.target.value);
                  handleReset();
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#102A56] bg-white"
              >
                {PLANETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.g} m/s²)
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Sliders & Weight Calculator */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="grav-mass" className="font-medium text-[#102A56]">
                Object Mass (m) — Constant Everywhere
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {massKg} kg
              </span>
            </div>
            <input
              id="grav-mass"
              type="range"
              min={1}
              max={50}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="grav-height" className="font-medium text-[#102A56]">
                Drop Tower Height (h)
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {dropHeightM} m
              </span>
            </div>
            <input
              id="grav-height"
              type="range"
              min={5}
              max={100}
              step={5}
              value={dropHeightM}
              onChange={(e) => {
                setDropHeightM(Number(e.target.value));
                handleReset();
              }}
              className="w-full vs-slider"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
            <div className="p-2.5 rounded-xl bg-[#F4F7FB]">
              <p className="text-[11px] text-slate-500">Weight (W=m·g)</p>
              <p className="font-mono text-base font-bold text-[#1677E8] tabular-nums">
                {stats.weightA.toFixed(1)} N
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F4F7FB]">
              <p className="text-[11px] text-slate-500">Fall Time</p>
              <p className="font-mono text-base font-bold text-[#102A56] tabular-nums">
                {stats.fallTimeA.toFixed(2)} s
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F4F7FB]">
              <p className="text-[11px] text-slate-500">Impact Speed</p>
              <p className="font-mono text-base font-bold text-[#102A56] tabular-nums">
                {stats.impactVelA.toFixed(1)} m/s
              </p>
            </div>
          </div>
        </div>

        {/* Live Velocity-Time Graph */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Free-Fall Velocity Profile (m/s vs. s)
          </p>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityGraphData} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="t" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line
                  type="monotone"
                  dataKey={primaryPlanet.name}
                  stroke={primaryPlanet.accentHex}
                  strokeWidth={2.5}
                  dot={false}
                />
                {dualMode && (
                  <Line
                    type="monotone"
                    dataKey={secondaryPlanet.name}
                    stroke="#8067E8"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
