import {
  AchievementDef,
  EscapeRoomStage,
  ExperimentMasterChallenge,
  LevelInfo,
  PredictChallenge,
  QuizQuestion,
} from '../types/science';

export const LEVELS: LevelInfo[] = [
  { level: 1, title: 'Curious Mind', minXp: 0, nextXp: 150 },
  { level: 2, title: 'Science Explorer', minXp: 150, nextXp: 350 },
  { level: 3, title: 'Junior Researcher', minXp: 350, nextXp: 600 },
  { level: 4, title: 'Laboratory Apprentice', minXp: 600, nextXp: 900 },
  { level: 5, title: 'Science Specialist', minXp: 900, nextXp: 1300 },
  { level: 6, title: 'Research Scientist', minXp: 1300, nextXp: 1800 },
  { level: 7, title: 'Master Experimenter', minXp: 1800, nextXp: 2400 },
  { level: 8, title: 'Scientific Genius', minXp: 2400, nextXp: 3500 },
];

export function getLevelInfo(xp: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-experiment',
    title: 'First Experiment',
    description: 'Complete your very first virtual laboratory experiment.',
    category: 'milestone',
    iconName: 'FlaskConical',
    xpBonus: 25,
  },
  {
    id: 'chemistry-explorer',
    title: 'Chemistry Explorer',
    description: 'Complete the Acid-Base Chemistry Reaction Lab.',
    category: 'exploration',
    iconName: 'Atom',
    xpBonus: 25,
  },
  {
    id: 'physics-pro',
    title: 'Physics Pro',
    description: 'Complete Gravity, Circuits, and Forces & Motion experiments.',
    category: 'mastery',
    iconName: 'Zap',
    xpBonus: 50,
  },
  {
    id: 'space-discoverer',
    title: 'Space Discoverer',
    description: 'Complete both Gravity Across the Solar System and the Rocket Launch Lab.',
    category: 'exploration',
    iconName: 'Rocket',
    xpBonus: 40,
  },
  {
    id: 'perfect-experiment',
    title: 'Perfect Experiment',
    description: 'Complete any experiment with all steps done and zero hints used.',
    category: 'mastery',
    iconName: 'Award',
    xpBonus: 50,
  },
  {
    id: 'master-of-gravity',
    title: 'Master of Gravity',
    description: 'Complete the Solar System Gravity Lab and answer a gravity quiz accurately.',
    category: 'mastery',
    iconName: 'Globe',
    xpBonus: 30,
  },
  {
    id: 'scientific-thinker',
    title: 'Scientific Thinker',
    description: 'Record at least 3 detailed entries in your personal Experiment Notebook.',
    category: 'milestone',
    iconName: 'BookOpen',
    xpBonus: 30,
  },
  {
    id: 'seven-day-streak',
    title: 'Seven-Day Streak',
    description: 'Maintain an active discovery streak or complete 5 daily/science challenges.',
    category: 'streak',
    iconName: 'Flame',
    xpBonus: 50,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-grav-1',
    experimentId: 'gravity',
    discipline: 'Physics',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    prompt: 'What happens to an object’s weight and mass when it is taken from Earth to the Moon?',
    visualContext: {
      kind: 'gravity-bars',
      label: 'Earth g = 9.81 m/s² vs. Moon g = 1.62 m/s²',
    },
    options: [
      'Mass stays the same, while weight decreases to about one-sixth',
      'Both mass and weight decrease to one-sixth',
      'Weight stays the same, while mass decreases',
      'Mass increases because gravity is weaker',
    ],
    correctIndex: 0,
    explanation:
      'Mass measures the amount of matter in an object (kg) and never changes with location. Weight (W = m × g) depends on gravitational field strength, which is ~6× weaker on the Moon.',
    comparisonNote: 'A 12 kg rover has a mass of 12 kg everywhere, weighing 117.7 N on Earth but only 19.4 N on the Moon.',
  },
  {
    id: 'q-grav-2',
    experimentId: 'gravity',
    discipline: 'Physics',
    difficulty: 'Beginner',
    type: 'true-false',
    prompt: 'True or False: In a vacuum chamber without air resistance, a 20 kg iron ball hits the ground before a 1 kg aluminum ball dropped from the same height.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False! Although the 20 kg ball experiences 20× more gravitational force, it also has 20× more inertia (mass). Because a = (m·g)/m = g, both accelerate at exactly the same rate.',
  },
  {
    id: 'q-chem-1',
    experimentId: 'chemistry',
    discipline: 'Chemistry',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    prompt: 'When Universal Indicator turns deep emerald green in an aqueous solution, what is the approximate pH?',
    visualContext: {
      kind: 'ph-scale',
      label: 'Universal Indicator Spectrum (0–14)',
    },
    options: ['pH 1.0 (Strongly Acidic)', 'pH 4.0 (Weakly Acidic)', 'pH 7.0 (Neutral)', 'pH 13.0 (Strongly Alkaline)'],
    correctIndex: 2,
    explanation:
      'Universal Indicator displays green at neutral pH 7.0, where H⁺ and OH⁻ ion concentrations are equal.',
  },
  {
    id: 'q-chem-2',
    experimentId: 'chemistry',
    discipline: 'Chemistry',
    difficulty: 'Intermediate',
    type: 'equation',
    prompt: 'Which simplified equation represents a complete acid-base neutralization reaction?',
    options: [
      'Acid + Base → Salt + Water',
      'Acid + Salt → Base + Hydrogen',
      'Base + Water → Acid + Oxygen',
      'Acid + Metal → Base + Carbon Dioxide',
    ],
    correctIndex: 0,
    explanation:
      'In a simplified neutralization model, H⁺ ions from the acid combine with OH⁻ ions from the base to form water (H₂O), while the remaining ions form a salt.',
  },
  {
    id: 'q-circ-1',
    experimentId: 'circuit',
    discipline: 'Physics',
    difficulty: 'Intermediate',
    type: 'equation',
    prompt: 'A 9 V battery drives current through a 30 Ω resistor. Using Ohm’s Law (V = I × R), what is the current I?',
    visualContext: {
      kind: 'circuit-values',
      label: 'V = 9.0 V | R = 30 Ω | I = ?',
    },
    options: ['0.30 A', '3.33 A', '270 A', '0.03 A'],
    correctIndex: 0,
    explanation:
      'Rearranging Ohm’s Law gives I = V / R = 9 V / 30 Ω = 0.30 Amperes.',
  },
  {
    id: 'q-circ-2',
    experimentId: 'circuit',
    discipline: 'Physics',
    difficulty: 'Intermediate',
    type: 'predict',
    prompt: 'You add a second identical light bulb in PARALLEL across a 9 V battery. What happens to the brightness of the first bulb?',
    options: [
      'It stays at the same brightness because each parallel branch still receives the full 9 V',
      'It becomes half as bright because current splits equally',
      'It turns off completely',
      'It becomes four times brighter',
    ],
    correctIndex: 0,
    explanation:
      'In an ideal parallel circuit, each branch connects directly across the 9 V source, so voltage across the first bulb stays 9 V and total current drawn from the battery doubles.',
  },
  {
    id: 'q-volc-1',
    experimentId: 'volcano',
    discipline: 'Earth & Space',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    prompt: 'Why does high-viscosity magma often produce much more explosive volcanic eruptions than low-viscosity magma?',
    options: [
      'Thick, sticky magma traps expanding gas bubbles until intense pressure fractures the rock violently',
      'High-viscosity magma is colder than ice and freezes in the crater',
      'Low-viscosity magma contains no rock minerals',
      'High-viscosity magma only occurs underwater',
    ],
    correctIndex: 0,
    explanation:
      'Silica-rich viscous magma prevents dissolved gases (H₂O, CO₂) from bubbling out gently, causing massive pressure build-up before eruption.',
  },
  {
    id: 'q-rock-1',
    experimentId: 'rocket',
    discipline: 'Earth & Space',
    difficulty: 'Intermediate',
    type: 'predict',
    prompt: 'During launch, a rocket’s engines deliver constant thrust. Why does the rocket’s acceleration actually INCREASE as it climbs?',
    options: [
      'Because burning propellant reduces the rocket’s mass m, so a = F / m rises',
      'Because gravity gets stronger the higher you fly',
      'Because air drag pushes the rocket upward',
      'Because the rocket engines double in physical size',
    ],
    correctIndex: 0,
    explanation:
      'By Newton’s Second Law (a = F_net / m), shedding fuel mass while keeping thrust constant causes acceleration to climb continuously until engine cutoff.',
  },
  {
    id: 'q-force-1',
    experimentId: 'forces-motion',
    discipline: 'Physics',
    difficulty: 'Intermediate',
    type: 'multiple-choice',
    prompt: 'On a distance-vs-time graph, what shape represents an object sliding down a smooth ramp with constant acceleration?',
    options: [
      'An upward-curving parabola',
      'A flat horizontal line',
      'A straight line sloping downward',
      'A vertical step function',
    ],
    correctIndex: 0,
    explanation:
      'Because distance under constant acceleration follows d = ½·a·t², distance grows with the square of time, creating an upward-curving parabola.',
  },
  {
    id: 'q-bio-1',
    experimentId: 'human-body',
    discipline: 'Biology',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    prompt: 'Where does oxygenated blood go immediately after leaving the lungs?',
    options: [
      'Into the left side of the heart to be pumped to the rest of the body',
      'Directly into the digestive stomach wall',
      'Into the right atrium to be sent back to the lungs',
      'Directly into the kidneys without passing through the heart',
    ],
    correctIndex: 0,
    explanation:
      'Pulmonary veins carry freshly oxygenated blood from the lungs into the left atrium and left ventricle, which pumps it through the aorta to the systemic circulation.',
  },
  {
    id: 'q-dna-1',
    experimentId: 'dna-genetics',
    discipline: 'Biology',
    difficulty: 'Beginner',
    type: 'visual-id',
    prompt: 'If one strand of a DNA double helix reads A–T–C–G–G–A, what is the complementary strand?',
    visualContext: {
      kind: 'dna-pair',
      label: 'Template Strand: 5′-A T C G G A-3′',
    },
    options: ['T–A–G–C–C–T', 'A–T–C–G–G–A', 'C–G–A–T–T–C', 'G–C–T–A–A–G'],
    correctIndex: 0,
    explanation:
      'By complementary base-pairing rules, Adenine (A) always pairs with Thymine (T), and Cytosine (C) always pairs with Guanine (G).',
  },
  {
    id: 'q-dna-2',
    experimentId: 'dna-genetics',
    discipline: 'Biology',
    difficulty: 'Advanced',
    type: 'predict',
    prompt: 'In a cross between two heterozygous organisms (Bb × Bb) where B is dominant for bioluminescence, what percentage of offspring will show the recessive (non-glowing) trait?',
    options: ['25%', '50%', '75%', '0%'],
    correctIndex: 0,
    explanation:
      'A Bb × Bb Punnett square yields 1 BB : 2 Bb : 1 bb. Only the homozygous recessive (bb) genotype—1 out of 4, or 25%—displays the recessive phenotype.',
  },
];

