import React, { useMemo, useState } from 'react';
import { Info, X } from 'lucide-react';
import { ExperimentId, LabEnvState, LabThemeId } from '../types/science';

interface EnvFact {
  title: string;
  body: string;
}

export interface LabVisualPalette {
  label: string;
  accentHex: string;
  secondaryHex: string;
  badgeBg: string;
  badgeText: string;
  cardBorder: string;
  topBarGradient: string;
  toolbarShadow: string;
  buttonAccent: string;
}

export function getLabVisualPalette(
  theme: LabThemeId,
  experimentId?: ExperimentId
): LabVisualPalette {
  if (experimentId === 'gravity') {
    return {
      label: 'GRAVITY & PHYSICS LAB',
      accentHex: '#06B6D4',
      secondaryHex: '#8B5CF6',
      badgeBg: 'bg-cyan-50',
      badgeText: 'text-cyan-700',
      cardBorder: 'border-cyan-300/80',
      topBarGradient: 'from-cyan-400 via-blue-500 to-purple-500',
      toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(6,182,212,0.45)]',
      buttonAccent: 'bg-gradient-to-r from-[#0891B2] to-[#7C3AED] hover:opacity-95',
    };
  }
  switch (theme) {
    case 'volcano':
      return {
        label: 'EARTH SCIENCE · VOLCANO LAB',
        accentHex: '#F97316',
        secondaryHex: '#EF4444',
        badgeBg: 'bg-orange-50',
        badgeText: 'text-orange-700',
        cardBorder: 'border-orange-300/90',
        topBarGradient: 'from-yellow-400 via-orange-500 to-red-600',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(249,115,22,0.45)]',
        buttonAccent: 'bg-gradient-to-r from-[#EA580C] to-[#DC2626] hover:opacity-95',
      };
    case 'chemistry':
      return {
        label: 'CHEMISTRY REACTION LAB',
        accentHex: '#06B6D4',
        secondaryHex: '#EC4899',
        badgeBg: 'bg-fuchsia-50',
        badgeText: 'text-fuchsia-700',
        cardBorder: 'border-cyan-300/90',
        topBarGradient: 'from-cyan-400 via-emerald-400 to-fuchsia-500',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(236,72,153,0.4)]',
        buttonAccent: 'bg-gradient-to-r from-[#0284C7] to-[#C026D3] hover:opacity-95',
      };
    case 'physics':
      return {
        label: 'PHYSICS & ENERGY LAB',
        accentHex: '#38BDF8',
        secondaryHex: '#8B5CF6',
        badgeBg: 'bg-indigo-50',
        badgeText: 'text-indigo-700',
        cardBorder: 'border-sky-300/90',
        topBarGradient: 'from-cyan-400 via-blue-600 to-violet-600',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(56,189,248,0.42)]',
        buttonAccent: 'bg-gradient-to-r from-[#1677E8] to-[#7C3AED] hover:opacity-95',
      };
    case 'space':
      return {
        label: 'SPACE & ROCKET LAB',
        accentHex: '#F97316',
        secondaryHex: '#8B5CF6',
        badgeBg: 'bg-violet-50',
        badgeText: 'text-violet-700',
        cardBorder: 'border-indigo-300/90',
        topBarGradient: 'from-sky-400 via-indigo-500 to-orange-500',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(124,58,237,0.45)]',
        buttonAccent: 'bg-gradient-to-r from-[#1677E8] to-[#EA580C] hover:opacity-95',
      };
    case 'biology':
      return {
        label: 'BIOLOGY & HUMAN BODY LAB',
        accentHex: '#10B981',
        secondaryHex: '#EC4899',
        badgeBg: 'bg-emerald-50',
        badgeText: 'text-emerald-700',
        cardBorder: 'border-emerald-300/90',
        topBarGradient: 'from-emerald-400 via-teal-400 to-pink-500',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(16,185,129,0.42)]',
        buttonAccent: 'bg-gradient-to-r from-[#059669] to-[#0891B2] hover:opacity-95',
      };
    case 'genetics':
      return {
        label: 'GENETICS & DNA LAB',
        accentHex: '#A855F7',
        secondaryHex: '#EC4899',
        badgeBg: 'bg-purple-50',
        badgeText: 'text-purple-700',
        cardBorder: 'border-purple-300/90',
        topBarGradient: 'from-cyan-400 via-purple-500 to-pink-500',
        toolbarShadow: 'shadow-[0_12px_36px_-10px_rgba(168,85,247,0.45)]',
        buttonAccent: 'bg-gradient-to-r from-[#7C3AED] to-[#DB2777] hover:opacity-95',
      };
  }
}

interface LabEnvironmentBackdropProps {
  theme: LabThemeId;
  experimentId?: ExperimentId;
  envState: LabEnvState;
  children: React.ReactNode;
}

function phTint(ph?: number, hasIndicator?: boolean): string {
  if (!hasIndicator || ph === undefined) return '#06B6D4';
  if (ph < 3) return '#FF3B5C';
  if (ph < 5.5) return '#FF7A18';
  if (ph < 6.6) return '#FACC15';
  if (ph <= 7.5) return '#10F59D';
  if (ph < 10.5) return '#00D4FF';
  return '#C026D3';
}

const PLANET_PALETTES: Record<
  string,
  { main: string; band: string; rim: string; ring: boolean; fact: string }
> = {
  earth: {
    main: '#1D4ED8',
    band: '#10B981',
    rim: '#38BDF8',
    ring: false,
    fact: 'Earth pulls objects down at 9.81 m/s² — the gravity you feel every single day!',
  },
  moon: {
    main: '#64748B',
    band: '#94A3B8',
    rim: '#E2E8F0',
    ring: false,
    fact: 'The Moon’s gravity (1.62 m/s²) is about 1/6th of Earth’s, letting astronauts leap high!',
  },
  mars: {
    main: '#C2410C',
    band: '#EA580C',
    rim: '#FDBA74',
    ring: false,
    fact: 'Mars is smaller than Earth, giving it a gentler pull of 3.71 m/s².',
  },
  jupiter: {
    main: '#D97706',
    band: '#9A3412',
    rim: '#FDE68A',
    ring: false,
    fact: 'Jupiter is giant! Its gravity (24.79 m/s²) makes you feel about 2.5× heavier than on Earth.',
  },
  saturn: {
    main: '#CA8A04',
    band: '#A16207',
    rim: '#FEF08A',
    ring: true,
    fact: 'Saturn’s icy rings span 282,000 km wide, yet gravity at its clouds is close to Earth (10.44 m/s²).',
  },
  mercury: {
    main: '#57534E',
    band: '#78716C',
    rim: '#D6D3D1',
    ring: false,
    fact: 'Mercury is tiny and dense, so its gravity (3.70 m/s²) almost matches Mars.',
  },
};

