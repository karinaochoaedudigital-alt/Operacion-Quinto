import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, KeyRound, Lock } from 'lucide-react';
import { BADGES } from '../data/missions';
import { MissionId, MissionProgress } from '../types/game';

interface FragmentVaultBarProps {
  missions: Record<MissionId, MissionProgress>;
}

export function FragmentVaultBar({ missions }: FragmentVaultBarProps) {
  const [expanded, setExpanded] = useState(false);
  const fragmentIds: MissionId[] = [1, 2, 3, 4];
  const unlockedCount = fragmentIds.filter((id) => missions[id].completed).length;

  return (
    <section
      aria-label="Bóveda de fragmentos e insignias"
      className="no-print mx-auto mt-6 w-full max-w-7xl px-4 pb-8 sm:px-6"
    >
      <div className="rounded-2xl border border-slate-800 bg-[#0A1324]/95">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-800/40 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
              <KeyRound className="h-4 w-4" />
              <span>Bóveda de fragmentos recuperados</span>
            </div>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {unlockedCount}/4 piezas guardadas para el Desbloqueo Final
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 shrink-0">
            <span>{expanded ? 'Ocultar bóveda' : 'Ver fragmentos'}</span>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </button>

        {expanded && (
          <div className="border-t border-slate-800 px-5 py-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {fragmentIds.map((id) => {
                const done = missions[id].completed;
                const badge = BADGES[id];

                return (
                  <div
                    key={id}
                    className={`rounded-xl border p-3.5 ${
                      done
                        ? 'border-teal-500/35 bg-[#0D1A30]'
                        : 'border-slate-800 bg-[#070D19] opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-cyan-300">
                        {done ? badge.fragmentCode : `PIEZA 0${id}`}
                      </span>
                      {done ? (
                        <Award className="h-4 w-4 text-lime-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-slate-600" />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-white">
                      {done ? badge.name : 'Bloqueada'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {done
                        ? badge.fragmentRule
                        : `Completá la Misión 0${id} para obtener este fragmento.`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