export const PREDICT_CHALLENGES: PredictChallenge[] = [
  {
    id: 'pred-gravity',
    title: 'High-Gravity Drop Test',
    discipline: 'Physics',
    scenario: 'A 5 kg steel sphere is dropped from 40 m on Earth (9.81 m/s²), then moved to Jupiter (24.79 m/s²).',
    variableChange: 'Gravitational field strength g increases from 9.81 m/s² to 24.79 m/s².',
    options: [
      'Fall time decreases significantly and impact velocity increases',
      'Fall time stays identical because mass did not change',
      'The sphere floats upward because Jupiter is a gas giant',
      'Weight stays at 49.05 N while mass increases',
    ],
    correctIndex: 0,
    outcomeSummary:
      'Since t = √(2h/g), increasing g from 9.81 to 24.79 m/s² shrinks the 40 m fall time from 2.86 s down to 1.80 s and increases weight from 49.1 N to 124.0 N.',
    metricBefore: { label: 'Earth Fall Time (40 m)', value: '2.86 s' },
    metricAfter: { label: 'Jupiter Fall Time (40 m)', value: '1.80 s' },
  },
  {
    id: 'pred-resistance',
    title: 'Doubling Circuit Resistance',
    discipline: 'Physics',
    scenario: 'A 12 V circuit powers a 40 Ω load drawing 0.30 A.',
    variableChange: 'Total circuit resistance is doubled from 40 Ω to 80 Ω at constant 12 V.',
    options: [
      'Current halves to 0.15 A and power output drops by half',
      'Current doubles to 0.60 A to compensate',
      'Voltage automatically rises to 24 V',
      'Current remains 0.30 A regardless of resistance',
    ],
    correctIndex: 0,
    outcomeSummary:
      'By Ohm’s Law (I = V / R), doubling resistance at constant voltage halves current from 0.30 A to 0.15 A and reduces total electrical power from 3.6 W to 1.8 W.',
    metricBefore: { label: 'Current at 40 Ω', value: '0.30 A (3.6 W)' },
    metricAfter: { label: 'Current at 80 Ω', value: '0.15 A (1.8 W)' },
  },
  {
    id: 'pred-acid-base',
    title: 'Equivalence Point Titration',
    discipline: 'Chemistry',
    scenario: 'You have 25 mL of 0.1 M HCl (pH 1.0) in a beaker with Universal Indicator (red).',
    variableChange: 'You pour in 25 mL of 0.1 M NaOH base.',
    options: [
      'The solution neutralizes to pH 7.0 and turns emerald green',
      'The solution becomes pH 0.5 and boils violently',
      'The pH stays at 1.0 because water dilutes the base',
      'The solution turns violet immediately at pH 14.0',
    ],
    correctIndex: 0,
    outcomeSummary:
      'Equal moles of strong monoprotic acid (HCl) and strong base (NaOH) react completely to form neutral NaCl(aq) and H₂O at pH 7.0.',
    metricBefore: { label: 'Initial Acid Solution', value: 'pH 1.00 (Red)' },
    metricAfter: { label: 'After 25 mL 0.1M NaOH', value: 'pH 7.00 (Green)' },
  },
  {
    id: 'pred-volcano',
    title: 'High-Silica Magma Trap',
    discipline: 'Earth & Space',
    scenario: 'Two magma chambers have identical high gas pressure (180 MPa), but Chamber B has 10× higher magma viscosity.',
    variableChange: 'Magma viscosity increases dramatically while gas pressure remains high.',
    options: [
      'Gas bubbles cannot escape easily, creating a violent explosive ash plume',
      'Lava flows down the mountain twice as fast',
      'The volcano cannot erupt at all under any pressure',
      'The magma turns blue due to dissolved nitrogen',
    ],
    correctIndex: 0,
    outcomeSummary:
      'High viscosity prevents gas degassing, amplifying explosive fragmentation and ash column height while slowing surface lava flow speed.',
    metricBefore: { label: 'Low-Viscosity Eruption', value: 'Fast lava, low ash' },
    metricAfter: { label: 'High-Viscosity Eruption', value: 'Explosive plume, slow lava' },
  },
];