export const LabEnvironmentBackdrop: React.FC<LabEnvironmentBackdropProps> = ({
  theme,
  experimentId,
  envState,
  children,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeFact, setActiveFact] = useState<EnvFact | null>(null);

  const isGravity = experimentId === 'gravity';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 12 });
  };

  const bgGradient = useMemo(() => {
    if (isGravity) {
      return 'bg-[linear-gradient(135deg,#07143A_0%,#11317D_42%,#3B1E8C_78%,#0B5E7E_100%)]';
    }
    switch (theme) {
      case 'volcano':
        return envState.erupting
          ? 'bg-[linear-gradient(155deg,#1D0B0E_0%,#5C1410_34%,#A62D0C_66%,#E25A14_100%)]'
          : 'bg-[linear-gradient(155deg,#1C1216_0%,#471915_38%,#8F2F12_72%,#C95B16_100%)]';
      case 'chemistry':
        return 'bg-[linear-gradient(135deg,#091E4A_0%,#0B4F8A_38%,#4C1D95_76%,#86198F_100%)]';
      case 'physics':
        return 'bg-[linear-gradient(135deg,#081A45_0%,#0F44A6_42%,#4C1D95_78%,#0E7490_100%)]';
      case 'space':
        return envState.launched
          ? 'bg-[linear-gradient(160deg,#030719_0%,#0B1648_38%,#361677_72%,#6B1D5C_100%)]'
          : 'bg-[linear-gradient(160deg,#060E2B_0%,#102561_40%,#431C87_76%,#7E2261_100%)]';
      case 'biology':
        return 'bg-[linear-gradient(135deg,#042E36_0%,#047857_42%,#0E7490_78%,#4338CA_100%)]';
      case 'genetics':
        return 'bg-[linear-gradient(135deg,#1A0F44_0%,#5B21B6_40%,#9D174D_74%,#0E7490_100%)]';
    }
  }, [theme, isGravity, envState.erupting, envState.launched]);

  const showFact = (title: string, body: string) => {
    setActiveFact({ title, body });
  };

  /* ------------------------------------------------------------------ */
  /*  1. VOLCANO LAB — Dramatic fiery erupting volcano & lava world     */
  /* ------------------------------------------------------------------ */
  const renderVolcanoWorld = () => {
    const erupting = Boolean(envState.erupting);
    const pressure = envState.gasPressure ?? 145;
    const viscosity = envState.viscosity ?? 55;
    const lavaDur = `${Math.max(0.75, 1.15 + (viscosity / 100) * 2.8).toFixed(1)}s`;
    const smokeDur = `${Math.max(1.8, 4.8 - (pressure / 240) * 2.6).toFixed(1)}s`;

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant glowing fiery sky orbs */}
        <div
          className="absolute -top-20 left-[12%] w-[42vw] h-[42vw] rounded-full blur-3xl vs-animate-haze"
          style={{
            background: erupting
              ? 'radial-gradient(circle, rgba(255,140,20,0.55) 0%, rgba(239,68,68,0.2) 55%, transparent 75%)'
              : 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(220,38,38,0.16) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute bottom-[-8%] right-[-4%] w-[48vw] h-[48vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background:
              'radial-gradient(circle, rgba(255,95,20,0.65) 0%, rgba(250,204,21,0.22) 45%, transparent 72%)',
          }}
        />

        {/* Floating glowing ash & embers across the whole backdrop */}
        {[
          [8, 12], [18, 28], [32, 8], [48, 16], [62, 10], [74, 24], [86, 14], [93, 32],
          [14, 58], [6, 76], [88, 52], [95, 70],
        ].map(([left, top], i) => (
          <div
            key={`vash-${i}`}
            className={i % 2 === 0 ? 'vs-animate-ash' : 'vs-animate-ember'}
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: i % 3 === 0 ? 7 : 5,
              height: i % 3 === 0 ? 7 : 5,
              borderRadius: '9999px',
              backgroundColor: i % 2 === 0 ? '#FDE047' : '#FF5A1F',
              boxShadow: i % 2 === 0 ? '0 0 10px #FDE047' : '0 0 12px #FF5A1F',
              animationDelay: `${i * 0.4}s`,
              animationDuration: i % 2 === 0 ? '5.5s' : '3.1s',
            }}
          />
        ))}

        {/* Layered distant jagged mountain ridges */}
        <svg
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-[36vh]"
          style={{ transform: `translate3d(${parallax.x * -0.3}px, 0, 0)` }}
        >
          <path
            d="M0,340 L0,180 L140,80 L280,190 L460,95 L630,210 L820,105 L1020,200 L1220,75 L1440,170 L1440,340 Z"
            fill="#2B1114"
            opacity="0.72"
          />
          <path
            d="M0,340 L0,230 L210,150 L390,250 L580,175 L790,255 L1000,155 L1210,230 L1440,190 L1440,340 Z"
            fill="#18090C"
            opacity="0.88"
          />
          {/* Glowing magma cracks along bottom terrain */}
          <path
            d="M40,330 Q120,295 210,322 T420,310 T650,328"
            fill="none"
            stroke="#FF6B1A"
            strokeWidth="4"
            strokeDasharray="24 14"
            className="vs-animate-lava"
          />
        </svg>

        {/* Left Flank: Glowing magma geyser & volcanic rock spire */}
        <div
          className="hidden md:block absolute -left-8 bottom-0 w-[260px] lg:w-[320px] h-[340px] pointer-events-auto"
          style={{ transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * -0.3}px, 0)` }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={`left-ember-${i}`}
              className="absolute left-[38%] bottom-[42%] w-2.5 h-2.5 rounded-full bg-yellow-300 shadow-[0_0_14px_#FF7A18] vs-animate-ember"
              style={{ animationDelay: `${i * 0.7}s`, marginLeft: `${(i - 1) * 18}px` }}
            />
          ))}
          <svg viewBox="0 0 280 320" className="w-full h-full">
            <defs>
              <linearGradient id="leftVolcGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3F1D20" />
                <stop offset="100%" stopColor="#17080B" />
              </linearGradient>
            </defs>
            <polygon
              points="-10,320 95,120 148,120 260,320"
              fill="url(#leftVolcGrad)"
              stroke="#EA580C"
              strokeOpacity="0.55"
              strokeWidth="2"
              className="cursor-pointer"
              onClick={() =>
                showFact(
                  'Secondary Lava Vent',
                  'Pressure underground often forces lava out through side cracks called fissure vents, forming smaller steaming cones beside the main volcano!'
                )
              }
            />
            <ellipse cx="121" cy="120" rx="22" ry="6" fill="#FF9A1F" className="vs-animate-pulse-soft" />
            <path
              d="M115,122 Q105,175 82,225 T42,315"
              fill="none"
              stroke="#FF5A1F"
              strokeWidth={erupting ? 7 : 5}
              strokeDasharray="16 10"
              className="vs-animate-lava"
              style={{ animationDuration: lavaDur }}
            />
            <path
              d="M130,122 Q155,175 168,235 T210,316"
              fill="none"
              stroke="#FDE047"
              strokeWidth="3.5"
              strokeDasharray="12 10"
              className="vs-animate-lava"
              style={{ animationDuration: lavaDur }}
            />
          </svg>
        </div>

        {/* Right Flank: HUGE Dramatic Erupting Stratovolcano */}
        <div
          className="hidden sm:block absolute -right-10 bottom-0 w-[340px] md:w-[440px] lg:w-[540px] h-[440px] pointer-events-auto"
          style={{ transform: `translate3d(${parallax.x * -0.9}px, ${parallax.y * -0.4}px, 0)` }}
        >
          {/* Billowing smoke clouds */}
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={`vsmoke-${i}`}
              className="absolute left-[46%] top-[24%] rounded-full vs-animate-smoke pointer-events-none"
              style={{
                width: erupting ? 88 : 58,
                height: erupting ? 88 : 58,
                background:
                  i % 2 === 0
                    ? 'radial-gradient(circle, rgba(255,130,45,0.45) 0%, rgba(55,35,38,0.65) 65%)'
                    : 'radial-gradient(circle, rgba(120,105,108,0.6) 0%, rgba(32,20,24,0.72) 70%)',
                animationDuration: smokeDur,
                animationDelay: `${i * 0.75}s`,
              }}
            />
          ))}

          {/* Flying glowing embers from crater */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={`vember-${i}`}
              className="absolute left-[50%] top-[28%] w-2.5 h-2.5 rounded-full vs-animate-ember pointer-events-none"
              style={{
                backgroundColor: i % 2 === 0 ? '#FDE047' : '#FF5A1F',
                boxShadow: '0 0 14px #FF6B1A',
                animationDuration: erupting ? '1.9s' : '3.2s',
                animationDelay: `${i * 0.35}s`,
                marginLeft: `${(i - 3) * 16}px`,
              }}
            />
          ))}

          <svg viewBox="0 0 500 400" className="w-full h-full">
            <defs>
              <radialGradient id="craterHalo" cx="50%" cy="30%" r="48%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity={erupting ? '0.95' : '0.68'} />
                <stop offset="45%" stopColor="#FF5A1F" stopOpacity={erupting ? '0.58' : '0.32'} />
                <stop offset="100%" stopColor="#FF3B00" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="mainVolcBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4A2525" />
                <stop offset="55%" stopColor="#261318" />
                <stop offset="100%" stopColor="#12090D" />
              </linearGradient>
              <linearGradient id="lavaStreamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="45%" stopColor="#FF7A18" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>

            {/* Bright fiery crater halo */}
            <circle cx="252" cy="118" r={erupting ? 115 : 88} fill="url(#craterHalo)" />

            {/* Volcano main cone */}
            <polygon
              points="12,400 205,120 296,120 492,400"
              fill="url(#mainVolcBody)"
              stroke="#FF7A18"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              className="cursor-pointer"
              onClick={() =>
                showFact(
                  'Magma Chamber Inside',
                  `Deep beneath this volcano sits glowing molten rock! Gas pressure is currently ${pressure} MPa — crank it higher to see more dramatic eruptions and sparks.`
                )
              }
            />

            {/* Highlighted rocky ridges */}
            <polygon points="205,120 250,120 140,400 68,400" fill="#5A2A27" opacity="0.45" />
            <polygon points="256,120 296,120 440,400 365,400" fill="#0E0709" opacity="0.55" />

            {/* Glowing golden-orange crater opening */}
            <ellipse
              cx="250"
              cy="120"
              rx="48"
              ry="14"
              fill="#FF5A1F"
              stroke="#FDE047"
              strokeWidth="3"
              className="vs-animate-pulse-soft cursor-pointer"
              onClick={() =>
                showFact(
                  'Active Crater Vent',
                  `Lava bursts out of this glowing crater at 700–1,200 °C! ${
                    erupting ? 'An active eruption is blasting ash skyward right now.' : 'Press Trigger Eruption to watch it blast off!'
                  }`
                )
              }
            />

            {/* Multiple animated bright lava rivers */}
            <path
              d="M226,124 Q192,192 152,265 T88,395"
              fill="none"
              stroke="url(#lavaStreamGrad)"
              strokeWidth={erupting ? 12 : 7}
              strokeLinecap="round"
              strokeDasharray="24 12"
              className="vs-animate-lava cursor-pointer"
              style={{ animationDuration: lavaDur }}
              onClick={() =>
                showFact(
                  'Flowing Lava River',
                  `Current viscosity (thickness) is ${viscosity}%. Higher viscosity moves slowly like thick honey; lower viscosity races fast like hot syrup!`
                )
              }
            />
            <path
              d="M254,126 Q268,200 245,275 T225,396"
              fill="none"
              stroke="#FEF08A"
              strokeWidth={erupting ? 8 : 5}
              strokeLinecap="round"
              strokeDasharray="18 14"
              className="vs-animate-lava"
              style={{ animationDuration: lavaDur }}
            />
            <path
              d="M276,124 Q316,198 352,272 T418,394"
              fill="none"
              stroke="url(#lavaStreamGrad)"
              strokeWidth={erupting ? 10 : 6}
              strokeLinecap="round"
              strokeDasharray="22 12"
              className="vs-animate-lava"
              style={{ animationDuration: lavaDur }}
            />
          </svg>
        </div>

        <button
          type="button"
          onClick={() =>
            showFact(
              'Active Volcanic Landscape',
              'Every slider you move inside the Volcano Lab makes the surrounding volcano react live — higher gas pressure boosts smoke and embers, while viscosity changes lava flow speed!'
            )
          }
          className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-4 left-4 pointer-events-auto px-3.5 py-2 rounded-xl bg-white/95 border border-orange-300 text-xs font-semibold text-[#102A56] hover:border-orange-500 cursor-pointer shadow-lg"
        >
          <Info className="w-3.5 h-3.5 text-orange-600" />
          <span>Click volcano or lava to inspect</span>
        </button>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  2. CHEMISTRY LAB — Colorful bubbling flasks, neon glow & molecules */
  /* ------------------------------------------------------------------ */
  const renderChemistryWorld = () => {
    const liquidColor = phTint(envState.ph, envState.hasIndicator);
    const bubbleDur = envState.stirring ? '1.6s' : '3.0s';

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant cyan, magenta, purple & emerald glow blooms */}
        <div
          className="absolute -top-24 -left-20 w-[44vw] h-[44vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.48) 0%, rgba(56,189,248,0.12) 60%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-[18%] -right-24 w-[42vw] h-[42vw] rounded-full blur-3xl vs-animate-haze"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.48) 0%, rgba(168,85,247,0.22) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-[30%] w-[45vw] h-[35vw] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(16,245,157,0.38) 0%, transparent 70%)',
          }}
        />

        {/* Subtle glowing hex science grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Floating glowing particles/bubbles */}
        {[
          [10, 20, '#00D4FF'], [22, 46, '#EC4899'], [38, 12, '#10F59D'], [64, 15, '#A855F7'],
          [78, 38, '#00D4FF'], [90, 22, '#FACC15'], [15, 78, '#10F59D'], [85, 76, '#EC4899'],
        ].map(([left, top, color], i) => (
          <div
            key={`chem-orb-${i}`}
            className="vs-animate-float-x"
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: 10 + (i % 3) * 5,
              height: 10 + (i % 3) * 5,
              borderRadius: '9999px',
              backgroundColor: color as string,
              opacity: 0.55,
              boxShadow: `0 0 14px ${color}`,
              animationDelay: `${i * 0.55}s`,
            }}
          />
        ))}

        {/* Left Flank: LARGE Glowing Erlenmeyer Flask + Neon Test Tube Rack */}
        <div
          className="hidden md:block absolute left-2 bottom-2 w-[230px] lg:w-[270px] h-[360px] pointer-events-auto"
          style={{ transform: `translate3d(${parallax.x * 0.65}px, ${parallax.y * -0.35}px, 0)` }}
        >
          {/* Rising colorful vapor curls */}
          {[0, 1, 2].map((i) => (
            <div
              key={`cvap-${i}`}
              className="absolute left-[42%] top-[28%] w-10 h-10 rounded-full blur-md vs-animate-vapor"
              style={{
                backgroundColor: i % 2 === 0 ? 'rgba(0,212,255,0.55)' : 'rgba(236,72,153,0.5)',
                animationDelay: `${i * 1.1}s`,
              }}
            />
          ))}
          <svg viewBox="0 0 240 340" className="w-full h-full drop-shadow-[0_0_24px_rgba(0,212,255,0.45)]">
            {/* Test Tube Rack behind/left */}
            <g
              className="cursor-pointer"
              onClick={() =>
                showFact(
                  'Vibrant Test Tubes',
                  'Different chemicals absorb and reflect different colors of light — helping chemists tell samples apart at a glance!'
                )
              }
            >
              {[18, 48, 78].map((x, idx) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="150"
                    width="20"
                    height="120"
                    rx="10"
                    fill="rgba(255,255,255,0.22)"
                    stroke="#BAE6FD"
                    strokeWidth="2.5"
                  />
                  <rect
                    x={x + 3}
                    y={192 - idx * 10}
                    width="14"
                    height={75 + idx * 10}
                    rx="7"
                    fill={['#EC4899', '#10F59D', '#A855F7'][idx]}
                  />
                </g>
              ))}
              <rect x="6" y="254" width="106" height="16" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            </g>

            {/* Giant Erlenmeyer Flask */}
            <g
              className="cursor-pointer"
              onClick={() =>
                showFact(
                  'Reaction Flask (pH Reactive!)',
                  `This glowing flask mirrors your beaker’s pH! Right now its reaction glow responds to pH ${(envState.ph ?? 7).toFixed(1)}.`
                )
              }
            >
              <path
                d="M128,88 H168 V146 L220,276 A14,14 0 0 1 207,295 H89 A14,14 0 0 1 76,276 L128,146 Z"
                fill="rgba(255,255,255,0.2)"
                stroke="#E0F2FE"
                strokeWidth="3.5"
              />
              <path
                d="M106,204 H190 L216,274 A10,10 0 0 1 206,289 H90 A10,10 0 0 1 80,274 Z"
                fill={liquidColor}
                opacity="0.92"
                className="transition-colors duration-500"
              />
              <ellipse cx="148" cy="204" rx="42" ry="8" fill="#FFFFFF" opacity="0.4" />
              {[122, 145, 168, 134, 158].map((cx, idx) => (
                <circle
                  key={`fb-${idx}`}
                  cx={cx}
                  cy="265"
                  r={4 + (idx % 3) * 2}
                  fill="#FFFFFF"
                  className="vs-animate-bubble"
                  style={{ animationDuration: bubbleDur, animationDelay: `${idx * 0.45}s` }}
                />
              ))}
              {/* Rim highlight */}
              <rect x="120" y="78" width="56" height="10" rx="5" fill="#E0F2FE" />
            </g>
          </svg>
        </div>

        {/* Right Flank: Rotating Glowing Molecule + LARGE Bubbling Beaker */}
        <div
          className="hidden sm:block absolute right-2 top-16 w-[180px] lg:w-[210px] h-[180px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.8}px, ${parallax.y * -0.5}px, 0)` }}
          onClick={() =>
            showFact(
              'Floating Molecules',
              'Every liquid inside your beaker is made of billions of invisible molecules bouncing around, swapping H⁺ and OH⁻ ions!'
            )
          }
        >
          <svg viewBox="0 0 180 180" className="w-full h-full vs-animate-spin-slow drop-shadow-[0_0_20px_rgba(168,85,247,0.6)]">
            <polygon points="90,20 150,55 150,125 90,160 30,125 30,55" fill="rgba(168,85,247,0.18)" stroke="#00D4FF" strokeWidth="4" />
            <circle cx="90" cy="20" r="12" fill="#EC4899" />
            <circle cx="150" cy="55" r="10" fill="#10F59D" />
            <circle cx="150" cy="125" r="12" fill="#00D4FF" />
            <circle cx="90" cy="160" r="10" fill="#FACC15" />
            <circle cx="30" cy="125" r="12" fill="#A855F7" />
            <circle cx="30" cy="55" r="10" fill="#38BDF8" />
            <circle cx="90" cy="90" r="18" fill="#FFFFFF" opacity="0.9" />
            <circle cx="90" cy="90" r="11" fill={liquidColor} />
          </svg>
        </div>

        <div
          className="hidden md:block absolute right-4 bottom-2 w-[210px] lg:w-[240px] h-[270px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.55}px, 0, 0)` }}
          onClick={() =>
            showFact(
              'Indicator Reaction Beaker',
              `Watch this beaker glow brighter as you add Universal Indicator inside the lab! ${
                envState.hasIndicator
                  ? `Showing live color for pH ${(envState.ph ?? 7).toFixed(1)}.`
                  : 'Add Indicator in the lab to trigger vivid color shifts.'
              }`
            )
          }
        >
          {[0, 1, 2].map((i) => (
            <div
              key={`rvap-${i}`}
              className="absolute left-[40%] top-[10%] w-9 h-9 rounded-full blur-md vs-animate-vapor"
              style={{
                backgroundColor: liquidColor,
                opacity: 0.55,
                animationDelay: `${i * 0.9}s`,
              }}
            />
          ))}
          <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-[0_0_24px_rgba(236,72,153,0.45)]">
            <path
              d="M36,44 H164 V196 A20,20 0 0 1 144,216 H56 A20,20 0 0 1 36,196 Z"
              fill="rgba(255,255,255,0.2)"
              stroke="#E0F2FE"
              strokeWidth="4"
            />
            <rect
              x="42"
              y="108"
              width="116"
              height="102"
              rx="14"
              fill={liquidColor}
              opacity="0.92"
              className="transition-colors duration-500"
            />
            {[62, 84, 106, 128, 144].map((cx, idx) => (
              <circle
                key={`rb-${idx}`}
                cx={cx}
                cy="185"
                r={5 + (idx % 3) * 2}
                fill="#FFFFFF"
                className="vs-animate-bubble"
                style={{ animationDuration: bubbleDur, animationDelay: `${idx * 0.38}s` }}
              />
            ))}
            {[80, 120, 160].map((y) => (
              <line key={y} x1="38" y1={y} x2="62" y2={y} stroke="#FFFFFF" strokeWidth="2" opacity="0.65" />
            ))}
          </svg>
        </div>

        {/* Sleek bottom laboratory bench bar */}
        <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-r from-cyan-500/70 via-purple-600/80 to-pink-500/75 border-t border-white/40" />
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  3. PHYSICS & GRAVITY LAB — Electric cyan, purple, force arcs       */
  /* ------------------------------------------------------------------ */
  const renderPhysicsOrGravityWorld = () => {
    const active = Boolean(envState.isMoving || (envState.currentA && envState.currentA > 0.05));
    const speedDur = `${Math.max(1.4, 4.5 - ((envState.currentA ?? envState.accelMs2 ?? 0) * 0.4)).toFixed(1)}s`;
    const pKey = (envState.planetId ?? 'earth').toLowerCase();
    const pInfo = PLANET_PALETTES[pKey] ?? PLANET_PALETTES.earth;

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant electric cyan & purple energy blooms */}
        <div
          className="absolute -top-24 left-[18%] w-[45vw] h-[45vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.5) 0%, rgba(37,99,235,0.2) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute -bottom-24 right-[8%] w-[44vw] h-[44vw] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.52) 0%, rgba(45,212,191,0.18) 55%, transparent 75%)',
          }}
        />

        {/* Luminous blueprint coordinate grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.45) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
            transform: `translate3d(${parallax.x * -0.25}px, ${parallax.y * -0.25}px, 0)`,
          }}
        />

        {/* Floating glowing particles */}
        {[
          [8, 18], [20, 62], [35, 14], [68, 12], [86, 26], [92, 68], [14, 84], [78, 86],
        ].map(([left, top], i) => (
          <div
            key={`phys-dot-${i}`}
            className="vs-animate-twinkle"
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: i % 2 === 0 ? 8 : 6,
              height: i % 2 === 0 ? 8 : 6,
              borderRadius: '9999px',
              backgroundColor: i % 2 === 0 ? '#22D3EE' : '#C084FC',
              boxShadow: i % 2 === 0 ? '0 0 12px #22D3EE' : '0 0 12px #C084FC',
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}

        {/* Left Flank: Gravity Planet OR Floating Energy Sphere & Force Arrows */}
        <div
          className="hidden md:block absolute -left-4 top-28 w-[220px] lg:w-[260px] h-[260px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * 0.7}px, ${parallax.y * -0.4}px, 0)` }}
          onClick={() =>
            showFact(
              isGravity ? `${envState.planetName ?? 'Planet'} Gravity Field` : 'Force Vectors & Motion',
              isGravity
                ? pInfo.fact
                : 'Arrows show both the direction and strength of invisible forces like voltage push, friction grip, and gravity!'
            )
          }
        >
          {isGravity ? (
            <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_0_24px_rgba(6,182,212,0.55)]">
              <circle cx="110" cy="110" r="88" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeDasharray="8 8" className="vs-animate-spin-slow" />
              <circle cx="110" cy="110" r="68" fill="none" stroke="#A78BFA" strokeWidth="2" opacity="0.8" />
              <circle cx="110" cy="110" r="46" fill={pInfo.main} />
              <circle cx="96" cy="96" r="42" fill={pInfo.rim} opacity="0.28" />
              {pInfo.ring && (
                <ellipse cx="110" cy="110" rx="82" ry="18" fill="none" stroke="#FDE047" strokeWidth="5" transform="rotate(-14 110 110)" />
              )}
              {/* Orbiting test sphere */}
              <g className="vs-animate-spin-rev" style={{ transformOrigin: '110px 110px' }}>
                <circle cx="110" cy="22" r="10" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2" />
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_0_22px_rgba(56,189,248,0.6)]">
              <circle cx="110" cy="110" r="84" fill="none" stroke="#22D3EE" strokeWidth="3" strokeDasharray="12 8" className="vs-animate-spin-slow" style={{ animationDuration: active ? speedDur : '14s' }} />
              <circle cx="110" cy="110" r="56" fill="none" stroke="#A855F7" strokeWidth="3" strokeDasharray="6 6" className="vs-animate-spin-rev" />
              <circle cx="110" cy="110" r="24" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" className="vs-animate-pulse-soft" />
              {/* Glowing force vector arrows */}
              <path d="M110,80 L110,24 M100,36 L110,24 L120,36" stroke="#2DD4BF" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M140,110 L196,110 M184,100 L196,110 L184,120" stroke="#FDE047" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          )}
        </div>

        {/* Right Flank: Giant Orbital Gravity Well / Electromagnetic Rings */}
        <div
          className="hidden sm:block absolute -right-8 top-24 w-[280px] lg:w-[340px] h-[340px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.8}px, ${parallax.y * -0.5}px, 0)` }}
          onClick={() =>
            showFact(
              isGravity ? 'Curved Gravity Well' : 'Invisible Energy Field',
              isGravity
                ? 'Big planets bend space harder, pulling falling objects faster! Try comparing Jupiter with the Moon inside the drop tower.'
                : 'Electric current and mechanical forces both flow along invisible fields — watch the rings spin faster when current or acceleration rises!'
            )
          }
        >
          <svg viewBox="0 0 280 280" className="w-full h-full drop-shadow-[0_0_26px_rgba(139,92,246,0.6)]">
            <ellipse cx="140" cy="140" rx="120" ry="44" fill="none" stroke="#22D3EE" strokeWidth="3" transform="rotate(-24 140 140)" className="vs-animate-spark" strokeDasharray="18 10" />
            <ellipse cx="140" cy="140" rx="120" ry="44" fill="none" stroke="#C084FC" strokeWidth="3" transform="rotate(32 140 140)" className="vs-animate-spark" strokeDasharray="14 12" />
            <circle cx="140" cy="140" r="62" fill="none" stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="8 8" className="vs-animate-spin-slow" style={{ animationDuration: active ? speedDur : '16s' }} />
            <circle cx="140" cy="140" r="32" fill="url(#physCoreGrad)" className="vs-animate-pulse-soft" />
            <defs>
              <radialGradient id="physCoreGrad">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#7C3AED" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Luminous floating physics formulas along edges */}
        <span className="hidden lg:block absolute bottom-6 left-8 font-mono text-sm font-bold text-cyan-200 drop-shadow-[0_0_10px_#22D3EE] vs-animate-drift">
          {isGravity ? 'W = m × g  ·  h = ½ g t²' : 'V = I × R  ·  F = m × a'}
        </span>
        <span className="hidden lg:block absolute bottom-6 right-8 font-mono text-sm font-bold text-purple-200 drop-shadow-[0_0_10px_#A855F7] vs-animate-drift">
          {isGravity ? 'g_earth = 9.81 m/s²' : 'E = ½ m v²  ·  P = V × I'}
        </span>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  4. SPACE & ROCKET LAB — Nebula, spiral galaxy, ringed planet &     */
  /*     detailed launching rocket                                        */
  /* ------------------------------------------------------------------ */
  const renderSpaceWorld = () => {
    const launched = Boolean(envState.launched);

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant purple, blue, orange & magenta nebula clouds */}
        <div
          className="absolute -top-24 -left-16 w-[48vw] h-[48vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.58) 0%, rgba(56,189,248,0.22) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute bottom-[-14%] right-[-8%] w-[52vw] h-[46vw] rounded-full blur-3xl vs-animate-haze"
          style={{
            background: launched
              ? 'radial-gradient(circle, rgba(249,115,22,0.65) 0%, rgba(236,72,153,0.28) 48%, transparent 75%)'
              : 'radial-gradient(circle, rgba(249,115,22,0.42) 0%, rgba(124,58,237,0.25) 55%, transparent 75%)',
          }}
        />

        {/* Twinkling bright starfield */}
        {[
          [5, 10], [14, 24], [24, 9], [36, 18], [48, 6], [62, 14], [74, 8], [86, 20],
          [94, 12], [11, 48], [8, 72], [89, 44], [93, 76], [28, 86], [71, 88], [52, 92],
        ].map(([left, top], i) => (
          <div
            key={`sp-star-${i}`}
            className="vs-animate-twinkle"
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: i % 3 === 0 ? 5 : 3.5,
              height: i % 3 === 0 ? 5 : 3.5,
              borderRadius: '9999px',
              backgroundColor: i % 4 === 0 ? '#7DD3FC' : '#FFFFFF',
              boxShadow: '0 0 10px rgba(255,255,255,0.9)',
              animationDelay: `${i * 0.25}s`,
              animationDuration: launched ? '1.2s' : '2.8s',
            }}
          />
        ))}

        {/* Spiral Galaxy top center-left */}
        <svg
          viewBox="0 0 140 140"
          className="hidden md:block absolute top-14 left-[18%] w-28 h-28 opacity-75 vs-animate-spin-slow"
        >
          <ellipse cx="70" cy="70" rx="56" ry="20" fill="none" stroke="#C084FC" strokeWidth="3" transform="rotate(-18 70 70)" />
          <ellipse cx="70" cy="70" rx="38" ry="12" fill="none" stroke="#38BDF8" strokeWidth="2.5" transform="rotate(-18 70 70)" />
          <circle cx="70" cy="70" r="10" fill="#FEF08A" />
        </svg>

        {/* Left Flank: LARGE Ringed Planet */}
        <div
          className="hidden md:block absolute -left-8 top-32 w-[260px] lg:w-[310px] h-[240px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * 0.65}px, ${parallax.y * -0.4}px, 0)` }}
          onClick={() =>
            showFact(
              'Explore Beyond Earth',
              launched
                ? `Your rocket is climbing at ${(envState.altitudeKm ?? 0).toFixed(1)} km! Notice how the glowing exhaust lights up the space sky.`
                : 'Planets circle the Sun because gravity pulls inward while their sideways speed keeps them in orbit!'
            )
          }
        >
          <svg viewBox="0 0 280 220" className="w-full h-full drop-shadow-[0_0_28px_rgba(56,189,248,0.55)]">
            <defs>
              <linearGradient id="spPlanetGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#581C87" />
              </linearGradient>
            </defs>
            <ellipse cx="140" cy="110" rx="112" ry="26" fill="none" stroke="#FDE047" strokeWidth="6" opacity="0.82" transform="rotate(-16 140 110)" />
            <circle cx="140" cy="110" r="58" fill="url(#spPlanetGrad)" />
            <path d="M90,104 Q140,86 190,102" fill="none" stroke="#A78BFA" strokeWidth="8" opacity="0.45" />
            <path d="M92,126 Q140,142 186,124" fill="none" stroke="#22D3EE" strokeWidth="6" opacity="0.4" />
            <g className="vs-animate-spin-rev" style={{ transformOrigin: '140px 110px' }}>
              <circle cx="242" cy="84" r="10" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* Right Flank: HUGE Detailed Launching Rocket */}
        <div
          className="hidden sm:block absolute right-1 bottom-0 w-[180px] lg:w-[220px] h-[460px] pointer-events-auto cursor-pointer"
          style={{
            transform: `translate3d(${parallax.x * -0.75}px, ${launched ? -28 : 0}px, 0)`,
            transition: 'transform 0.9s ease-out',
          }}
          onClick={() =>
            showFact(
              'Rocket Propulsion',
              'Blast hot gas straight down and the rocket shoots straight up! Press Launch Rocket to watch its bright flame roar and fuel burn down.'
            )
          }
        >
          {/* Launch smoke clouds */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`rsmk-${i}`}
              className="absolute left-[42%] bottom-2 w-16 h-16 rounded-full blur-md vs-animate-smoke"
              style={{
                backgroundColor: launched ? 'rgba(255,190,120,0.65)' : 'rgba(226,232,240,0.38)',
                animationDuration: launched ? '1.8s' : '3.8s',
                animationDelay: `${i * 0.5}s`,
                marginLeft: `${(i - 1.5) * 14}px`,
              }}
            />
          ))}

          <svg viewBox="0 0 180 420" className="w-full h-full drop-shadow-[0_0_24px_rgba(249,115,22,0.55)]">
            {/* Animated Fiery Exhaust Plume */}
            <g className="vs-animate-flame" style={{ transformOrigin: '90px 268px' }}>
              <polygon
                points="68,268 112,268 90,395"
                fill="#FF5A1F"
                opacity={launched ? 0.98 : 0.82}
              />
              <polygon
                points="76,268 104,268 90,355"
                fill="#FDE047"
                opacity="0.95"
              />
            </g>
            {/* Fins */}
            <polygon points="56,220 26,274 58,262" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            <polygon points="124,220 154,274 122,262" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            {/* Main white fuselage */}
            <rect x="60" y="96" width="60" height="162" rx="8" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="2.5" />
            {/* Vibrant stripes */}
            <rect x="60" y="132" width="60" height="16" fill="#2563EB" />
            <rect x="60" y="218" width="60" height="18" fill="#8B5CF6" />
            {/* Cockpit window */}
            <circle cx="90" cy="176" r="14" fill="#0EA5E9" stroke="#1E293B" strokeWidth="4" />
            <circle cx="86" cy="172" r="4" fill="#FFFFFF" opacity="0.85" />
            {/* Pointed Nose Cone */}
            <path d="M60,98 Q90,12 120,98 Z" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
            {/* Engine Bell */}
            <polygon points="72,258 108,258 114,272 66,272" fill="#334155" />
          </svg>
        </div>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  5. BIOLOGY & HUMAN BODY LAB — Vibrant living microscopic world     */
  /* ------------------------------------------------------------------ */
  const renderBiologyWorld = () => {
    const bpm = envState.heartRate ?? 72;
    const pulseDur = `${Math.max(0.45, 60 / Math.max(40, bpm)).toFixed(2)}s`;

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant emerald, turquoise, pink & purple glowing halos */}
        <div
          className="absolute -top-20 -left-20 w-[44vw] h-[44vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.58) 0%, rgba(20,184,166,0.2) 58%, transparent 75%)',
          }}
        />
        <div
          className="absolute bottom-[-12%] right-[-6%] w-[44vw] h-[44vw] rounded-full blur-3xl vs-animate-haze"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(168,85,247,0.25) 55%, transparent 75%)',
          }}
        />

        {/* Floating glowing microorganisms & oxygen bubbles */}
        {[
          [12, 18, '#34D399'], [26, 78, '#22D3EE'], [45, 10, '#F472B6'], [70, 14, '#A78BFA'],
          [88, 22, '#34D399'], [18, 52, '#F472B6'], [84, 72, '#22D3EE'],
        ].map(([left, top, color], i) => (
          <div
            key={`bio-orb-${i}`}
            className="vs-animate-float-x"
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: 14 + (i % 3) * 8,
              height: 14 + (i % 3) * 8,
              borderRadius: '9999px',
              border: `2px solid ${color}`,
              backgroundColor: 'rgba(255,255,255,0.16)',
              boxShadow: `0 0 14px ${color}`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}

        {/* Left Flank: LARGE Detailed Pulsing Living Cell (synced to BPM!) */}
        <div
          className="hidden md:block absolute -left-8 bottom-12 w-[260px] lg:w-[300px] h-[300px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * 0.65}px, ${parallax.y * -0.35}px, 0)` }}
          onClick={() =>
            showFact(
              'Inside a Living Cell (Synced to Heart Rate!)',
              `This cell pulses at your exact heart rate (${bpm} BPM)! Its green outer membrane protects the purple nucleus (DNA control center) and pink mitochondria (energy makers).`
            )
          }
        >
          <svg
            viewBox="0 0 260 260"
            className="w-full h-full vs-animate-pulse-soft drop-shadow-[0_0_26px_rgba(16,185,129,0.58)]"
            style={{ animationDuration: pulseDur }}
          >
            {/* Outer glowing membrane */}
            <circle cx="130" cy="130" r="108" fill="rgba(16,185,129,0.3)" stroke="#5EEAD4" strokeWidth="6" />
            <circle cx="130" cy="130" r="92" fill="rgba(20,184,166,0.22)" stroke="#34D399" strokeWidth="2.5" strokeDasharray="8 6" />
            {/* Purple Nucleus */}
            <circle cx="122" cy="126" r="38" fill="#A855F7" stroke="#F0ABFC" strokeWidth="4" />
            <circle cx="114" cy="118" r="14" fill="#F472B6" />
            {/* Pink Mitochondria */}
            <ellipse cx="182" cy="96" rx="22" ry="11" fill="#EC4899" stroke="#FBCFE8" strokeWidth="2" transform="rotate(-32 182 96)" />
            <ellipse cx="82" cy="184" rx="20" ry="10" fill="#EC4899" stroke="#FBCFE8" strokeWidth="2" transform="rotate(24 82 184)" />
            {/* Cyan vesicles */}
            <circle cx="176" cy="172" r="12" fill="#22D3EE" />
            <circle cx="78" cy="82" r="9" fill="#FDE047" />
          </svg>
        </div>

        {/* Right Flank: Large Vertical Colorful DNA Strand + Floating Cell */}
        <div
          className="hidden sm:flex flex-col gap-3.5 items-center absolute right-6 top-24 pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.7}px, ${parallax.y * -0.4}px, 0)` }}
          onClick={() =>
            showFact(
              'DNA Powers Every Organ',
              'Inside every cell in your heart, lungs, and muscles sits a copy of your DNA telling that cell exactly what job to do!'
            )
          }
        >
          {[
            ['#34D399', '#F472B6'],
            ['#22D3EE', '#A855F7'],
            ['#F472B6', '#34D399'],
            ['#A855F7', '#22D3EE'],
            ['#34D399', '#FDE047'],
            ['#22D3EE', '#F472B6'],
            ['#F472B6', '#A855F7'],
            ['#34D399', '#22D3EE'],
          ].map(([c1, c2], idx) => (
            <div
              key={`bdna-${idx}`}
              className="flex items-center gap-1 vs-animate-helix-sway"
              style={{ animationDelay: `${idx * 0.28}s` }}
            >
              <span className="w-5 h-5 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.65)]" style={{ backgroundColor: c1 }} />
              <div className="w-16 lg:w-20 h-2 rounded-full opacity-90" style={{ background: `linear-gradient(90deg, ${c1}, #FFFFFF, ${c2})` }} />
              <span className="w-5 h-5 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.65)]" style={{ backgroundColor: c2 }} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /*  6. GENETICS LAB — Twin giant glowing DNA helices & chromosomes     */
  /* ------------------------------------------------------------------ */
  const renderGeneticsWorld = () => {
    const matched = envState.matchedBases ?? 0;

    const helixRungs = [
      ['A', 'T', '#06B6D4', '#EC4899'],
      ['C', 'G', '#A855F7', '#10F59D'],
      ['G', 'C', '#10F59D', '#A855F7'],
      ['T', 'A', '#EC4899', '#06B6D4'],
      ['A', 'T', '#06B6D4', '#EC4899'],
      ['C', 'G', '#A855F7', '#10F59D'],
      ['T', 'A', '#EC4899', '#06B6D4'],
      ['G', 'C', '#10F59D', '#A855F7'],
      ['A', 'T', '#06B6D4', '#EC4899'],
    ];

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Vibrant purple, cyan, hot pink & blue glow blooms */}
        <div
          className="absolute -top-24 -left-16 w-[46vw] h-[46vw] rounded-full blur-3xl vs-animate-pulse-soft"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.62) 0%, rgba(236,72,153,0.28) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute bottom-[-12%] right-[-8%] w-[48vw] h-[44vw] rounded-full blur-3xl vs-animate-haze"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.55) 0%, rgba(168,85,247,0.28) 55%, transparent 75%)',
          }}
        />

        {/* Floating glowing particles */}
        {[
          [14, 14, '#00D4FF'], [30, 86, '#EC4899'], [60, 10, '#A855F7'], [82, 16, '#10F59D'],
          [20, 48, '#FDE047'], [74, 84, '#00D4FF'], [92, 60, '#EC4899'],
        ].map(([left, top, color], i) => (
          <div
            key={`gen-pt-${i}`}
            className="vs-animate-twinkle"
            style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: 8,
              height: 8,
              borderRadius: '9999px',
              backgroundColor: color as string,
              boxShadow: `0 0 14px ${color}`,
              animationDelay: `${i * 0.35}s`,
            }}
          />
        ))}

        {/* Left Flank: Giant Colorful DNA Double Helix */}
        <div
          className="hidden md:flex flex-col gap-3 items-center absolute left-4 top-24 pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * -0.4}px, 0)` }}
          onClick={() =>
            showFact(
              'Glowing Double Helix',
              `DNA reads like a 4-letter recipe! You have matched ${matched}/8 pairs inside the sequencer — remember A–T and C–G always snap together.`
            )
          }
        >
          {helixRungs.map(([b1, b2, c1, c2], idx) => (
            <div
              key={`lh-${idx}`}
              className="flex items-center gap-1 vs-animate-helix-sway"
              style={{ animationDelay: `${idx * 0.25}s` }}
            >
              <span
                className="w-7 h-6 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                style={{ backgroundColor: c1 }}
              >
                {b1}
              </span>
              <div
                className="w-16 h-2 rounded-full"
                style={{ background: `linear-gradient(90deg, ${c1}, #FFFFFF, ${c2})` }}
              />
              <span
                className="w-7 h-6 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                style={{ backgroundColor: c2 }}
              >
                {b2}
              </span>
            </div>
          ))}
        </div>

        {/* Right Flank: Giant Floating X-Chromosome + Second DNA Helix */}
        <div
          className="hidden sm:block absolute right-6 top-20 w-[140px] lg:w-[170px] h-[170px] pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.8}px, ${parallax.y * -0.5}px, 0)` }}
          onClick={() =>
            showFact(
              'Chromosomes Pack Your DNA',
              'Inside each human cell, 2 meters of DNA gets coiled super tightly into 46 X-shaped chromosomes so it fits neatly inside the nucleus!'
            )
          }
        >
          <svg viewBox="0 0 140 140" className="w-full h-full vs-animate-drift drop-shadow-[0_0_24px_rgba(236,72,153,0.65)]">
            <path
              d="M36,22 Q70,68 104,22 M36,118 Q70,72 104,118"
              fill="none"
              stroke="#EC4899"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M36,22 Q70,68 104,22 M36,118 Q70,72 104,118"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="10 12"
            />
            <circle cx="70" cy="70" r="12" fill="#FDE047" />
          </svg>
        </div>

        <div
          className="hidden md:flex flex-col gap-3 items-center absolute right-4 bottom-8 pointer-events-auto cursor-pointer"
          style={{ transform: `translate3d(${parallax.x * -0.65}px, 0, 0)` }}
          onClick={() =>
            showFact(
              'Base-Pair Rule: A–T & C–G',
              'Each colorful bar represents a matching pair locked together by gentle chemical bonds — keeping your genetic code accurate!'
            )
          }
        >
          {helixRungs.slice(0, 6).map(([b1, b2, c1, c2], idx) => (
            <div
              key={`rh-${idx}`}
              className="flex items-center gap-1 vs-animate-helix-sway"
              style={{ animationDelay: `${0.6 + idx * 0.28}s` }}
            >
              <span
                className="w-7 h-6 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                style={{ backgroundColor: c2 }}
              >
                {b2}
              </span>
              <div
                className="w-16 h-2 rounded-full"
                style={{ background: `linear-gradient(90deg, ${c2}, #FFFFFF, ${c1})` }}
              />
              <span
                className="w-7 h-6 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                style={{ backgroundColor: c1 }}
              >
                {b1}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative min-h-[calc(100vh-4rem)] transition-colors duration-700 ${bgGradient}`}
    >
      {theme === 'volcano' && renderVolcanoWorld()}
      {theme === 'chemistry' && renderChemistryWorld()}
      {theme === 'physics' && renderPhysicsOrGravityWorld()}
      {theme === 'space' && (isGravity ? renderPhysicsOrGravityWorld() : renderSpaceWorld())}
      {theme === 'biology' && renderBiologyWorld()}
      {theme === 'genetics' && renderGeneticsWorld()}

      {/* Clean White Interactive Workspace floating sharply over the vibrant world */}
      <div className="relative z-10">{children}</div>

      {/* Dismissible Interactive Environment Popover */}
      {activeFact && (
        <div className="fixed bottom-5 left-5 z-50 max-w-sm bg-white rounded-2xl border-2 border-[#1677E8] shadow-2xl p-4 no-print">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <p className="font-display font-bold text-sm text-[#102A56] inline-flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#1677E8]" />
              {activeFact.title}
            </p>
            <button
              type="button"
              onClick={() => setActiveFact(null)}
              aria-label="Close info card"
              className="text-slate-400 hover:text-[#102A56] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{activeFact.body}</p>
        </div>
      )}
    </div>
  );
};
