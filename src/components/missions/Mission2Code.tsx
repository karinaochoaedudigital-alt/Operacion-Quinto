import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Cpu,
  ShieldAlert
} from 'lucide-react';
import { LEVEL2_HINTS, LEVEL2_SEQUENCE, LEVEL2_SOLUTION } from '../../data/missions';
import { ArrowDirection, BlockColor, MissionProgress } from '../../types/game';
import { MissionLayout } from '../MissionLayout';

interface Mission2CodeProps {
  progress: MissionProgress;
  onUseHint: () => void;
  onWrongAttempt: () => void;
  onSuccess: () => void;
}

const DIRECTION_LABELS: Record<ArrowDirection, string> = {
  UP: 'Arriba',
  RIGHT: 'Derecha',
  DOWN: 'Abajo',
  LEFT: 'Izquierda'
};

function DirectionIcon({ direction, className }: { direction: ArrowDirection; className?: string }) {
  switch (direction) {
    case 'UP':
      return <ArrowUp className={className} />;
    case 'RIGHT':
      return <ArrowRight className={className} />;
    case 'DOWN':
      return <ArrowDown className={className} />;
    case 'LEFT':
      return <ArrowLeft className={className} />;
  }
}

function SignalModuleCard({
  label,
  count,
  color,
  direction,
  isTarget = false
}: {
  label: string;
  count: number;
  color: BlockColor;
  direction: ArrowDirection;
  isTarget?: boolean;
}) {
  const isCyan = color === 'cyan';

  return (
    <div
      className={`flex flex-col items-center justify-between rounded-2xl border p-4 transition-all ${
        isTarget
          ? 'border-lime-400/50 bg-[#0D1C34] shadow-[0_0_24px_rgba(6,182,212,0.18)]'
          : isCyan
            ? 'border-cyan-500/35 bg-[#081326]'
            : 'border-orange-500/35 bg-[#121222]'
      }`}
    >
      <span className="font-mono text-xs font-bold text-slate-400">{label}</span>

      {/* Direction Badge */}
      <div
        className={`my-3 flex h-12 w-12 items-center justify-center rounded-xl border ${
          isCyan
            ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
            : 'border-orange-400/40 bg-orange-500/15 text-orange-300'
        }`}
      >
        <DirectionIcon direction={direction} className="h-6 w-6" />
      </div>

      {/* Block Count Visual */}
      <div className="flex max-w-[116px] flex-wrap justify-center gap-1.5 min-h-[48px] items-center content-center">
        {Array.from({ length: count }).map((_, idx) => (
          <span
            key={idx}
            className={`h-3 w-3 rounded-sm ${
              isCyan ? 'bg-cyan-400' : 'bg-orange-400'
            }`}
          />
        ))}
      </div>

      <p className="mt-2.5 text-center font-mono text-[11px] text-slate-300">
        {count} {count === 1 ? 'bloque' : 'bloques'} · {isCyan ? 'Cyan' : 'Naranja'} ·{' '}
        {DIRECTION_LABELS[direction]}
      </p>
    </div>
  );
}

