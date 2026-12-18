import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Dna, Sparkles } from 'lucide-react';
import { createThreeScene } from '../../utils/threeSetup';
import { soundEngine } from '../../utils/sound';
import { LabSimulationProps } from './VolcanoLab';

type BaseLetter = 'A' | 'T' | 'C' | 'G';
type Genotype = 'BB' | 'Bb' | 'bb';

const COMPLEMENT: Record<BaseLetter, BaseLetter> = {
  A: 'T',
  T: 'A',
  C: 'G',
  G: 'C',
};

const BASE_COLORS: Record<BaseLetter, { hex: number; badge: string; label: string }> = {
  A: { hex: 0x1677e8, badge: 'bg-[#1677E8] text-white', label: 'Adenine' },
  T: { hex: 0x36b8ff, badge: 'bg-[#36B8FF] text-[#102A56]', label: 'Thymine' },
  C: { hex: 0x8067e8, badge: 'bg-[#8067E8] text-white', label: 'Cytosine' },
  G: { hex: 0x10b981, badge: 'bg-emerald-500 text-white', label: 'Guanine' },
};

const TRAITS = [
  {
    id: 'glow',
    name: 'Bioluminescent Fins',
    dominantLabel: 'Glowing Cyan Fins (B_)',
    recessiveLabel: 'Non-Glowing Slate Fins (bb)',
  },
  {
    id: 'crest',
    name: 'Dorsal Crest Shape',
    dominantLabel: 'Tall Spined Crest (B_)',
    recessiveLabel: 'Smooth Rounded Crest (bb)',
  },
  {
    id: 'pattern',
    name: 'Scale Pattern',
    dominantLabel: 'Striped Reef Pattern (B_)',
    recessiveLabel: 'Solid Ocean Pattern (bb)',
  },
];