export const EXPERIMENT_MASTER_CHALLENGES: ExperimentMasterChallenge[] = [
  {
    id: 'master-circuit',
    title: 'Precision Current Target',
    experimentId: 'circuit',
    discipline: 'Physics',
    targetDescription: 'Open the Circuit Builder, power a closed loop to exactly 0.30 A using 9 V and a 30 Ω total load (or 10 Ω resistor + 20 Ω bulb).',
    xpReward: 50,
  },
  {
    id: 'master-volcano',
    title: 'Maximum Plume Overpressure',
    experimentId: 'volcano',
    discipline: 'Earth & Space',
    targetDescription: 'Trigger a volcanic eruption in the 3D Simulator with Gas Pressure ≥ 180 MPa and Viscosity ≥ 75% to produce an explosive Plinian column.',
    xpReward: 50,
  },
  {
    id: 'master-chemistry',
    title: 'Exact Neutralization',
    experimentId: 'chemistry',
    discipline: 'Chemistry',
    targetDescription: 'Mix acid and base in the Chemistry Lab with Universal Indicator active to hit neutral equilibrium (pH 6.8–7.2).',
    xpReward: 50,
  },
  {
    id: 'master-rocket',
    title: 'Breach the Kármán Line',
    experimentId: 'rocket',
    discipline: 'Earth & Space',
    targetDescription: 'Configure mass, fuel, and thrust in the 3D Rocket Lab so your rocket climbs past 100 km altitude.',
    xpReward: 50,
  },
];

