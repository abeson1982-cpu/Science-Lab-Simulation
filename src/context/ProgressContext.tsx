import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ACHIEVEMENTS, getLevelInfo } from '../data/quizzesAndChallenges';
import { EXPERIMENT_MAP as EXP_META } from '../data/experiments';
import {
  AchievementDef,
  ExperimentId,
  LevelInfo,
  NotebookEntry,
  UserProgressState,
} from '../types/science';
import { soundEngine } from '../utils/sound';

const STORAGE_KEY = 'virtual_science_progress_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const DEFAULT_STATE: UserProgressState = {
  xp: 0,
  streakDays: 1,
  lastActiveDate: getTodayKey(),
  completedExperiments: [],
  perfectExperiments: [],
  completedChallenges: [],
  completedEscapeStages: [],
  dailyChallengeDates: [],
  answeredQuizIds: [],
  quizHighScores: {},
  unlockedAchievements: [],
  notebookEntries: [
    {
      id: 'sample-welcome-note',
      experimentId: 'gravity',
      experimentTitle: 'Gravity Across the Solar System',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      objective: 'Compare weight and free-fall acceleration on Earth versus the Moon.',
      variablesChanged: 'Planet = Earth (9.81 m/s²) vs. Moon (1.62 m/s²), Mass = 10 kg, Height = 30 m',
      prediction: 'The 10 kg object will weigh less on the Moon and take longer to fall.',
      observations: 'Mass stayed 10.0 kg on both worlds; weight dropped from 98.1 N to 16.2 N.',
      results: 'Earth fall time: 2.47 s | Moon fall time: 6.09 s',
      conclusion: 'Weight scales directly with gravitational field strength g, while mass remains invariant.',
      autoCaptured: false,
    },
  ],
  soundMuted: false,
  recentExperimentId: 'volcano',
};

interface ToastNotification {
  id: string;
  title: string;
  subtitle: string;
  xp?: number;
  kind: 'xp' | 'achievement' | 'info';
}

interface ProgressContextValue {
  state: UserProgressState;
  levelInfo: LevelInfo;
  nextLevelProgressPct: number;
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  toggleSound: () => void;
  setRecentExperiment: (id: ExperimentId) => void;
  completeExperiment: (id: ExperimentId, usedHint: boolean, summaryResult?: string) => void;
  recordChallengeCompletion: (challengeId: string, xpReward: number, label: string) => void;
  recordEscapeStage: (stageId: string, xpReward?: number) => void;
  recordDailyDiscovery: (xpReward?: number) => boolean;
  recordQuizAnswer: (questionId: string, isCorrect: boolean, quizScoreKey?: string, score?: number) => void;
  addNotebookEntry: (entry: Omit<NotebookEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNotebookEntry: (id: string, updates: Partial<NotebookEntry>) => void;
  deleteNotebookEntry: (id: string) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadStoredState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const today = getTodayKey();
    let streakDays = parsed.streakDays ?? 1;
    const lastActive = parsed.lastActiveDate ?? today;

    if (lastActive !== today) {
      const prevDate = new Date(lastActive);
      const currDate = new Date(today);
      const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streakDays += 1;
      } else if (diffDays > 1) {
        streakDays = 1;
      }
    }

