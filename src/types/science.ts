export type AppView =
  | 'home'
  | 'labs'
  | 'experiment'
  | 'challenges'
  | 'quizzes'
  | 'notebook'
  | 'progress';

export type LabDiscipline =
  | 'Chemistry'
  | 'Physics'
  | 'Earth & Space'
  | 'Biology';

export type ExperimentId =
  | 'volcano'
  | 'gravity'
  | 'chemistry'
  | 'circuit'
  | 'human-body'
  | 'rocket'
  | 'forces-motion'
  | 'dna-genetics';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Beginner / Intermediate';

export type LabThemeId =
  | 'volcano'
  | 'chemistry'
  | 'physics'
  | 'space'
  | 'biology'
  | 'genetics';

export interface LabEnvState {
  // Volcano
  erupting?: boolean;
  gasPressure?: number;
  viscosity?: number;
  magmaVolume?: number;
  // Chemistry
  ph?: number;
  hasIndicator?: boolean;
  stirring?: boolean;
  volumeMl?: number;
  // Physics (Circuit & Forces)
  currentA?: number;
  voltageV?: number;
  accelMs2?: number;
  isMoving?: boolean;
  switchClosed?: boolean;
  // Space (Gravity & Rocket)
  planetId?: string;
  planetName?: string;
  launched?: boolean;
  altitudeKm?: number;
  // Biology & Genetics
  heartRate?: number;
  activeSystem?: string;
  matchedBases?: number;
  spinSpeed?: number;
}

export interface EquationBreakdown {
  formula: string;
  title: string;
  plainPurpose?: string;
  everydayMeaning?: string;
  workedExample?: string;
  variables: { symbol: string; meaning: string; unit: string }[];
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface ExperimentStep {
  id: string;
  title: string;
  instruction: string;
  lookFor?: string;
  whyItMatters?: string;
  hint: string;
}

export interface ControlGuideItem {
  name: string;
  whatItDoes: string;
}

export interface ExperimentMeta {
  id: ExperimentId;
  number: number;
  title: string;
  shortTitle: string;
  category: string;
  discipline: LabDiscipline;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  xpReward: number;
  is3D: boolean;
  summary: string;
  objective: string;
  equipment: string[];
  safetyNotes: string[];
  steps: ExperimentStep[];
  educational: {
    beforeYouBegin?: string;
    investigating: string;
    principle: string;
    variables: string;
    observe: string;
    whyItHappens: string;
    didYouKnow?: string;
    tryThis?: string[];
    controlsGuide?: ControlGuideItem[];
    equations: EquationBreakdown[];
    realWorld: string[];
    modelLimitations: string;
  };
  glossary: GlossaryItem[];
}

export interface LabFacility {
  id: LabDiscipline;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  experimentIds: ExperimentId[];
  accentColor: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  category: 'milestone' | 'mastery' | 'streak' | 'exploration';
  iconName: string;
  xpBonus: number;
}

export interface NotebookEntry {
  id: string;
  experimentId: ExperimentId | 'general';
  experimentTitle: string;
  createdAt: string;
  updatedAt: string;
  objective: string;
  variablesChanged: string;
  prediction: string;
  observations: string;
  results: string;
  conclusion: string;
  autoCaptured?: boolean;
}

export interface QuizQuestion {
  id: string;
  experimentId: ExperimentId;
  discipline: LabDiscipline;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'multiple-choice' | 'true-false' | 'equation' | 'predict' | 'visual-id';
  prompt: string;
  visualContext?: {
    kind: 'gravity-bars' | 'ph-scale' | 'circuit-values' | 'dna-pair' | 'force-vector';
    label: string;
  };
  options: string[];
  correctIndex: number;
  explanation: string;
  comparisonNote?: string;
}

export interface PredictChallenge {
  id: string;
  title: string;
  discipline: LabDiscipline;
  scenario: string;
  variableChange: string;
  options: string[];
  correctIndex: number;
  outcomeSummary: string;
  metricBefore: { label: string; value: string };
  metricAfter: { label: string; value: string };
}

export interface ExperimentMasterChallenge {
  id: string;
  title: string;
  experimentId: ExperimentId;
  discipline: LabDiscipline;
  targetDescription: string;
  xpReward: number;
}

export interface EscapeRoomStage {
  id: string;
  stageNumber: number;
  title: string;
  story: string;
  clue: string;
  question: string;
  inputType: 'number' | 'choice';
  unit?: string;
  choices?: string[];
  correctAnswer: string | number;
  tolerance?: number;
  explanation: string;
}

export interface UserProgressState {
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedExperiments: ExperimentId[];
  perfectExperiments: ExperimentId[];
  completedChallenges: string[];
  completedEscapeStages: string[];
  dailyChallengeDates: string[];
  answeredQuizIds: string[];
  quizHighScores: Record<string, number>;
  unlockedAchievements: string[];
  notebookEntries: NotebookEntry[];
  soundMuted: boolean;
  recentExperimentId: ExperimentId | null;
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
}