export const ESCAPE_ROOM_STAGES: EscapeRoomStage[] = [
  {
    id: 'esc-1',
    stageNumber: 1,
    title: 'Stage 1: The Sealed Airlock Pressure',
    story: 'You are locked inside Observatory Bay 4. To release the magnetic airlock bolt, the pressure gauge must balance a 50 kg calibration weight on Earth (g = 9.8 m/s²).',
    clue: 'Use Weight = Mass × Gravitational Field Strength (W = m × g).',
    question: 'Enter the exact downward weight force (in Newtons) required to trigger the scale:',
    inputType: 'number',
    unit: 'N',
    correctAnswer: 490,
    tolerance: 5,
    explanation: 'W = 50 kg × 9.8 m/s² = 490 N (or 490.5 N using 9.81 m/s²).',
  },
  {
    id: 'esc-2',
    stageNumber: 2,
    title: 'Stage 2: Circuit Override Lock',
    story: 'The airlock door opens into the Power Conduit. A diagnostic panel requires a 12 V supply to push exactly 0.50 A through an emergency relay.',
    clue: 'Rearrange Ohm’s Law: R = V / I.',
    question: 'What resistance (in Ohms) must you dial in to achieve 0.50 A at 12 V?',
    inputType: 'number',
    unit: 'Ω',
    correctAnswer: 24,
    tolerance: 0.5,
    explanation: 'R = V / I = 12 V / 0.50 A = 24 Ω.',
  },
  {
    id: 'esc-3',
    stageNumber: 3,
    title: 'Stage 3: Neutralize the Chemical Valve',
    story: 'An indicator beaker blocks the biometric scanner. Currently it holds 40 mL of 0.1 M HCl acid (pH 1.0).',
    clue: 'A 0.1 M NaOH solution has the exact same molarity as 0.1 M HCl.',
    question: 'How many milliliters of 0.1 M NaOH must be added to neutralize the valve to pH 7.0?',
    inputType: 'number',
    unit: 'mL',
    correctAnswer: 40,
    tolerance: 1,
    explanation: 'Because both solutions are 0.1 M strong monoprotic acid/base, equal volumes (40 mL) neutralize completely to pH 7.0.',
  },
  {
    id: 'esc-4',
    stageNumber: 4,
    title: 'Stage 4: Genetic Sequence Vault',
    story: 'Final lock! The vault DNA scanner reads the template code: T–A–C–G–A–T.',
    clue: 'Match complementary DNA bases: A pairs with T, and C pairs with G.',
    question: 'Select the matching complementary strand to unlock the exit:',
    inputType: 'choice',
    choices: ['A–T–G–C–T–A', 'T–A–C–G–A–T', 'C–G–A–T–C–G', 'G–C–T–A–G–C'],
    correctAnswer: 'A–T–G–C–T–A',
    explanation: 'T→A, A→T, C→G, G→C, A→T, T→A yields A–T–G–C–T–A!',
  },
];

