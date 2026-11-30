import { useEffect, useState } from 'react';
import { ConsoleHeader } from './components/ConsoleHeader';
import { FragmentVaultBar } from './components/FragmentVaultBar';
import { MissionRewardModal } from './components/MissionRewardModal';
import { StartScreen } from './components/StartScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { Mission1Files } from './components/missions/Mission1Files';
import { Mission2Code } from './components/missions/Mission2Code';
import { Mission3Detectives } from './components/missions/Mission3Detectives';
import { Mission4Alert } from './components/missions/Mission4Alert';
import { Mission5Final } from './components/missions/Mission5Final';
import {
  GameState,
  MissionId,
  MissionProgress,
  calculateMissionScore
} from './types/game';

const STORAGE_KEY = 'operacion_ultimo_nivel_state_v1';

function createInitialMissions(): Record<MissionId, MissionProgress> {
  return {
    1: { unlocked: true, completed: false, hintsUsed: 0, wrongAttempts: 0, scoreAwarded: 0 },
    2: { unlocked: false, completed: false, hintsUsed: 0, wrongAttempts: 0, scoreAwarded: 0 },
    3: { unlocked: false, completed: false, hintsUsed: 0, wrongAttempts: 0, scoreAwarded: 0 },
    4: { unlocked: false, completed: false, hintsUsed: 0, wrongAttempts: 0, scoreAwarded: 0 },
    5: { unlocked: false, completed: false, hintsUsed: 0, wrongAttempts: 0, scoreAwarded: 0 }
  };
}

function createInitialState(): GameState {
  return {
    screen: 'START',
    teamName: '',
    currentMission: 1,
    missions: createInitialMissions(),
    completedAt: null
  };
}

function loadSavedState(): GameState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || !parsed.missions || !parsed.missions[1]) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadSavedState());
  const [rewardMission, setRewardMission] = useState<MissionId | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [gameState]);

  const handleStartMission = (teamName: string) => {
    setGameState((prev) => ({
      ...prev,
      screen: 'PLAYING',
      teamName
    }));
  };

  const handleSelectMission = (id: MissionId) => {
    setGameState((prev) => {
      if (!prev.missions[id].unlocked) return prev;
      return { ...prev, currentMission: id };
    });
  };

  const handleUseHint = (missionId: MissionId) => {
    setGameState((prev) => {
      const m = prev.missions[missionId];
      if (m.completed) return prev;
      return {
        ...prev,
        missions: {
          ...prev.missions,
          [missionId]: {
            ...m,
            hintsUsed: m.hintsUsed + 1
          }
        }
      };
    });
  };

  const handleWrongAttempt = (missionId: MissionId) => {
    setGameState((prev) => {
      const m = prev.missions[missionId];
      if (m.completed) return prev;
      return {
        ...prev,
        missions: {
          ...prev.missions,
          [missionId]: {
            ...m,
            wrongAttempts: m.wrongAttempts + 1
          }
        }
      };
    });
  };

  const handleCompleteMission = (missionId: MissionId) => {
    setGameState((prev) => {
      const m = prev.missions[missionId];
      if (m.completed) return prev;

      const earned = calculateMissionScore(m.hintsUsed, m.wrongAttempts);
      const nextMissions = {
        ...prev.missions,
        [missionId]: {
          ...m,
          completed: true,
          scoreAwarded: earned
        }
      };

      if (missionId < 5) {
        const nextId = (missionId + 1) as MissionId;
        nextMissions[nextId] = {
          ...nextMissions[nextId],
          unlocked: true
        };
      }

      return {
        ...prev,
        missions: nextMissions,
        completedAt: missionId === 5 ? new Date().toISOString() : prev.completedAt
      };
    });

    setRewardMission(missionId);
  };

  const handleContinueFromReward = () => {
    if (!rewardMission) return;
    const finishedId = rewardMission;
    setRewardMission(null);

    if (finishedId === 5) {
      setGameState((prev) => ({ ...prev, screen: 'VICTORY' }));
    } else {
      const nextId = (finishedId + 1) as MissionId;
      setGameState((prev) => ({ ...prev, currentMission: nextId }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetGame = () => {
    const fresh = createInitialState();
    setRewardMission(null);
    setGameState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (gameState.screen === 'START') {
    return (
      <StartScreen
        initialTeamName={gameState.teamName}
        onStartMission={handleStartMission}
      />
    );
  }

  if (gameState.screen === 'VICTORY') {
    return (
      <VictoryScreen
        teamName={gameState.teamName}
        missions={gameState.missions}
        completedAt={gameState.completedAt}
        onPlayAgain={handleResetGame}
      />
    );
  }

  const activeMission = gameState.currentMission;
  const activeProgress = gameState.missions[activeMission];

  return (
    <div className="min-h-screen console-grid-bg flex flex-col">
      <ConsoleHeader
        teamName={gameState.teamName}
        currentMission={activeMission}
        missions={gameState.missions}
        onSelectMission={handleSelectMission}
        onResetGame={handleResetGame}
      />

      <div className="flex-1">
        {activeMission === 1 && (
          <Mission1Files
            progress={activeProgress}
            onUseHint={() => handleUseHint(1)}
            onWrongAttempt={() => handleWrongAttempt(1)}
            onSuccess={() => handleCompleteMission(1)}
          />
        )}
        {activeMission === 2 && (
          <Mission2Code
            progress={activeProgress}
            onUseHint={() => handleUseHint(2)}
            onWrongAttempt={() => handleWrongAttempt(2)}
            onSuccess={() => handleCompleteMission(2)}
          />
        )}
        {activeMission === 3 && (
          <Mission3Detectives
            progress={activeProgress}
            onUseHint={() => handleUseHint(3)}
            onWrongAttempt={() => handleWrongAttempt(3)}
            onSuccess={() => handleCompleteMission(3)}
          />
        )}
        {activeMission === 4 && (
          <Mission4Alert
            progress={activeProgress}
            onUseHint={() => handleUseHint(4)}
            onWrongAttempt={() => handleWrongAttempt(4)}
            onSuccess={() => handleCompleteMission(4)}
          />
        )}
        {activeMission === 5 && (
          <Mission5Final
            progress={activeProgress}
            onUseHint={() => handleUseHint(5)}
            onWrongAttempt={() => handleWrongAttempt(5)}
            onSuccess={() => handleCompleteMission(5)}
          />
        )}
      </div>

      <FragmentVaultBar missions={gameState.missions} />

      {rewardMission !== null && (
        <MissionRewardModal
          missionId={rewardMission}
          progress={gameState.missions[rewardMission]}
          onContinue={handleContinueFromReward}
        />
      )}
    </div>
  );
}
