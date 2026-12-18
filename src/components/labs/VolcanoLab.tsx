import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Flame, Play, RotateCcw } from 'lucide-react';
import { createThreeScene } from '../../utils/threeSetup';
import { useProgress } from '../../context/ProgressContext';
import { soundEngine } from '../../utils/sound';

import { LabEnvState } from '../../types/science';

export interface LabSimulationProps {
  isRunning: boolean;
  onSetRunning: (running: boolean) => void;
  resetSignal: number;
  onReportStepComplete: (stepIndex: number) => void;
  onUpdateLatestSummary: (summary: string) => void;
  onEnvStateChange?: (partial: Partial<LabEnvState>) => void;
  onWhyEvent?: (message: string) => void;
}

interface TelemetryPoint {
  t: string;
  pressure: number;
  plumeKm: number;
}

export const VolcanoLab: React.FC<LabSimulationProps> = ({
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

  const [magmaVolume, setMagmaVolume] = useState(72); // %
  const [gasPressure, setGasPressure] = useState(145); // MPa
  const [viscosity, setViscosity] = useState(55); // %
  const [ventDiameter, setVentDiameter] = useState(24); // m

  const [erupting, setErupting] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const [telemetry, setTelemetry] = useState<TelemetryPoint[]>([
    { t: '0s', pressure: 145, plumeKm: 0 },
  ]);

  // Derived scientific model calculations
  const model = useMemo(() => {
    const deltaPPa = gasPressure * 1e6;
    const bulkDensity = 2400 - (gasPressure / 240) * 650; // gas bubbles lower density
    const ventFactor = 24 / Math.max(10, ventDiameter); // narrower vent accelerates exit
    const exitVelocity = Math.sqrt((2 * deltaPPa) / bulkDensity) * (0.28 + 0.14 * ventFactor);
    const explosivityIndex =
      (gasPressure / 240) * 0.52 + (viscosity / 100) * 0.36 + (magmaVolume / 100) * 0.12;
    const plumeHeightKm = erupting
      ? Number((0.8 + explosivityIndex * 22 * (0.7 + 0.3 * ventFactor)).toFixed(1))
      : 0;
    const lavaSpeedMs = erupting
      ? Number((Math.max(0.4, (110 - viscosity) * 0.16 * (magmaVolume / 70))).toFixed(1))
      : 0;

    let style = 'Dormant Chamber';
    if (erupting) {
      if (explosivityIndex > 0.72) style = 'Explosive Plinian Column';
      else if (explosivityIndex > 0.48) style = 'Vulcanian Ash & Lava Burst';
      else style = 'Effusive Basaltic Flow';
    } else if (gasPressure > 170 && viscosity > 65) {
      style = 'High Overpressure (Critical)';
    }

    return {
      exitVelocity: Number(exitVelocity.toFixed(1)),
      plumeHeightKm,
      lavaSpeedMs,
      explosivityIndex,
      style,
    };
  }, [erupting, gasPressure, magmaVolume, ventDiameter, viscosity]);

  // Keep mutable simulation parameters in a ref for the Three.js loop
  const simRef = useRef({
    magmaVolume,
    gasPressure,
    viscosity,
    ventDiameter,
    erupting,
    isRunning,
  });

  useEffect(() => {
    simRef.current = {
      magmaVolume,
      gasPressure,
      viscosity,
      ventDiameter,
      erupting,
      isRunning,
    };
  }, [magmaVolume, gasPressure, viscosity, ventDiameter, erupting, isRunning]);

  // Step & Master challenge progression tracking
  useEffect(() => {
    if (magmaVolume >= 60) onReportStepComplete(0);
    if (erupting && gasPressure >= 120) onReportStepComplete(1);
    if (erupting && (ventDiameter <= 18 || ventDiameter >= 38)) onReportStepComplete(2);

    if (erupting && gasPressure >= 180 && viscosity >= 75) {
      recordChallengeCompletion(
        'master-volcano',
        50,
        'Explosive Plinian eruption achieved at high pressure & viscosity.'
      );
    }

    onUpdateLatestSummary(
      `Style: ${model.style} | Magma: ${magmaVolume}% | Gas Pressure: ${gasPressure} MPa | Viscosity: ${viscosity}% | Vent: ${ventDiameter} m | Plume: ${model.plumeHeightKm} km | Lava Speed: ${model.lavaSpeedMs} m/s`
    );

    onEnvStateChange?.({
      erupting,
      gasPressure,
      viscosity,
      magmaVolume,
    });
  }, [
    erupting,
    gasPressure,
    magmaVolume,
    model.lavaSpeedMs,
    model.plumeHeightKm,
    model.style,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    recordChallengeCompletion,
    ventDiameter,
    viscosity,
  ]);

  // Reset listener
  useEffect(() => {
    if (resetSignal > 0) {
      setErupting(false);
      setSimTime(0);
      setMagmaVolume(72);
      setGasPressure(145);
      setViscosity(55);
      setVentDiameter(24);
      setTelemetry([{ t: '0s', pressure: 145, plumeKm: 0 }]);
    }
  }, [resetSignal]);

  // Live telemetry graph sampler
  useEffect(() => {
    if (!erupting || !isRunning) return;
    const timer = window.setInterval(() => {
      setSimTime((prev) => {
        const next = prev + 1;
        setTelemetry((pts) => [
          ...pts.slice(-14),
          {
            t: `${next}s`,
            pressure: Math.round(gasPressure * (0.94 + Math.random() * 0.08)),
            plumeKm: Number((model.plumeHeightKm * (0.9 + Math.random() * 0.16)).toFixed(1)),
          },
        ]);
        return next;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [erupting, gasPressure, isRunning, model.plumeHeightKm]);

  // Three.js 3D Cross-Sectional Volcano Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeScene(container, {
      backgroundColor: 0x0c1b36,
      fov: 44,
      fogColor: 0x0c1b36,
      fogDensity: 0.018,
    });
    const { renderer, scene, camera, isSoftwareGl, afterDraw, dispose } = ctx;

    camera.position.set(0, 5.2, 13.5);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 1.5, 0);
    controls.minDistance = 7;
    controls.maxDistance = 22;
    controls.maxPolarAngle = Math.PI * 0.52;

    // Ground strata base
    const baseGeo = new THREE.CylinderGeometry(7.2, 7.6, 1.2, 40, 1, false, 0, Math.PI * 1.42);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x2a3548,
      roughness: 0.9,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const baseStrata = new THREE.Mesh(baseGeo, baseMat);
    baseStrata.position.y = -0.6;
    baseStrata.rotation.y = Math.PI * 0.29;
    baseStrata.receiveShadow = !isSoftwareGl;
    scene.add(baseStrata);

    // Cutaway volcanic cone (LatheGeometry over 255 degrees so cross-section faces front)
    const conePoints = [
      new THREE.Vector2(5.4, 0),
      new THREE.Vector2(4.2, 0.8),
      new THREE.Vector2(2.7, 2.2),
      new THREE.Vector2(1.4, 3.8),
      new THREE.Vector2(0.82, 4.7),
      new THREE.Vector2(0.45, 4.45),
      new THREE.Vector2(0.42, 0),
    ];
    const coneGeo = new THREE.LatheGeometry(conePoints, 36, Math.PI * 0.28, Math.PI * 1.44);
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0x4b5568,
      roughness: 0.88,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    const volcanoCone = new THREE.Mesh(coneGeo, coneMat);
    volcanoCone.castShadow = !isSoftwareGl;
    volcanoCone.receiveShadow = !isSoftwareGl;
    scene.add(volcanoCone);

    // Underground Magma Chamber (glowing hemisphere/ellipsoid inside cutaway)
    const chamberGeo = new THREE.SphereGeometry(1.85, 28, 20);
    chamberGeo.scale(1.35, 0.72, 1.1);
    const chamberMat = new THREE.MeshStandardMaterial({
      color: 0xff4500,
      emissive: 0xff3b00,
      emissiveIntensity: 1.6,
      roughness: 0.3,
    });
    const magmaChamber = new THREE.Mesh(chamberGeo, chamberMat);
    magmaChamber.position.set(0, -0.35, 0);
    scene.add(magmaChamber);

    // Central Magma Conduit (scales dynamically with vent diameter and rising magma)
    const conduitGeo = new THREE.CylinderGeometry(0.32, 0.44, 4.8, 20);
    const conduitMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      emissive: 0xff4800,
      emissiveIntensity: 1.4,
      roughness: 0.35,
    });
    const conduit = new THREE.Mesh(conduitGeo, conduitMat);
    conduit.position.set(0, 2.2, 0);
    scene.add(conduit);

    // Warm magma glow point light inside crater
    const magmaLight = new THREE.PointLight(0xff5500, 3.5, 16, 1.5);
    magmaLight.position.set(0, 4.6, 0.5);
    scene.add(magmaLight);

    // Lava streams down outer slopes (2 curved TubeGeometry flows)
    const flowPaths = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.45, 4.6, 0.25),
        new THREE.Vector3(1.25, 3.65, 0.65),
        new THREE.Vector3(2.35, 2.15, 1.25),
        new THREE.Vector3(3.85, 0.55, 2.1),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.4, 4.6, 0.35),
        new THREE.Vector3(-1.35, 3.5, 0.9),
        new THREE.Vector3(-2.45, 2.0, 1.55),
        new THREE.Vector3(-3.7, 0.4, 2.3),
      ]),
    ];
    const lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff6200,
      emissive: 0xff3c00,
      emissiveIntensity: 1.8,
      roughness: 0.25,
    });
    const lavaMeshes = flowPaths.map((curve) => {
      const geo = new THREE.TubeGeometry(curve, 24, 0.14, 10, false);
      const mesh = new THREE.Mesh(geo, lavaMat);
      mesh.visible = false;
      scene.add(mesh);
      return mesh;
    });

    // InstancedMesh for Ash, Smoke & Ember Particles (zero GC in loop)
    const PARTICLE_COUNT = 140;
    const pGeo = new THREE.IcosahedronGeometry(0.16, 1);
    const pMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.75,
      metalness: 0.05,
    });
    const particles = new THREE.InstancedMesh(pGeo, pMat, PARTICLE_COUNT);
    particles.frustumCulled = false;
    scene.add(particles);

    const pData = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 0.4,
      y: 4.5 + (i / PARTICLE_COUNT) * 6,
      z: (Math.random() - 0.5) * 0.4,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 1.8 + Math.random() * 2.5,
      vz: (Math.random() - 0.5) * 0.9,
      life: Math.random(),
      isEmber: i % 3 === 0,
    }));

    const dummy = new THREE.Object3D();
    const colorHelper = new THREE.Color();
    const clock = new THREE.Clock();
    let frameId = 0;
    let lavaProgress = 0;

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

      // Chamber scale tracks Magma Volume
      const chamberScale = 0.65 + (s.magmaVolume / 100) * 0.55;
      magmaChamber.scale.set(1.35 * chamberScale, 0.72 * chamberScale, 1.1 * chamberScale);
      chamberMat.emissiveIntensity = 1.1 + (s.gasPressure / 240) * 1.2 + Math.sin(elapsed * 4) * 0.15;

      // Conduit width tracks Vent Diameter
      const ventScale = 0.55 + (s.ventDiameter / 50) * 1.15;
      conduit.scale.set(ventScale, 0.55 + (s.magmaVolume / 100) * 0.48, ventScale);
      conduit.position.y = -0.1 + conduit.scale.y * 2.4;

      // Lava flow progress
      if (s.erupting && s.isRunning) {
        const flowSpeed = Math.max(0.25, (110 - s.viscosity) * 0.015);
        lavaProgress = Math.min(1, lavaProgress + dt * flowSpeed);
        magmaLight.intensity = 3.5 + (s.gasPressure / 240) * 4 + Math.sin(elapsed * 12) * 0.6;
      } else if (!s.erupting) {
        lavaProgress = Math.max(0, lavaProgress - dt * 1.5);
        magmaLight.intensity = 1.6;
      }

      lavaMeshes.forEach((m) => {
        m.visible = lavaProgress > 0.05;
        m.scale.setScalar(0.35 + lavaProgress * 0.65);
      });

      // Particle plume update
      const plumePower = s.erupting
        ? 1.2 + (s.gasPressure / 240) * 2.6 + (s.viscosity / 100) * 1.2
        : 0.15;
      const ventRadius = 0.18 + (s.ventDiameter / 50) * 0.42;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = pData[i];
        if (s.isRunning) {
          p.life += dt * (s.erupting ? 0.55 + plumePower * 0.18 : 0.25);
          if (p.life >= 1) {
            p.life = 0;
            p.x = (Math.random() - 0.5) * ventRadius * 1.4;
            p.y = 4.55;
            p.z = (Math.random() - 0.5) * ventRadius * 1.4;
            p.vx = (Math.random() - 0.5) * (s.erupting ? 1.6 : 0.25);
            p.vy = s.erupting ? 2.2 + Math.random() * plumePower * 1.6 : 0.4 + Math.random() * 0.4;
            p.vz = (Math.random() - 0.5) * (s.erupting ? 1.6 : 0.25);
          } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            if (p.isEmber && s.erupting) {
              p.vy -= 2.8 * dt;
            } else {
              p.vx *= 0.99;
              p.vz *= 0.99;
            }
          }
        }

        dummy.position.set(p.x, p.y, p.z);
        const scale = s.erupting
          ? p.isEmber
            ? (1 - p.life) * 0.65
            : (0.6 + p.life * 2.1) * (0.6 + (s.viscosity / 100) * 0.7)
          : (1 - p.life) * 0.35;
        dummy.scale.setScalar(Math.max(0.01, scale));
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);

        if (p.isEmber && s.erupting) {
          colorHelper.setHex(0xff6b1a);
        } else {
          const ashShade = s.erupting ? 0.32 + (1 - p.life) * 0.25 : 0.72;
          colorHelper.setRGB(ashShade, ashShade + 0.02, ashShade + 0.05);
        }
        particles.setColorAt(i, colorHelper);
      }
      particles.instanceMatrix.needsUpdate = true;
      if (particles.instanceColor) particles.instanceColor.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        frameId = afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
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

  const triggerEruption = () => {
    soundEngine.playRumble(0.75);
    setErupting(true);
    onSetRunning(true);
    onWhyEvent?.(
      viscosity >= 65
        ? `Because viscosity is high (${viscosity}%), thick lava traps gas bubbles until they blast out into a towering ${model.explosivityIndex > 0.7 ? 'explosive' : 'ash-rich'} cloud!`
        : `Because viscosity is low (${viscosity}%), gas slips out easily — producing fast, glowing rivers of lava sliding down the volcano!`
    );
  };

  const resetVolcano = () => {
    soundEngine.playClick();
    setErupting(false);
    setSimTime(0);
    setTelemetry([{ t: '0s', pressure: gasPressure, plumeKm: 0 }]);
    onWhyEvent?.('Chamber calmed! Adjust Gas Pressure, Lava Thickness (viscosity), or Vent Width, then erupt again to compare.');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* Centre 3D Viewport */}
      <div className="xl:col-span-7 flex flex-col bg-[#0C1B36] rounded-2xl border border-[#1E355E] overflow-hidden min-h-[430px] relative">
        <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <p className="text-xs font-mono text-[#36B8FF]">3D CROSS-SECTIONAL CHAMBER</p>
            <p className="font-display font-bold text-sm">{model.style}</p>
          </div>
          <div className="flex items-center gap-2">
            {!erupting ? (
              <button
                type="button"
                onClick={triggerEruption}
                className="px-4 py-2 rounded-lg bg-[#FF5A1F] hover:bg-[#FF733F] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Trigger Eruption</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={resetVolcano}
                className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Calm Chamber</span>
              </button>
            )}
          </div>
        </div>

        <div ref={mountRef} className="flex-1 w-full min-h-[360px] cursor-grab active:cursor-grabbing" />

        <div className="px-4 py-2 bg-black/25 text-[11px] font-mono text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>Drag to orbit 3D cutaway · Scroll to zoom</span>
          <span className="tabular-nums">Time: {simTime}s · Exit Velocity: {erupting ? `${model.exitVelocity} m/s` : '0.0 m/s'}</span>
        </div>
      </div>

      {/* Right Control & Telemetry Panel */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        {/* Live Measurements */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Live Volcanology Telemetry
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Ash Plume Height</p>
              <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums mt-0.5">
                {model.plumeHeightKm.toFixed(1)}{' '}
                <span className="text-xs font-normal text-slate-500">km</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Lava Flow Speed</p>
              <p className="font-mono text-xl font-bold text-[#1677E8] tabular-nums mt-0.5">
                {model.lavaSpeedMs.toFixed(1)}{' '}
                <span className="text-xs font-normal text-slate-500">m/s</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Vent Exit Speed</p>
              <p className="font-mono text-xl font-bold text-[#102A56] tabular-nums mt-0.5">
                {erupting ? model.exitVelocity : '0.0'}{' '}
                <span className="text-xs font-normal text-slate-500">m/s</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F7FB]">
              <p className="text-xs text-slate-500">Explosivity Index</p>
              <p className="font-mono text-xl font-bold text-[#8067E8] tabular-nums mt-0.5">
                {Math.round(model.explosivityIndex * 100)}%
              </p>
            </div>
          </div>
        </div>

        {/* Variable Sliders */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Chamber & Magma Variables
          </p>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="vol-magma" className="font-medium text-[#102A56]">
                Magma Chamber Volume
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {magmaVolume}%
              </span>
            </div>
            <input
              id="vol-magma"
              type="range"
              min={20}
              max={100}
              value={magmaVolume}
              onChange={(e) => setMagmaVolume(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="vol-pressure" className="font-medium text-[#102A56]">
                Dissolved Gas Pressure
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {gasPressure} MPa
              </span>
            </div>
            <input
              id="vol-pressure"
              type="range"
              min={30}
              max={240}
              value={gasPressure}
              onChange={(e) => setGasPressure(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="vol-viscosity" className="font-medium text-[#102A56]">
                Magma Viscosity (Silica Content)
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {viscosity}%
              </span>
            </div>
            <input
              id="vol-viscosity"
              type="range"
              min={10}
              max={100}
              value={viscosity}
              onChange={(e) => setViscosity(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="vol-vent" className="font-medium text-[#102A56]">
                Volcanic Vent Diameter
              </label>
              <span className="font-mono font-semibold text-[#1677E8] tabular-nums">
                {ventDiameter} m
              </span>
            </div>
            <input
              id="vol-vent"
              type="range"
              min={10}
              max={50}
              value={ventDiameter}
              onChange={(e) => setVentDiameter(Number(e.target.value))}
              className="w-full vs-slider"
            />
          </div>

          {!erupting && (
            <button
              type="button"
              onClick={triggerEruption}
              className="w-full py-2.5 rounded-xl bg-[#1677E8] hover:bg-[#102A56] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run Eruption Simulation</span>
            </button>
          )}
        </div>

        {/* Live Graph & Observation */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Plume Altitude & Chamber Pressure
          </p>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={telemetry} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="t" tick={{ fontSize: 10 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 10 }} stroke="#64748B" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="plumeKm"
                  name="Plume (km)"
                  stroke="#1677E8"
                  fill="#36B8FF"
                  fillOpacity={0.25}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            <strong>Observation:</strong>{' '}
            {viscosity >= 70
              ? 'High silica viscosity traps expanding gas bubbles, shifting the eruption toward an explosive ash plume with slower surface lava.'
              : 'Lower viscosity allows gases to vent smoothly, producing rapid effusive lava streams down the volcano flanks.'}
          </p>
        </div>
      </div>
    </div>
  );
};
