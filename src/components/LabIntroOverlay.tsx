import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FastForward } from 'lucide-react';
import { ExperimentId, LabThemeId } from '../types/science';

export function getLabTheme(experimentId: ExperimentId): LabThemeId {
  switch (experimentId) {
    case 'volcano':
      return 'volcano';
    case 'chemistry':
      return 'chemistry';
    case 'circuit':
    case 'forces-motion':
      return 'physics';
    case 'gravity':
    case 'rocket':
      return 'space';
    case 'human-body':
      return 'biology';
    case 'dna-genetics':
      return 'genetics';
  }
}

interface ThemeCopy {
  title: string;
  subtitle: string;
  accentHex: string;
  bgClass: string;
}

const THEME_COPY: Record<LabThemeId, ThemeCopy> = {
  volcano: {
    title: 'ENTERING EARTH SCIENCE LAB',
    subtitle: 'Explore the forces beneath our planet.',
    accentHex: '#FF7A33',
    bgClass: 'from-[#180C0E] via-[#2B1514] to-[#102A56]',
  },
  chemistry: {
    title: 'ENTERING CHEMISTRY LAB',
    subtitle: 'Discover the reactions that shape our world.',
    accentHex: '#36B8FF',
    bgClass: 'from-[#07223B] via-[#0B3B5E] to-[#102A56]',
  },
  physics: {
    title: 'ENTERING PHYSICS LAB',
    subtitle: 'Experiment with the laws that govern our universe.',
    accentHex: '#36B8FF',
    bgClass: 'from-[#081630] via-[#0F2A56] to-[#1677E8]/80',
  },
  space: {
    title: 'ENTERING SPACE EXPLORATION LAB',
    subtitle: 'Explore the science beyond our planet.',
    accentHex: '#7CCBFF',
    bgClass: 'from-[#030712] via-[#091834] to-[#102A56]',
  },
  biology: {
    title: 'ENTERING BIOLOGY LAB',
    subtitle: 'Discover the science of life.',
    accentHex: '#34D399',
    bgClass: 'from-[#062229] via-[#0B3547] to-[#102A56]',
  },
  genetics: {
    title: 'ENTERING GENETICS LAB',
    subtitle: 'Explore the code of life.',
    accentHex: '#A78BFA',
    bgClass: 'from-[#130E2F] via-[#1B2256] to-[#102A56]',
  },
};

interface LabIntroOverlayProps {
  theme: LabThemeId;
  visible: boolean;
  onFinish: () => void;
}

