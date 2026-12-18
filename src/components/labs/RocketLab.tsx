import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Rocket, RotateCcw } from 'lucide-react';
import { createThreeScene } from '../../utils/threeSetup';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

interface Destination {
  id: string;
  name: string;
  targetKm: number;
}

const DESTINATIONS: Destination[] = [
  { id: 'karman', name: 'Kármán Line (100 km)', targetKm: 100 },
  { id: 'suborbital', name: 'Upper Thermosphere (150 km)', targetKm: 150 },
  { id: 'leo', name: 'Low Earth Orbit Altitude (200 km)', targetKm: 200 },
];

export const RocketLab: React.FC<LabSimulationProps> = ({
  isRunning,
  onSetRunning,
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const { recordChallengeCompletion } = useProgress();
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [dryMassKg, setDryMassKg] = useState(2000);
  const [fuelMassKg, setFuelMassKg] = useState(9500);
  const [thrustKn, setThrustKn] = useState(240);
  const [destId, setDestId] = useState('karman');

  const [launched, setLaunched] = useState(false);
  const [telemetry, setTelemetry] = useState({
    altitudeKm: 0,
    velocityMs: 0,
    accelMs2: 0,
    fuelRemainingKg: 9500,
    dragN: 0,
    status: 'On Launch Pad',
  });
  const [chartData, setChartData] = useState<{ t: string; altKm: number; velMs: number }[]>([
    { t: '0s', altKm: 0, velMs: 0 },
  ]);

  const destination = DESTINATIONS.find((d) => d.id === destId) ?? DESTINATIONS[0];

  const initialTwr = useMemo(() => {
    const totalMass = dryMassKg + fuelMassKg;
    return (thrustKn * 1000) / (totalMass * 9.81);
  }, [dryMassKg, fuelMassKg, thrustKn]);

  const simRef = useRef({
    launched,
    isRunning,
    dryMassKg,
    fuelMassKg,
    thrustN: thrustKn * 1000,
    targetKm: destination.targetKm,
    altM: 0,
    velMs: 0,
    fuelLeft: fuelMassKg,
    missionTime: 0,
    lastSampleSec: 0,
  });

  useEffect(() => {
    simRef.current.launched = launched;
    simRef.current.isRunning = isRunning;
    simRef.current.dryMassKg = dryMassKg;
    simRef.current.fuelMassKg = fuelMassKg;
    simRef.current.thrustN = thrustKn * 1000;
    simRef.current.targetKm = destination.targetKm;
    if (!launched) {
      simRef.current.fuelLeft = fuelMassKg;
      setTelemetry((prev) => ({ ...prev, fuelRemainingKg: fuelMassKg }));
    }
  }, [launched, isRunning, dryMassKg, fuelMassKg, thrustKn, destination.targetKm]);

  useEffect(() => {
    if (initialTwr > 1.2) onReportStepComplete(0);
    if (launched && telemetry.altitudeKm >= 100) {
      onReportStepComplete(1);
      recordChallengeCompletion(
        'master-rocket',
        50,
        'Rocket crossed the 100 km Kármán Line!'
      );
    }
    if (launched && telemetry.altitudeKm >= 200) {
      onReportStepComplete(2);
    }
    onUpdateLatestSummary(
      `Target: ${destination.name} | TWR: ${initialTwr.toFixed(2)} | Peak/Current Alt: ${telemetry.altitudeKm.toFixed(1)} km | Velocity: ${telemetry.velocityMs.toFixed(0)} m/s`
    );

    onEnvStateChange?.({
      launched,
      altitudeKm: telemetry.altitudeKm,
      planetId: 'earth',
      planetName: 'Earth',
    });
  }, [
    destination.name,
    initialTwr,
    launched,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    recordChallengeCompletion,
    telemetry.altitudeKm,
    telemetry.velocityMs,
  ]);

  const handleReset = () => {
    soundEngine.playClick();
    setLaunched(false);
    simRef.current.launched = false;
    simRef.current.altM = 0;
    simRef.current.velMs = 0;
    simRef.current.fuelLeft = fuelMassKg;
    simRef.current.missionTime = 0;
    simRef.current.lastSampleSec = 0;
    setTelemetry({
      altitudeKm: 0,
      velocityMs: 0,
      accelMs2: 0,
      fuelRemainingKg: fuelMassKg,
      dragN: 0,
      status: 'On Launch Pad',
    });
    setChartData([{ t: '0s', altKm: 0, velMs: 0 }]);
  };

  useEffect(() => {
    if (resetSignal > 0) handleReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  // Three.js 3D Rocket & Launch Pad
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeScene(container, {
      backgroundColor: 0x102a56,
      fov: 46,
    });
    const { renderer, scene, camera, isSoftwareGl, afterDraw, dispose } = ctx;

    camera.position.set(5.5, 4.2, 11.5);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.target.set(0, 2.5, 0);
    controls.minDistance = 5;
    controls.maxDistance = 24;

    // Concrete Launch Pad
    const padGeo = new THREE.CylinderGeometry(4.8, 5.2, 0.5, 32);
    const padMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.y = -0.25;
    pad.receiveShadow = !isSoftwareGl;
    scene.add(pad);

    // Steel Launch Umbilical Tower
    const towerGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.35 });
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.45, 5.5, 0.45), steelMat);
    mast.position.set(-1.7, 2.75, 0);
    towerGroup.add(mast);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.18), steelMat);
    arm.position.set(-0.9, 3.8, 0);
    towerGroup.add(arm);
    scene.add(towerGroup);

    // Composite 3D Rocket Group (6 parts)
    const rocket = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x1677e8, roughness: 0.35, metalness: 0.2 });
    const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.85 });

    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 3.1, 24), bodyMat);
    fuselage.position.y = 1.95;
    fuselage.castShadow = !isSoftwareGl;
    rocket.add(fuselage);

    const fairing = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 24), accentMat);
    fairing.position.y = 4.02;
    rocket.add(fairing);

    const interstage = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.32, 24), accentMat);
    interstage.position.y = 3.15;
    rocket.add(interstage);

    const engineBell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.45, 20), nozzleMat);
    engineBell.position.y = 0.22;
    rocket.add(engineBell);

    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.44), accentMat);
      const angle = (i * Math.PI) / 2;
      fin.position.set(Math.sin(angle) * 0.52, 0.65, Math.cos(angle) * 0.52);
      fin.rotation.y = angle;
      rocket.add(fin);
    }

    // Dynamic Exhaust Flame Cone
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff8c1a,
      transparent: true,
      opacity: 0.9,
    });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.2, 16), flameMat);
    flame.rotation.x = Math.PI;
    flame.position.y = -1.1;
    flame.visible = false;
    rocket.add(flame);

    const engineLight = new THREE.PointLight(0xff7700, 0, 14);
    engineLight.position.y = -0.6;
    rocket.add(engineLight);

    scene.add(rocket);

    // Background Stars (appear at high altitude)
    const starCount = 160;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 90;
      starPositions[i * 3 + 1] = 10 + Math.random() * 80;
      starPositions[i * 3 + 2] = -25 - Math.random() * 40;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.15 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const clock = new THREE.Clock();
    const skyColorHelper = new THREE.Color();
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
      const elapsed = clock.getElapsedTime();
      const s = simRef.current;

      if (s.launched && s.isRunning) {
        // Time-accelerated physical integration (1 real sec = 4s flight time for responsive play)
        const simDt = dt * 4;
        s.missionTime += simDt;

        // Burn rate proportional to thrust (exhaust velocity ~2800 m/s)
        const burnRateKgPerSec = s.thrustN / 2800;
        const activeThrust = s.fuelLeft > 0 ? s.thrustN : 0;
        if (s.fuelLeft > 0) {
          s.fuelLeft = Math.max(0, s.fuelLeft - burnRateKgPerSec * simDt);
        }

        const totalMass = s.dryMassKg + s.fuelLeft;
        const earthRadius = 6_371_000;
        const gLocal = 9.81 * Math.pow(earthRadius / (earthRadius + Math.max(0, s.altM)), 2);
        const airDensity = 1.225 * Math.exp(-Math.max(0, s.altM) / 8500);
        const dragForce = 0.5 * airDensity * s.velMs * Math.abs(s.velMs) * 0.42 * 1.2;

        const netForce = activeThrust - totalMass * gLocal - dragForce;
        const accel = netForce / totalMass;

        // Prevent sinking below pad
        if (s.altM <= 0 && accel <= 0) {
          s.altM = 0;
          s.velMs = 0;
        } else {
          s.velMs += accel * simDt;
          s.altM = Math.max(0, s.altM + s.velMs * simDt);
        }

        const altKm = s.altM / 1000;
        const status =
          activeThrust === 0 && s.altM === 0
            ? 'Insufficient TWR (< 1.0)'
            : s.fuelLeft <= 0 && s.velMs > 0
            ? 'MECO — Coasting'
            : altKm >= s.targetKm
            ? 'Target Altitude Reached!'
            : s.velMs < 0 && s.altM > 0
            ? 'Descending (Fuel Depleted)'
            : 'Powered Ascent';

        // Throttle React state updates to ~10 Hz
        if (s.missionTime - s.lastSampleSec >= 0.4) {
          s.lastSampleSec = s.missionTime;
          setTelemetry({
            altitudeKm: altKm,
            velocityMs: s.velMs,
            accelMs2: accel,
            fuelRemainingKg: Math.round(s.fuelLeft),
            dragN: Math.round(dragForce),
            status,
          });
          setChartData((prev) => [
            ...prev.slice(-18),
            {
              t: `${Math.round(s.missionTime)}s`,
              altKm: Number(altKm.toFixed(1)),
              velMs: Math.round(s.velMs),
            },
          ]);
        }

        flame.visible = activeThrust > 0;
        engineLight.intensity = activeThrust > 0 ? 4.5 + Math.sin(elapsed * 25) * 0.8 : 0;
        flame.scale.set(1, 0.7 + (activeThrust / 350000) * 1.1 + Math.sin(elapsed * 30) * 0.12, 1);
      } else {
        flame.visible = false;
        engineLight.intensity = 0;
      }

      // Smoothly map altitude into visual 3D vertical space + sky darkening
      const visualAlt = Math.min(48, Math.pow(s.altM / 1000, 0.65) * 2.2);
      rocket.position.y = visualAlt;
      controls.target.y = THREE.MathUtils.damp(controls.target.y, visualAlt + 2.2, 4, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, visualAlt + 3.8, 4, dt);

      const spaceFrac = Math.min(1, s.altM / 100_000);
      skyColorHelper.setRGB(
        THREE.MathUtils.lerp(0.06, 0.01, spaceFrac),
        THREE.MathUtils.lerp(0.16, 0.02, spaceFrac),
        THREE.MathUtils.lerp(0.34, 0.06, spaceFrac)
      );
      scene.background = skyColorHelper;
      starMat.opacity = 0.12 + spaceFrac * 0.88;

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

  const handleLaunch = () => {
    soundEngine.playRumble(0.9);
    simRef.current.altM = 0;
    simRef.current.velMs = 0;
    simRef.current.fuelLeft = fuelMassKg;
    simRef.current.missionTime = 0;
    simRef.current.lastSampleSec = 0;
    setChartData([{ t: '0s', altKm: 0, velMs: 0 }]);
    setLaunched(true);
    onSetRunning(true);
    onWhyEvent?.(
      initialTwr <= 1
        ? `TWR is only ${initialTwr.toFixed(2)} (< 1.0), so gravity wins! Increase Engine Thrust or reduce mass to lift off the pad.`
        : `Liftoff! As fuel burns off, your rocket gets lighter — making the exact same engine push accelerate it faster every second!`
    );
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* 3D Launch Viewport */}
      <div className="xl:col-span-7 flex flex-col bg-[#0A1833] rounded-2xl border border-[#1E355E] overflow-hidden min-h-[450px]">
        <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">3D ORBITAL LAUNCH PAD</p>
            <p className="font-display font-bold text-sm">{telemetry.status}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLaunch}
              className="px-4 py-2 rounded-lg bg-[#1677E8] hover:bg-[#36B8FF] hover:text-[#102A56] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{launched ? 'Relaunch Rocket' : 'Launch Rocket'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Pad Reset</span>
            </button>
          </div>
        </div>

        <div ref={mountRef} className="flex-1 w-full min-h-[360px] cursor-grab active:cursor-grabbing" />

        <div className="px-4 py-2 bg-black/30 text-[11px] font-mono text-slate-300 flex flex-wrap items-center justify-between gap-2 tabular-nums">
          <span>Target: {destination.targetKm} km</span>
          <span>
            TWR: {initialTwr.toFixed(2)} {initialTwr <= 1 ? '(Too Heavy!)' : '(Liftoff Ready)'}
          </span>
        </div>
      </div>

      {/* Right Panel: Telemetry, Vehicle Config & Graph */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Live Flight Telemetry
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Altitude</p>
              <p className="font-mono text-xl font-bold text-[#1677E8] tabular-nums">
                {telemetry.altitudeKm.toFixed(1)}{' '}
                <span className="text-xs font-normal text-slate-500">km</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Velocity</p>
              <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums">
                {Math.round(telemetry.velocityMs)}{' '}
                <span className="text-xs font-normal text-slate-500">m/s</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Acceleration</p>
              <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums">
                {telemetry.accelMs2.toFixed(1)}{' '}
                <span className="text-xs font-normal text-slate-500">m/s²</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Fuel Remaining</p>
              <p className="font-mono text-xl font-bold text-[#8067E8] tabular-nums">
                {telemetry.fuelRemainingKg}{' '}
                <span className="text-xs font-normal text-slate-500">kg</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3.5">
          <div>
            <label htmlFor="rocket-dest" className="block text-xs font-semibold text-[#102A56] mb-1">
              Target Destination
            </label>
            <select
              id="rocket-dest"
              value={destId}
              onChange={(e) => setDestId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#102A56] bg-white"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="rocket-dry" className="font-medium text-[#102A56]">
                Rocket Dry Mass
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {dryMassKg} kg
              </span>
            </div>
            <input
              id="rocket-dry"
              type="range"
              min={500}
              max={5000}
              step={250}
              value={dryMassKg}
              onChange={(e) => setDryMassKg(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="rocket-fuel" className="font-medium text-[#102A56]">
                Propellant Fuel Mass
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {fuelMassKg} kg
              </span>
            </div>
            <input
              id="rocket-fuel"
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={fuelMassKg}
              onChange={(e) => setFuelMassKg(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="rocket-thrust" className="font-medium text-[#102A56]">
                Engine Thrust
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {thrustKn} kN
              </span>
            </div>
            <input
              id="rocket-thrust"
              type="range"
              min={40}
              max={350}
              step={10}
              value={thrustKn}
              onChange={(e) => setThrustKn(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Ascent Altitude Profile (km)
          </p>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="t" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="altKm"
                  name="Altitude (km)"
                  stroke="#1677E8"
                  strokeWidth={2.5}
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