export function Mission2Code({
  progress,
  onUseHint,
  onWrongAttempt,
  onSuccess
}: Mission2CodeProps) {
  const [selectedCount, setSelectedCount] = useState<number>(
    progress.completed ? LEVEL2_SOLUTION.count : 12
  );
  const [selectedColor, setSelectedColor] = useState<BlockColor>(
    progress.completed ? LEVEL2_SOLUTION.color : 'orange'
  );
  const [selectedDirection, setSelectedDirection] = useState<ArrowDirection>(
    progress.completed ? LEVEL2_SOLUTION.direction : 'RIGHT'
  );
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleTestSequence = () => {
    if (progress.completed || isUnlocking) return;

    const countMatch = selectedCount === LEVEL2_SOLUTION.count;
    const colorMatch = selectedColor === LEVEL2_SOLUTION.color;
    const dirMatch = selectedDirection === LEVEL2_SOLUTION.direction;

    if (countMatch && colorMatch && dirMatch) {
      setFeedback({
        type: 'success',
        message: '¡Secuencia exacta! Compuerta lógica desbloqueada.'
      });
      setIsUnlocking(true);
      window.setTimeout(() => {
        onSuccess();
      }, 900);
      return;
    }

    onWrongAttempt();

    const matches = [countMatch, colorMatch, dirMatch].filter(Boolean).length;
    const tips: string[] = [];
    if (!countMatch) tips.push('la cantidad de bloques');
    if (!colorMatch) tips.push('el color del módulo');
    if (!dirMatch) tips.push('la dirección de la flecha');

    setFeedback({
      type: 'error',
      message: `Acertaste ${matches} de 3 reglas. Revisá ${tips.join(' y ')} antes de volver a probar.`
    });
  };

  const countOptions = [12, 13, 14, 15];
  const directions: ArrowDirection[] = ['UP', 'RIGHT', 'DOWN', 'LEFT'];

  return (
    <MissionLayout
      missionId={2}
      progress={progress}
      hints={LEVEL2_HINTS}
      onUseHint={onUseHint}
    >
      <div className="space-y-5">
        {/* Visual Sequence Strip */}
        <div className="rounded-2xl border border-slate-700/70 bg-[#0B1426]/95 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>Secuencia de la compuerta digital</span>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Observá los 4 nodos activos para construir el Módulo 05
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {LEVEL2_SEQUENCE.map((item) => (
              <SignalModuleCard
                key={item.step}
                label={`NODO 0${item.step}`}
                count={item.count}
                color={item.color}
                direction={item.direction}
              />
            ))}

            {/* 5th Target Preview Slot */}
            <SignalModuleCard
              label="NODO 05 (TU PRUEBA)"
              count={progress.completed ? LEVEL2_SOLUTION.count : selectedCount}
              color={progress.completed ? LEVEL2_SOLUTION.color : selectedColor}
              direction={progress.completed ? LEVEL2_SOLUTION.direction : selectedDirection}
              isTarget
            />
          </div>
        </div>

        {/* Interactive Signal Builder */}
        <div className="rounded-2xl border border-teal-500/25 bg-[#0C172D]/95 p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Constructor del Módulo 05
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Configurá las tres propiedades del quinto módulo y probá si abre la compuerta.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {/* Rule 1: Count */}
            <div className="rounded-xl border border-slate-800 bg-[#070E1D] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                1. Cantidad de bloques
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {countOptions.map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={progress.completed}
                    onClick={() => {
                      setSelectedCount(n);
                      if (feedback?.type === 'error') setFeedback(null);
                    }}
                    className={`rounded-lg border py-2.5 font-mono text-sm font-bold transition-all tabular-nums ${
                      selectedCount === n
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-cyan-400/50'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Rule 2: Color */}
            <div className="rounded-xl border border-slate-800 bg-[#070E1D] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                2. Color del módulo
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={progress.completed}
                  onClick={() => {
                    setSelectedColor('cyan');
                    if (feedback?.type === 'error') setFeedback(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-semibold transition-all ${
                    selectedColor === 'cyan'
                      ? 'border-cyan-300 bg-cyan-500/25 text-cyan-100 ring-2 ring-cyan-400/40'
                      : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  <span className="h-3 w-3 rounded-sm bg-cyan-400" />
                  <span>Cyan</span>
                </button>
                <button
                  type="button"
                  disabled={progress.completed}
                  onClick={() => {
                    setSelectedColor('orange');
                    if (feedback?.type === 'error') setFeedback(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-semibold transition-all ${
                    selectedColor === 'orange'
                      ? 'border-orange-300 bg-orange-500/25 text-orange-100 ring-2 ring-orange-400/40'
                      : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-orange-400/50'
                  }`}
                >
                  <span className="h-3 w-3 rounded-sm bg-orange-400" />
                  <span>Naranja</span>
                </button>
              </div>
            </div>

            {/* Rule 3: Direction */}
            <div className="rounded-xl border border-slate-800 bg-[#070E1D] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                3. Dirección de la flecha
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {directions.map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    disabled={progress.completed}
                    aria-label={DIRECTION_LABELS[dir]}
                    title={DIRECTION_LABELS[dir]}
                    onClick={() => {
                      setSelectedDirection(dir);
                      if (feedback?.type === 'error') setFeedback(null);
                    }}
                    className={`flex items-center justify-center rounded-lg border py-2.5 transition-all ${
                      selectedDirection === dir
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-cyan-400/50'
                    }`}
                  >
                    <DirectionIcon direction={dir} className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                feedback.type === 'success'
                  ? 'border-lime-400/40 bg-lime-500/15 text-lime-100'
                  : 'border-orange-400/40 bg-orange-500/15 text-orange-100'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-300" />
              ) : (
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" />
              )}
              <span>{feedback.message}</span>
            </motion.div>
          )}

          <div className="mt-5">
            {progress.completed ? (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-lime-400/40 bg-lime-500/15 px-4 py-3 text-sm font-semibold text-lime-200">
                <CheckCircle2 className="h-5 w-5" />
                <span>Compuerta desbloqueada: 14 bloques · Cyan · Abajo</span>
              </div>
            ) : (
              <button
                type="button"
                disabled={isUnlocking}
                onClick={handleTestSequence}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-8 py-3.5 font-display text-sm sm:text-base font-bold text-slate-950 transition-all hover:from-cyan-300 hover:to-teal-300 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>{isUnlocking ? 'Validando secuencia...' : 'Probar secuencia'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </MissionLayout>
  );
}