export const LabIntroOverlay: React.FC<LabIntroOverlayProps> = ({
  theme,
  visible,
  onFinish,
}) => {
  const [progress, setProgress] = useState(0);
  const copy = THEME_COPY[theme];

  useEffect(() => {
    if (!visible) return;
    setProgress(0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const durationMs = prefersReduced ? 650 : 2850;
    const started = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - started) / durationMs) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        onFinish();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [theme, visible, onFinish]);

  const renderCinematicScene = () => {
    switch (theme) {
      case 'volcano':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-end justify-center overflow-hidden">
            {/* Rising smoke & ash clouds */}
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={`smoke-${i}`}
                initial={{ opacity: 0, y: 20, scale: 0.4, x: (i - 2) * 18 }}
                animate={{ opacity: [0, 0.55, 0], y: -155, scale: [0.5, 1.5, 2.1], x: (i - 2) * 42 }}
                transition={{ duration: 2.6, delay: i * 0.25, ease: 'easeOut', repeat: Infinity }}
                className="absolute bottom-28 w-24 h-24 rounded-full bg-slate-400/35 blur-md"
              />
            ))}
            {/* Floating embers */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <motion.div
                key={`ember-${i}`}
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [-20, -170 - (i % 3) * 35],
                  x: [(i % 2 === 0 ? -1 : 1) * (15 + i * 11)],
                }}
                transition={{ duration: 1.8, delay: 0.2 + i * 0.18, repeat: Infinity }}
                className="absolute bottom-32 w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_12px_#ff6b1a]"
              />
            ))}
            {/* Volcano SVG with animated zoom & lava rivers */}
            <motion.svg
              viewBox="0 0 420 220"
              initial={{ scale: 0.88, y: 24 }}
              animate={{ scale: 1.06, y: 0 }}
              transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md h-auto relative z-10"
            >
              <defs>
                <radialGradient id="introLavaGlow" cx="50%" cy="20%" r="55%">
                  <stop offset="0%" stopColor="#FFAE42" stopOpacity="0.95" />
                  <stop offset="60%" stopColor="#FF4500" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Distant mountain silhouettes */}
              <polygon points="0,220 75,115 160,220" fill="#1F2937" opacity="0.65" />
              <polygon points="270,220 355,120 420,220" fill="#1F2937" opacity="0.65" />
              {/* Crater glow */}
              <circle cx="210" cy="66" r="64" fill="url(#introLavaGlow)" />
              {/* Main volcano body */}
              <polygon points="55,220 185,68 235,68 365,220" fill="#2A2F3A" stroke="#475569" strokeWidth="1.5" />
              {/* Glowing crater lip */}
              <ellipse cx="210" cy="68" rx="26" ry="7" fill="#FF731D" />
              {/* Animated lava streams */}
              <motion.path
                d="M198 70 Q176 112 162 145 T128 216"
                fill="none"
                stroke="#FF5A1F"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
              />
              <motion.path
                d="M222 70 Q242 120 260 154 T294 218"
                fill="none"
                stroke="#FF8A1F"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.4, delay: 0.25, ease: 'easeInOut' }}
              />
            </motion.svg>
          </div>
        );

      case 'chemistry':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden">
            <motion.svg
              viewBox="0 0 420 220"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-md h-auto"
            >
              {/* Tilted pouring flask */}
              <motion.g
                initial={{ rotate: 0, x: -16 }}
                animate={{ rotate: 28, x: 0 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                style={{ transformOrigin: '130px 75px' }}
              >
                <path
                  d="M105 32 H140 V65 L168 110 H78 L105 65 Z"
                  fill="rgba(54,184,255,0.18)"
                  stroke="#BAE6FD"
                  strokeWidth="3"
                />
                <polygon points="88,92 158,92 165,108 81,108" fill="#36B8FF" opacity="0.85" />
              </motion.g>

              {/* Pouring liquid stream */}
              <motion.line
                x1="176"
                y1="90"
                x2="232"
                y2="178"
                stroke="#36B8FF"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.85] }}
                transition={{ duration: 1.6, delay: 0.5 }}
              />

              {/* Receiving reaction beaker with color-changing liquid */}
              <rect x="190" y="105" width="94" height="92" rx="10" fill="rgba(255,255,255,0.08)" stroke="#E0F2FE" strokeWidth="3" />
              <motion.rect
                x="194"
                y="150"
                width="86"
                height="43"
                rx="6"
                initial={{ fill: '#EF4444', y: 170, height: 23 }}
                animate={{ fill: ['#EF4444', '#F59E0B', '#10B981', '#0EA5E9'], y: 138, height: 55 }}
                transition={{ duration: 2.3, delay: 0.45 }}
              />

              {/* Bubbles rising */}
              {[210, 226, 240, 255, 265].map((cx, i) => (
                <motion.circle
                  key={`b-${cx}`}
                  cx={cx}
                  cy="170"
                  r={3 + (i % 3)}
                  fill="#FFFFFF"
                  opacity="0.7"
                  initial={{ cy: 185, opacity: 0 }}
                  animate={{ cy: [182, 108, 92], opacity: [0, 0.9, 0] }}
                  transition={{ duration: 1.4, delay: 0.6 + i * 0.18, repeat: Infinity }}
                />
              ))}

              {/* Floating molecule ring */}
              <motion.g
                transform="translate(335, 92)"
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
              >
                <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill="none" stroke="#36B8FF" strokeWidth="2" opacity="0.7" />
                <circle cx="0" cy="-28" r="5" fill="#10B981" />
                <circle cx="24" cy="14" r="5" fill="#36B8FF" />
                <circle cx="-24" cy="14" r="5" fill="#A78BFA" />
              </motion.g>
            </motion.svg>
          </div>
        );

      case 'physics':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden">
            {/* Floating equations */}
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 0.65, x: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute top-6 left-10 sm:left-24 font-mono text-sm sm:text-base text-sky-300"
            >
              F = m × a
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 0.65, x: 0 }}
              transition={{ duration: 1.2, delay: 0.25 }}
              className="absolute bottom-10 right-10 sm:right-24 font-mono text-sm sm:text-base text-blue-200"
            >
              V = I × R
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.55, y: 0 }}
              transition={{ duration: 1.4, delay: 0.4 }}
              className="absolute top-12 right-12 sm:right-32 font-mono text-xs sm:text-sm text-cyan-300"
            >
              E = ½ m v²
            </motion.span>

            {/* Force-field concentric rings */}
            {[110, 165, 220].map((size, i) => (
              <motion.div
                key={`ring-${size}`}
                style={{ width: size, height: size }}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: [0.85, 1.08, 0.95], opacity: [0.15, 0.55, 0.2], rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                className="absolute rounded-full border border-dashed border-[#36B8FF]/60"
              />
            ))}

            {/* Falling gravity sphere + trail */}
            <div className="relative h-48 w-16 flex justify-center">
              <motion.div
                initial={{ y: -8 }}
                animate={{ y: [0, 138, 122, 138] }}
                transition={{ duration: 2.1, ease: [0.55, 0.055, 0.675, 0.19], repeat: Infinity }}
                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#36B8FF] to-[#1677E8] border-2 border-white shadow-[0_0_24px_#36B8FF]"
              />
              <div className="absolute bottom-2 w-16 h-1 bg-[#36B8FF]/70 rounded-full" />
            </div>
          </div>
        );

      case 'space':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden">
            {/* Twinkling stars */}
            {[
              [12, 20], [24, 65], [38, 30], [52, 15], [68, 70], [82, 28], [90, 60], [18, 82], [75, 18], [60, 84],
            ].map(([left, top], i) => (
              <motion.div
                key={`st-${i}`}
                style={{ left: `${left}%`, top: `${top}%` }}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
                transition={{ duration: 1.6 + (i % 3) * 0.4, repeat: Infinity }}
                className="absolute w-1.5 h-1.5 rounded-full bg-white"
              />
            ))}

            {/* Ringed planet */}
            <motion.svg
              viewBox="0 0 240 200"
              initial={{ scale: 0.78, x: 35, opacity: 0.4 }}
              animate={{ scale: 1.05, x: 0, opacity: 1 }}
              transition={{ duration: 2.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-52 h-auto"
            >
              <circle cx="120" cy="100" r="46" fill="#1677E8" />
              <circle cx="105" cy="84" r="46" fill="#36B8FF" opacity="0.28" />
              <ellipse
                cx="120"
                cy="100"
                rx="88"
                ry="22"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="4"
                opacity="0.7"
                transform="rotate(-14 120 100)"
              />
              {/* Orbiting moon */}
              <motion.circle
                cx="198"
                cy="80"
                r="9"
                fill="#E2E8F0"
                animate={{ cx: [198, 120, 42, 120, 198], cy: [80, 122, 118, 76, 80] }}
                transition={{ duration: 2.9, repeat: Infinity, ease: 'linear' }}
              />
            </motion.svg>

            {/* Launching rocket arc */}
            <motion.div
              initial={{ x: -170, y: 95, rotate: 42, opacity: 0 }}
              animate={{ x: 185, y: -115, rotate: 42, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, ease: 'easeIn' }}
              className="absolute flex items-center"
            >
              <div className="w-20 h-1.5 bg-gradient-to-l from-orange-400 via-sky-300 to-transparent rounded-full" />
              <div className="w-5 h-5 bg-white rotate-45 rounded-tl-full shadow-[0_0_16px_#36B8FF]" />
            </motion.div>
          </div>
        );

      case 'biology':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden">
            {/* Floating translucent cells */}
            {[
              { size: 96, x: -120, y: -18, d: 0 },
              { size: 68, x: 125, y: 26, d: 0.3 },
              { size: 52, x: -55, y: 55, d: 0.6 },
            ].map((cell, i) => (
              <motion.div
                key={`cell-${i}`}
                style={{ width: cell.size, height: cell.size }}
                initial={{ opacity: 0, x: cell.x, y: cell.y + 20, scale: 0.7 }}
                animate={{ opacity: [0.35, 0.75, 0.45], y: [cell.y, cell.y - 16, cell.y], scale: [0.95, 1.06, 0.95] }}
                transition={{ duration: 2.8, delay: cell.d, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute rounded-full border-2 border-emerald-300/60 bg-emerald-400/15 flex items-center justify-center"
              >
                <div className="w-1/3 h-1/3 rounded-full bg-cyan-300/60" />
              </motion.div>
            ))}

            {/* Central beating heart pulse rings */}
            <motion.div
              animate={{ scale: [1, 1.65], opacity: [0.7, 0] }}
              transition={{ duration: 1.0, repeat: Infinity }}
              className="absolute w-24 h-24 rounded-full border-2 border-emerald-300"
            />
            <motion.svg
              viewBox="0 0 120 120"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 0.95, repeat: Infinity }}
              className="w-24 h-24 relative z-10"
            >
              <path
                d="M60 96 C60 96 20 68 20 40 C20 26 31 18 42 18 C50 18 57 24 60 30 C63 24 70 18 78 18 C89 18 100 26 100 40 C100 68 60 96 60 96 Z"
                fill="#10B981"
                fillOpacity="0.85"
                stroke="#A7F3D0"
                strokeWidth="3"
              />
              <polyline
                points="28,55 44,55 51,38 59,70 67,48 75,55 92,55"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </div>
        );

      case 'genetics':
        return (
          <div className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden">
            {/* Assembling DNA Double Helix rungs */}
            <div className="relative flex flex-col gap-2.5 items-center">
              {[
                ['A', 'T', '#1677E8', '#36B8FF'],
                ['C', 'G', '#8067E8', '#10B981'],
                ['G', 'C', '#10B981', '#8067E8'],
                ['T', 'A', '#36B8FF', '#1677E8'],
                ['A', 'T', '#1677E8', '#36B8FF'],
                ['C', 'G', '#8067E8', '#10B981'],
                ['T', 'A', '#36B8FF', '#1677E8'],
              ].map(([b1, b2, c1, c2], idx) => (
                <motion.div
                  key={`rung-${idx}`}
                  initial={{ opacity: 0, scaleX: 0.2 }}
                  animate={{
                    opacity: 1,
                    scaleX: [0.65, 1, 0.72, 1],
                    rotateY: [0, 18, 0, -18, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.35, delay: idx * 0.14 },
                    scaleX: { duration: 2.6, delay: idx * 0.12, repeat: Infinity, ease: 'easeInOut' },
                    rotateY: { duration: 2.6, delay: idx * 0.12, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="flex items-center gap-1"
                >
                  <span
                    className="w-7 h-5 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center"
                    style={{ backgroundColor: c1 }}
                  >
                    {b1}
                  </span>
                  <div className="w-16 sm:w-24 h-1 rounded-full bg-gradient-to-r from-sky-300 via-white to-violet-300 opacity-85" />
                  <span
                    className="w-7 h-5 rounded-full text-[10px] font-mono font-bold text-white flex items-center justify-center"
                    style={{ backgroundColor: c2 }}
                  >
                    {b2}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={copy.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className={`fixed inset-0 z-[70] bg-gradient-to-br ${copy.bgClass} text-white flex flex-col items-center justify-center px-6`}
        >
          <div className="max-w-xl w-full text-center space-y-5">
            {renderCinematicScene()}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="space-y-2"
            >
              <p
                className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em]"
                style={{ color: copy.accentHex }}
              >
                {copy.title}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {copy.subtitle}
              </h2>
            </motion.div>

            {/* Progress bar */}
            <div className="max-w-xs mx-auto pt-2">
              <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{ width: `${progress}%`, backgroundColor: copy.accentHex }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onFinish}
            className="absolute bottom-8 right-8 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Skip Intro</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