    return {
      ...DEFAULT_STATE,
      ...parsed,
      streakDays,
      lastActiveDate: today,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(loadStoredState);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    soundEngine.setMuted(state.soundMuted);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const pushToast = useCallback((toast: Omit<ToastNotification, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const evaluateAchievements = useCallback(
    (nextState: UserProgressState): { updated: UserProgressState; newlyUnlocked: AchievementDef[] } => {
      const unlocked = new Set(nextState.unlockedAchievements);
      const newlyUnlocked: AchievementDef[] = [];

      const checkAndAdd = (id: string, condition: boolean) => {
        if (condition && !unlocked.has(id)) {
          const def = ACHIEVEMENTS.find((a) => a.id === id);
          if (def) {
            unlocked.add(id);
            newlyUnlocked.push(def);
          }
        }
      };

      const done = new Set(nextState.completedExperiments);
      checkAndAdd('first-experiment', done.size >= 1);
      checkAndAdd('chemistry-explorer', done.has('chemistry'));
      checkAndAdd('physics-pro', done.has('gravity') && done.has('circuit') && done.has('forces-motion'));
      checkAndAdd('space-discoverer', done.has('gravity') && done.has('rocket'));
      checkAndAdd('perfect-experiment', nextState.perfectExperiments.length >= 1);
      checkAndAdd(
        'master-of-gravity',
        done.has('gravity') && (nextState.answeredQuizIds.includes('q-grav-1') || nextState.answeredQuizIds.includes('q-grav-2'))
      );
      checkAndAdd('scientific-thinker', nextState.notebookEntries.length >= 3);
      checkAndAdd(
        'seven-day-streak',
        nextState.streakDays >= 7 || nextState.completedChallenges.length >= 5
      );

      if (newlyUnlocked.length === 0) {
        return { updated: nextState, newlyUnlocked: [] };
      }

      const bonusXp = newlyUnlocked.reduce((sum, a) => sum + a.xpBonus, 0);
      return {
        updated: {
          ...nextState,
          xp: nextState.xp + bonusXp,
          unlockedAchievements: Array.from(unlocked),
        },
        newlyUnlocked,
      };
    },
    []
  );

  const notifyAchievements = useCallback(
    (unlocked: AchievementDef[]) => {
      if (unlocked.length > 0) {
        soundEngine.playAchievement();
        unlocked.forEach((a) => {
          pushToast({
            title: `Achievement Unlocked: ${a.title}`,
            subtitle: a.description,
            xp: a.xpBonus,
            kind: 'achievement',
          });
        });
      }
    },
    [pushToast]
  );

  const toggleSound = useCallback(() => {
    setState((prev) => {
      const nextMuted = !prev.soundMuted;
      soundEngine.setMuted(nextMuted);
      return { ...prev, soundMuted: nextMuted };
    });
  }, []);

  const setRecentExperiment = useCallback((id: ExperimentId) => {
    setState((prev) => ({ ...prev, recentExperimentId: id }));
  }, []);

  const completeExperiment = useCallback(
    (id: ExperimentId, usedHint: boolean, summaryResult?: string) => {
      const meta = EXP_META[id];
      if (!meta) return;

      let toastToFire: Omit<ToastNotification, 'id'> | null = null;
      let unlockedList: AchievementDef[] = [];

      setState((prev) => {
        const alreadyCompleted = prev.completedExperiments.includes(id);
        const alreadyPerfect = prev.perfectExperiments.includes(id);

        let gainedXp = 0;
        const completedExperiments = alreadyCompleted
          ? prev.completedExperiments
          : [...prev.completedExperiments, id];

        if (!alreadyCompleted) {
          gainedXp += meta.xpReward;
        }

        let perfectExperiments = prev.perfectExperiments;
        if (!usedHint && !alreadyPerfect) {
          gainedXp += 50;
          perfectExperiments = [...prev.perfectExperiments, id];
        }

        let notebookEntries = prev.notebookEntries;
        if (summaryResult && !alreadyCompleted) {
          const autoEntry: NotebookEntry = {
            id: `auto-${id}-${Date.now()}`,
            experimentId: id,
            experimentTitle: meta.title,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            objective: meta.objective,
            variablesChanged: meta.educational.variables,
            prediction: 'Completed experimental procedure in virtual lab.',
            observations: summaryResult,
            results: summaryResult,
            conclusion: meta.educational.whyItHappens,
            autoCaptured: true,
          };
          notebookEntries = [autoEntry, ...prev.notebookEntries];
        }

        const next: UserProgressState = {
          ...prev,
          xp: prev.xp + gainedXp,
          completedExperiments,
          perfectExperiments,
          notebookEntries,
          recentExperimentId: id,
        };

        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;

        if (gainedXp > 0) {
          toastToFire = {
            title: `${meta.shortTitle} Completed`,
            subtitle: !usedHint && !alreadyPerfect ? 'Includes +50 XP Perfect Experiment bonus (no hints).' : 'Experimental findings logged to your Lab Notebook.',
            xp: gainedXp,
            kind: 'xp',
          };
        } else {
          toastToFire = {
            title: `${meta.shortTitle} Reviewed`,
            subtitle: 'Completion XP already earned for this experiment.',
            kind: 'info',
          };
        }

        return evaluated.updated;
      });

      soundEngine.playSuccess();
      if (toastToFire) pushToast(toastToFire);
      notifyAchievements(unlockedList);
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const recordChallengeCompletion = useCallback(
    (challengeId: string, xpReward: number, label: string) => {
      let unlockedList: AchievementDef[] = [];
      let earned = false;

      setState((prev) => {
        if (prev.completedChallenges.includes(challengeId)) {
          return prev;
        }
        earned = true;
        const next: UserProgressState = {
          ...prev,
          xp: prev.xp + xpReward,
          completedChallenges: [...prev.completedChallenges, challengeId],
        };
        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;
        return evaluated.updated;
      });

      if (earned) {
        soundEngine.playSuccess();
        pushToast({
          title: 'Challenge Cleared',
          subtitle: label,
          xp: xpReward,
          kind: 'xp',
        });
        notifyAchievements(unlockedList);
      }
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const recordEscapeStage = useCallback(
    (stageId: string, xpReward = 25) => {
      let unlockedList: AchievementDef[] = [];
      let earned = false;

      setState((prev) => {
        if (prev.completedEscapeStages.includes(stageId)) {
          return prev;
        }
        earned = true;
        const next: UserProgressState = {
          ...prev,
          xp: prev.xp + xpReward,
          completedEscapeStages: [...prev.completedEscapeStages, stageId],
          completedChallenges: prev.completedChallenges.includes(`esc-${stageId}`)
            ? prev.completedChallenges
            : [...prev.completedChallenges, `esc-${stageId}`],
        };
        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;
        return evaluated.updated;
      });

      if (earned) {
        soundEngine.playSuccess();
        pushToast({
          title: 'Escape Lock Opened',
          subtitle: 'Scientific puzzle verified.',
          xp: xpReward,
          kind: 'xp',
        });
        notifyAchievements(unlockedList);
      }
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const recordDailyDiscovery = useCallback(
    (xpReward = 25): boolean => {
      const today = getTodayKey();
      let earned = false;
      let unlockedList: AchievementDef[] = [];

      setState((prev) => {
        if (prev.dailyChallengeDates.includes(today)) {
          return prev;
        }
        earned = true;
        const next: UserProgressState = {
          ...prev,
          xp: prev.xp + xpReward,
          dailyChallengeDates: [...prev.dailyChallengeDates, today],
        };
        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;
        return evaluated.updated;
      });

      if (earned) {
        soundEngine.playSuccess();
        pushToast({
          title: 'Daily Discovery Completed',
          subtitle: 'Daily streak reward earned.',
          xp: xpReward,
          kind: 'xp',
        });
        notifyAchievements(unlockedList);
      }
      return earned;
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const recordQuizAnswer = useCallback(
    (questionId: string, isCorrect: boolean, quizScoreKey?: string, score?: number) => {
      let unlockedList: AchievementDef[] = [];
      let gained = 0;

      setState((prev) => {
        const alreadyAnswered = prev.answeredQuizIds.includes(questionId);
        const answeredQuizIds =
          isCorrect && !alreadyAnswered ? [...prev.answeredQuizIds, questionId] : prev.answeredQuizIds;
        if (isCorrect && !alreadyAnswered) {
          gained = 10;
        }

        const quizHighScores = { ...prev.quizHighScores };
        if (quizScoreKey !== undefined && score !== undefined) {
          quizHighScores[quizScoreKey] = Math.max(quizHighScores[quizScoreKey] ?? 0, score);
        }

        const next: UserProgressState = {
          ...prev,
          xp: prev.xp + gained,
          answeredQuizIds,
          quizHighScores,
        };
        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;
        return evaluated.updated;
      });

      if (gained > 0) {
        pushToast({
          title: 'Correct Answer',
          subtitle: 'Knowledge verified.',
          xp: gained,
          kind: 'xp',
        });
      }
      notifyAchievements(unlockedList);
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const addNotebookEntry = useCallback(
    (entry: Omit<NotebookEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
      let unlockedList: AchievementDef[] = [];
      const now = new Date().toISOString();
      const newEntry: NotebookEntry = {
        ...entry,
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: now,
        updatedAt: now,
      };

      setState((prev) => {
        const next: UserProgressState = {
          ...prev,
          notebookEntries: [newEntry, ...prev.notebookEntries],
        };
        const evaluated = evaluateAchievements(next);
        unlockedList = evaluated.newlyUnlocked;
        return evaluated.updated;
      });

      soundEngine.playSuccess();
      pushToast({
        title: 'Notebook Entry Saved',
        subtitle: newEntry.experimentTitle,
        kind: 'info',
      });
      notifyAchievements(unlockedList);
    },
    [evaluateAchievements, notifyAchievements, pushToast]
  );

  const updateNotebookEntry = useCallback((id: string, updates: Partial<NotebookEntry>) => {
    setState((prev) => ({
      ...prev,
      notebookEntries: prev.notebookEntries.map((item) =>
        item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
      ),
    }));
  }, []);

  const deleteNotebookEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notebookEntries: prev.notebookEntries.filter((item) => item.id !== id),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setState({ ...DEFAULT_STATE, lastActiveDate: getTodayKey() });
    pushToast({
      title: 'Progress Reset',
      subtitle: 'Your local research profile has been reset.',
      kind: 'info',
    });
  }, [pushToast]);

  const levelInfo = getLevelInfo(state.xp);
  const span = Math.max(1, levelInfo.nextXp - levelInfo.minXp);
  const nextLevelProgressPct = Math.min(100, Math.round(((state.xp - levelInfo.minXp) / span) * 100));

  return (
    <ProgressContext.Provider
      value={{
        state,
        levelInfo,
        nextLevelProgressPct,
        toasts,
        dismissToast,
        toggleSound,
        setRecentExperiment,
        completeExperiment,
        recordChallengeCompletion,
        recordEscapeStage,
        recordDailyDiscovery,
        recordQuizAnswer,
        addNotebookEntry,
        updateNotebookEntry,
        deleteNotebookEntry,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
