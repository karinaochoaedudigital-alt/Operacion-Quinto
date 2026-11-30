import { useState } from 'react';
import { Check, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { MISSION_META } from '../data/missions';
import { MissionId, MissionProgress, calculateTotalScore } from '../types/game';

interface ConsoleHeaderProps {
  teamName: string;
  currentMission: MissionId;
  missions: Record<MissionId, MissionProgress>;
  onSelectMission: (id: MissionId) => void;
  onResetGame: () => void;
}

export function ConsoleHeader({
  teamName,
  currentMission,
  missions,
  onSelectMission,
  onResetGame
}: ConsoleHeaderProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const missionIds: MissionId[] = [1, 2, 3, 4, 5];
  const completedCount = missionIds.filter((id) => missions[id].completed).length;
  const progressPercent = Math.round((completedCount / 5) * 100);
  const totalScore = calculateTotalScore(missions);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-cyan-500/20 bg-[#070E1D]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 lg:flex-nowrap lg:gap-8">
          {/* Zone 1: Brand mark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              OPERACIÓN ÚLTIMO NIVEL
            </span>
          </div>

          {/* Zone 2: Mission Map Stepper */}
          <nav
            aria-label="Mapa de misiones"
            className="flex items-center gap-1.5 overflow-x-auto py-1"
          >
            {missionIds.map((id) => {
              const state = missions[id];
              const isCurrent = currentMission === id;
              const isClickable = state.unlocked;
              const meta = MISSION_META[id];

              return (
                <button
                  key={id}
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && onSelectMission(id)}
                  title={
                    isClickable
                      ? `${meta.code}. ${meta.shortTitle}`
                      : `Misión ${meta.code} bloqueada`
                  }
                  className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isCurrent
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.22)]'
                      : state.completed
                        ? 'border-lime-400/35 bg-lime-500/10 text-lime-200 hover:bg-lime-500/20'
                        : isClickable
                          ? 'border-slate-700 bg-slate-800/70 text-slate-200 hover:border-cyan-500/40'
                          : 'cursor-not-allowed border-slate-800/80 bg-slate-900/50 text-slate-500'
                  }`}
                >
                  {state.completed ? (
                    <Check className="h-3.5 w-3.5 text-lime-400" />
                  ) : !state.unlocked ? (
                    <Lock className="h-3.5 w-3.5 text-slate-500" />
                  ) : (
                    <span className="font-mono text-[11px] text-cyan-300">{meta.code}</span>
                  )}
                  <span className="hidden md:inline">{meta.shortTitle}</span>
                  <span className="md:hidden font-mono">{meta.code}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Score, Team, and Reset Action */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap">
              <span className="max-w-[140px] truncate font-medium text-cyan-200">{teamName}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="font-mono font-bold text-lime-300 tabular-nums">
                {totalScore} / 100 pts
              </span>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-orange-400/50 hover:text-orange-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetGame();
                  }}
                  className="rounded-lg bg-orange-500 px-2.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-orange-400 whitespace-nowrap shrink-0"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>

        {/* General Progress Bar */}
        <div className="flex items-center gap-3 pb-2.5">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-lime-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            {completedCount}/5 completadas ({progressPercent}%)
          </span>
        </div>
      </div>
    </header>
  );
}