export const DnaGeneticsLab: React.FC<LabSimulationProps> = ({
  isRunning,
  resetSignal,
  onReportStepComplete,
  onUpdateLatestSummary,
  onEnvStateChange,
  onWhyEvent,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [spinSpeed, setSpinSpeed] = useState(0.55);
  const [templateStrand, setTemplateStrand] = useState<BaseLetter[]>([
    'A',
    'T',
    'C',
    'G',
    'G',
    'A',
    'T',
    'C',
  ]);
  const [userStrand, setUserStrand] = useState<(BaseLetter | null)[]>([
    'T',
    'A',
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const [activeSlot, setActiveSlot] = useState(2);

  // Mendelian Inheritance State
  const [traitId, setTraitId] = useState('glow');
  const [parent1, setParent1] = useState<Genotype>('Bb');
  const [parent2, setParent2] = useState<Genotype>('Bb');

  const activeTrait = TRAITS.find((t) => t.id === traitId) ?? TRAITS[0];

  const punnett = useMemo(() => {
    const a1 = [parent1[0], parent1[1]];
    const a2 = [parent2[0], parent2[1]];
    const cells: string[] = [];
    for (const x of a1) {
      for (const y of a2) {
        const pair = [x, y].sort().join(''); // 'BB', 'Bb', 'bb'
        cells.push(pair);
      }
    }
    const counts = {
      BB: cells.filter((c) => c === 'BB').length * 25,
      Bb: cells.filter((c) => c === 'Bb').length * 25,
      bb: cells.filter((c) => c === 'bb').length * 25,
    };
    const dominantPct = counts.BB + counts.Bb;
    const recessivePct = counts.bb;
    return { cells, counts, dominantPct, recessivePct };
  }, [parent1, parent2]);

  const matchedCount = useMemo(
    () =>
      templateStrand.reduce((acc, base, idx) => {
        return acc + (userStrand[idx] === COMPLEMENT[base] ? 1 : 0);
      }, 0),
    [templateStrand, userStrand]
  );

  const simRef = useRef({ spinSpeed, isRunning, templateStrand });
  useEffect(() => {
    simRef.current = { spinSpeed, isRunning, templateStrand };
  }, [spinSpeed, isRunning, templateStrand]);

  useEffect(() => {
    if (resetSignal > 0) {
      setUserStrand(['T', 'A', null, null, null, null, null, null]);
      setActiveSlot(2);
      setParent1('Bb');
      setParent2('Bb');
    }
  }, [resetSignal]);

  useEffect(() => {
    if (matchedCount >= 6) onReportStepComplete(1);
    if (parent1 === 'Bb' && parent2 === 'Bb') onReportStepComplete(2);
    onUpdateLatestSummary(
      `DNA Sequence Matched: ${matchedCount}/8 bases | Cross (${activeTrait.name}): ${parent1} × ${parent2} → ${punnett.dominantPct}% Dominant, ${punnett.recessivePct}% Recessive`
    );

    onEnvStateChange?.({
      matchedBases: matchedCount,
      spinSpeed,
    });
  }, [
    activeTrait.name,
    matchedCount,
    onEnvStateChange,
    onReportStepComplete,
    onUpdateLatestSummary,
    parent1,
    parent2,
    punnett.dominantPct,
    punnett.recessivePct,
    spinSpeed,
  ]);

  // Three.js 3D DNA Double Helix
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeScene(container, {
      backgroundColor: 0x0a1730,
      fov: 42,
    });
    const { renderer, scene, camera, isSoftwareGl, afterDraw, dispose } = ctx;

    camera.position.set(0, 0.2, 11.5);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.minDistance = 6;
    controls.maxDistance = 18;
    controls.addEventListener('start', () => {
      onReportStepComplete(0);
    });

    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    const RUNGS = 12;
    const RADIUS = 1.45;
    const HEIGHT = 7.4;
    const TWIST = Math.PI * 2.2;

    const strandAPoints: THREE.Vector3[] = [];
    const strandBPoints: THREE.Vector3[] = [];

    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const y = (t - 0.5) * HEIGHT;
      const angle = t * TWIST;
      strandAPoints.push(new THREE.Vector3(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS));
      strandBPoints.push(
        new THREE.Vector3(Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS)
      );
    }

    const backboneMatA = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.2,
      roughness: 0.25,
      clearcoat: 0.7,
    });
    const backboneMatB = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.2,
      roughness: 0.25,
      clearcoat: 0.7,
    });

    const tubeA = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandAPoints), 64, 0.13, 12, false),
      backboneMatA
    );
    const tubeB = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandBPoints), 64, 0.13, 12, false),
      backboneMatB
    );
    dnaGroup.add(tubeA, tubeB);

    // Base pair rungs
    const basePairs: BaseLetter[] = ['A', 'T', 'C', 'G', 'G', 'A', 'T', 'C', 'A', 'G', 'C', 'T'];
    const bondMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x36b8ff, emissiveIntensity: 0.5 });

    for (let i = 0; i < RUNGS; i++) {
      const t = (i + 0.5) / RUNGS;
      const y = (t - 0.5) * HEIGHT;
      const angle = t * TWIST;
      const pA = new THREE.Vector3(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS);
      const pB = new THREE.Vector3(Math.cos(angle + Math.PI) * RADIUS, y, Math.sin(angle + Math.PI) * RADIUS);
      const mid = pA.clone().lerp(pB, 0.5);

      const leftBase = basePairs[i];
      const rightBase = COMPLEMENT[leftBase];

      const halfGeo = new THREE.CylinderGeometry(0.11, 0.11, RADIUS - 0.15, 14);
      const leftMesh = new THREE.Mesh(
        halfGeo,
        new THREE.MeshStandardMaterial({
          color: BASE_COLORS[leftBase].hex,
          roughness: 0.3,
          metalness: 0.2,
        })
      );
      leftMesh.position.copy(pA.clone().lerp(mid, 0.5));
      leftMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mid.clone().sub(pA).normalize());
      dnaGroup.add(leftMesh);

      const rightMesh = new THREE.Mesh(
        halfGeo,
        new THREE.MeshStandardMaterial({
          color: BASE_COLORS[rightBase].hex,
          roughness: 0.3,
          metalness: 0.2,
        })
      );
      rightMesh.position.copy(pB.clone().lerp(mid, 0.5));
      rightMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mid.clone().sub(pB).normalize());
      dnaGroup.add(rightMesh);

      const node = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), bondMat);
      node.position.copy(mid);
      dnaGroup.add(node);
    }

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
      if (s.isRunning) {
        dnaGroup.rotation.y += dt * s.spinSpeed;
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
  }, [onReportStepComplete]);

  const handleAssignBase = (letter: BaseLetter) => {
    const expected = COMPLEMENT[templateStrand[activeSlot]];
    if (letter === expected) {
      soundEngine.playSuccess();
      onWhyEvent?.(
        `Nice match! ${templateStrand[activeSlot]} always locks together with ${letter} across the DNA ladder.`
      );
    } else {
      soundEngine.playError();
      onWhyEvent?.(
        `Close! ${templateStrand[activeSlot]} cannot lock cleanly with ${letter} — remember A pairs with T, and C pairs with G.`
      );
    }
    setUserStrand((prev) => {
      const next = [...prev];
      next[activeSlot] = letter;
      return next;
    });
    if (activeSlot < templateStrand.length - 1) {
      setActiveSlot(activeSlot + 1);
    }
  };

  const handleMutate = () => {
    soundEngine.playClick();
    const bases: BaseLetter[] = ['A', 'T', 'C', 'G'];
    const idx = Math.floor(Math.random() * templateStrand.length);
    const current = templateStrand[idx];
    const nextBase = bases[(bases.indexOf(current) + 1) % 4];
    setTemplateStrand((prev) => prev.map((b, i) => (i === idx ? nextBase : b)));
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* 3D DNA Double Helix + Base Pair Sequencer */}
      <div className="xl:col-span-6 flex flex-col gap-4">
        <div className="bg-[#0A1730] rounded-2xl border border-[#1E355E] overflow-hidden flex flex-col min-h-[340px]">
          <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-white">
            <div>
              <p className="text-xs font-mono text-[#36B8FF]">3D DNA DOUBLE HELIX</p>
              <p className="font-display font-bold text-sm">A–T & C–G Hydrogen Base Pairing</p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="text-[#1677E8]">■ A</span>
              <span className="text-[#36B8FF]">■ T</span>
              <span className="text-[#8067E8]">■ C</span>
              <span className="text-emerald-400">■ G</span>
            </div>
          </div>
          <div ref={mountRef} className="flex-1 w-full min-h-[270px] cursor-grab active:cursor-grabbing" />
          <div className="px-4 py-2.5 bg-black/25 flex items-center justify-between gap-4 text-xs text-slate-300">
            <span>Drag to rotate helix</span>
            <div className="flex items-center gap-2">
              <label htmlFor="dna-spin" className="font-mono text-[11px]">
                Spin:
              </label>
              <input
                id="dna-spin"
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={spinSpeed}
                onChange={(e) => setSpinSpeed(Number(e.target.value))}
                className="w-24 vs-slider"
              />
            </div>
          </div>
        </div>

        {/* Interactive Base-Pairing Sequencer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Base-Pairing Sequencer ({matchedCount}/8 Paired)
              </p>
            </div>
            <button
              type="button"
              onClick={handleMutate}
              className="px-3 py-1.5 rounded-lg bg-[#EAF4FF] hover:bg-[#DCEBFF] text-[#102A56] text-xs font-semibold cursor-pointer"
            >
              Induce Point Mutation
            </button>
          </div>

          <div className="grid grid-cols-8 gap-1.5 mb-3">
            {templateStrand.map((base, idx) => {
              const userBase = userStrand[idx];
              const isCorrect = userBase === COMPLEMENT[base];
              const isSelected = activeSlot === idx;
              return (
                <button
                  key={`${idx}-${base}`}
                  type="button"
                  onClick={() => setActiveSlot(idx)}
                  className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected ? 'border-[#1677E8] bg-[#EAF4FF]' : 'border-slate-200'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center ${BASE_COLORS[base].badge}`}
                  >
                    {base}
                  </span>
                  <span className="text-[10px] text-slate-400">|</span>
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center ${
                      userBase
                        ? isCorrect
                          ? BASE_COLORS[userBase].badge
                          : 'bg-rose-100 text-rose-700 border border-rose-300'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {userBase ?? '?'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-600">
              Pair slot #{activeSlot + 1} (Template <strong>{templateStrand[activeSlot]}</strong>):
            </span>
            <div className="flex items-center gap-2">
              {(['A', 'T', 'C', 'G'] as BaseLetter[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => handleAssignBase(b)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer hover:opacity-90 ${BASE_COLORS[b].badge}`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mendelian Inheritance & Punnett Square Simulator */}
      <div className="xl:col-span-6 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Mendelian Inheritance Simulator
              </p>
              <h3 className="font-display text-lg font-bold text-[#102A56]">
                Reef Critter Punnett Square
              </h3>
            </div>
            <Dna className="w-5 h-5 text-[#8067E8]" />
          </div>

          <div>
            <label htmlFor="trait-select" className="block text-xs font-semibold text-[#102A56] mb-1">
              Select Inherited Trait
            </label>
            <select
              id="trait-select"
              value={traitId}
              onChange={(e) => setTraitId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#102A56] bg-white"
            >
              {TRAITS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-[#102A56] mb-1.5">Parent 1 Genotype</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['BB', 'Bb', 'bb'] as Genotype[]).map((g) => (
                  <button
                    key={`p1-${g}`}
                    type="button"
                    onClick={() => setParent1(g)}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                      parent1 === g
                        ? 'bg-[#1677E8] text-white border-[#1677E8]'
                        : 'bg-[#F4F7FB] text-[#102A56] border-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#102A56] mb-1.5">Parent 2 Genotype</p>
              <div className="grid grid-cols-3 gap-1.5">
                {(['BB', 'Bb', 'bb'] as Genotype[]).map((g) => (
                  <button
                    key={`p2-${g}`}
                    type="button"
                    onClick={() => setParent2(g)}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                      parent2 === g
                        ? 'bg-[#8067E8] text-white border-[#8067E8]'
                        : 'bg-[#F4F7FB] text-[#102A56] border-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2x2 Punnett Square */}
          <div className="bg-[#F4F7FB] rounded-2xl p-4 border border-slate-200">
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto text-center">
              <div className="text-xs font-mono text-slate-400 flex items-center justify-center">
                P1 \ P2
              </div>
              <div className="py-1.5 rounded-lg bg-[#8067E8]/15 font-mono font-bold text-sm text-[#8067E8]">
                {parent2[0]}
              </div>
              <div className="py-1.5 rounded-lg bg-[#8067E8]/15 font-mono font-bold text-sm text-[#8067E8]">
                {parent2[1]}
              </div>

              <div className="py-3 rounded-lg bg-[#1677E8]/15 font-mono font-bold text-sm text-[#1677E8] flex items-center justify-center">
                {parent1[0]}
              </div>
              {punnett.cells.slice(0, 2).map((cell, idx) => (
                <div
                  key={`c1-${idx}`}
                  className={`py-3 rounded-xl font-mono font-bold text-base border ${
                    cell === 'bb'
                      ? 'bg-slate-200/80 border-slate-300 text-slate-700'
                      : 'bg-[#EAF4FF] border-[#36B8FF] text-[#102A56]'
                  }`}
                >
                  {cell}
                </div>
              ))}

              <div className="py-3 rounded-lg bg-[#1677E8]/15 font-mono font-bold text-sm text-[#1677E8] flex items-center justify-center">
                {parent1[1]}
              </div>
              {punnett.cells.slice(2, 4).map((cell, idx) => (
                <div
                  key={`c2-${idx}`}
                  className={`py-3 rounded-xl font-mono font-bold text-base border ${
                    cell === 'bb'
                      ? 'bg-slate-200/80 border-slate-300 text-slate-700'
                      : 'bg-[#EAF4FF] border-[#36B8FF] text-[#102A56]'
                  }`}
                >
                  {cell}
                </div>
              ))}
            </div>
          </div>

          {/* Probability Breakdown */}
          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[#102A56] inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#1677E8]" />
                  {activeTrait.dominantLabel}
                </span>
                <span className="font-mono font-bold text-[#1677E8] tabular-nums">
                  {punnett.dominantPct}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#1677E8] transition-all duration-300"
                  style={{ width: `${punnett.dominantPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">{activeTrait.recessiveLabel}</span>
                <span className="font-mono font-bold text-slate-600 tabular-nums">
                  {punnett.recessivePct}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-slate-400 transition-all duration-300"
                  style={{ width: `${punnett.recessivePct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 text-center font-mono text-xs tabular-nums">
              <div className="p-2 rounded-lg bg-[#F4F7FB]">BB: {punnett.counts.BB}%</div>
              <div className="p-2 rounded-lg bg-[#F4F7FB]">Bb: {punnett.counts.Bb}%</div>
              <div className="p-2 rounded-lg bg-[#F4F7FB]">bb: {punnett.counts.bb}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