export const DAILY_DISCOVERIES = [
  {
    id: 'daily-1',
    title: 'Why Astronauts Float in Orbit',
    question: 'At the International Space Station’s 400 km altitude, Earth’s gravity is still about 89% as strong as on the ground. Why do astronauts float?',
    options: [
      'They are in continuous free-fall around Earth while moving sideways at ~7.66 km/s',
      'Earth’s atmosphere blocks all gravity above 100 km',
      'The Moon cancels out Earth’s gravitational field',
      'Space suits contain magnetic anti-gravity coils',
    ],
    correctIndex: 0,
    explanation:
      'Orbit is perpetual free-fall: the station falls toward Earth at the exact rate Earth’s curved surface drops away beneath its high sideways velocity.',
  },
  {
    id: 'daily-2',
    title: 'pH Logarithm Surprise',
    question: 'Lemon juice has a pH of 2, while black coffee has a pH of 5. How many times more acidic (higher H⁺ concentration) is lemon juice than black coffee?',
    options: ['1,000 times more acidic', '3 times more acidic', '30 times more acidic', '100 times more acidic'],
    correctIndex: 0,
    explanation:
      'Because the pH scale is base-10 logarithmic, a difference of 3 pH units means 10³ = 1,000 times greater hydrogen ion concentration.',
  },
  {
    id: 'daily-3',
    title: 'Heart Beats in a Lifetime',
    question: 'At a resting heart rate of 70 beats per minute with 70 mL pumped per beat, roughly how much blood does your heart pump every minute?',
    options: ['4.9 Liters per minute', '0.5 Liters per minute', '49 Liters per minute', '140 Liters per minute'],
    correctIndex: 0,
    explanation:
      'Cardiac Output = 70 beats/min × 0.070 L/beat = 4.9 L/min—meaning your heart circulates your entire blood volume roughly once every minute at rest!',
  },
];
