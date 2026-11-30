export type ScreenMode = 'START' | 'PLAYING' | 'VICTORY';

export type MissionId = 1 | 2 | 3 | 4 | 5;

export interface MissionProgress {
  unlocked: boolean;
  completed: boolean;
  hintsUsed: number;
  wrongAttempts: number;
  scoreAwarded: number;
}

export interface GameState {
  screen: ScreenMode;
  teamName: string;
  currentMission: MissionId;
  missions: Record<MissionId, MissionProgress>;
  completedAt: string | null;
}

export interface BadgeInfo {
  id: MissionId;
  name: string;
  missionTitle: string;
  description: string;
  fragmentTitle: string;
  fragmentCode: string;
  fragmentRule: string;
}

export interface SimulatedFile {
  id: string;
  name: string;
  extension: string;
  folder: 'Documentos' | 'Multimedia' | 'Respaldos';
  typeLabel: string;
  size: string;
  modifiedDate: string;
  isEditableText: boolean;
  previewText: string;
  isCorrect: boolean;
  errorFeedback: string;
}

export type ArrowDirection = 'UP' | 'RIGHT' | 'DOWN' | 'LEFT';
export type BlockColor = 'cyan' | 'orange';

export interface SequenceStep {
  step: number;
  count: number;
  color: BlockColor;
  direction: ArrowDirection;
}

export interface NewsSource {
  id: 'A' | 'B';
  label: string;
  domain: string;
  publicationName: string;
  headline: string;
  author: string;
  publishDate: string;
  summary: string;
  evidence: string;
  isReliable: boolean;
}

export interface JustificationOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface DigitalScenario {
  id: number;
  context: string;
  sender: string;
  message: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface RankInfo {
  title: string;
  message: string;
  tier: 'training' | 'expert' | 'legendary';
}

export const MAX_POINTS_PER_MISSION = 20;
export const HINT_COST = 4;
export const WRONG_ATTEMPT_PENALTY = 1;
export const MIN_MISSION_SCORE = 8;

export function calculateMissionScore(hintsUsed: number, wrongAttempts: number): number {
  const raw = MAX_POINTS_PER_MISSION - hintsUsed * HINT_COST - wrongAttempts * WRONG_ATTEMPT_PENALTY;
  return Math.max(MIN_MISSION_SCORE, Math.min(MAX_POINTS_PER_MISSION, raw));
}

export function calculateTotalScore(missions: Record<MissionId, MissionProgress>): number {
  const total = (Object.values(missions) as MissionProgress[]).reduce(
    (sum, m) => sum + (m.completed ? m.scoreAwarded : 0),
    0
  );
  return Math.max(0, Math.min(100, total));
}

export function getTeamRank(score: number): RankInfo {
  if (score >= 86) {
    return {
      tier: 'legendary',
      title: 'AGENTES LEGENDARIOS',
      message:
        '¡Trabajo impecable! Dominaron cada desafío de la Central Digital con precisión, lógica y criterio de élite.'
    };
  }
  if (score >= 61) {
    return {
      tier: 'expert',
      title: 'AGENTES EXPERTOS',
      message:
        '¡Excelente desempeño! Superaron los bloqueos con gran criterio digital, análisis y trabajo en equipo.'
    };
  }
  return {
    tier: 'training',
    title: 'AGENTES EN ENTRENAMIENTO',
    message:
      '¡Misión cumplida, equipo! Completaron los cinco desafíos y lograron recuperar la Central Digital juntos.'
  };
}
