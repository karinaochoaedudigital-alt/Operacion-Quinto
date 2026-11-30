import { ReactNode } from 'react';
import { CheckCircle2, HelpCircle, Lightbulb, Target } from 'lucide-react';
import { MISSION_META } from '../data/missions';
import { MissionId, MissionProgress } from '../types/game';

interface MissionLayoutProps {
  missionId: MissionId;
  progress: MissionProgress;
  hints: string[];
  onUseHint: () => void;
  children: ReactNode;
}

export function MissionLayout({
  missionId,
  progress,
  hints,
  onUseHint,
  children
}: MissionLayoutProps) {
  const meta = MISSION_META[missionId];
  const visibleHints = hints.slice(0, progress.hintsUsed);
  const canRequestHint = !progress.completed && progress.hintsUsed < hints.length;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6">
      {/* Mission Header Card */}
      <section className="rounded-2xl border border-cyan-500/20 bg-[#0B1426]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-300">
              <span className="font-mono font-bold uppercase tracking-wider">
                Desafío {meta.code} de 05
              </span>
              {progress.completed && (
                <>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-lime-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Completada ({progress.scoreAwarded} pts)</span>
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {meta.fullTitle}
            </h1>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
              {meta.narrative}
            </p>
          </div>

          {/* Hint Control */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <button
              type="button"
              disabled={!canRequestHint}
              onClick={onUseHint}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${
                canRequestHint
                  ? 'border-orange-400/40 bg-orange-500/10 text-orange-200 hover:bg-orange-500/20'
                  : 'cursor-not-allowed border-slate-800 bg-slate-900/60 text-slate-500'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span>
                {progress.completed
                  ? 'Misión resuelta'
                  : progress.hintsUsed >= hints.length
                    ? 'Sin más pistas'
                    : `Pedir pista (${progress.hintsUsed}/${hints.length}) · -4 pts`}
              </span>
            </button>
          </div>
        </div>

        {/* Mission Objective */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-500/25 bg-[#071020] p-4">
          <Target className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Objetivo de la misión
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-slate-100">{meta.objective}</p>
          </div>
        </div>

        {/* Revealed Hints */}
        {visibleHints.length > 0 && (
          <div className="mt-4 space-y-2">
            {visibleHints.map((hint, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-orange-400/30 bg-orange-500/10 px-4 py-3 text-sm text-orange-100"
              >
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />
                <div>
                  <span className="font-mono text-xs font-bold text-orange-300">
                    PISTA {idx + 1}:{' '}
                  </span>
                  <span>{hint}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Challenge Stage */}
      <section className="mt-5">{children}</section>
    </main>
  );
}
