import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  LockOpen,
  MessageSquareWarning,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { LEVEL4_HINTS, LEVEL4_SCENARIOS } from '../../data/missions';
import { MissionProgress } from '../../types/game';
import { MissionLayout } from '../MissionLayout';

interface Mission4AlertProps {
  progress: MissionProgress;
  onUseHint: () => void;
  onWrongAttempt: () => void;
  onSuccess: () => void;
}

export function Mission4Alert({
  progress,
  onUseHint,
  onWrongAttempt,
  onSuccess
}: Mission4AlertProps) {
  const [solvedIds, setSolvedIds] = useState<number[]>(
    progress.completed ? LEVEL4_SCENARIOS.map((s) => s.id) : []
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);
  const [systemSafeFlash, setSystemSafeFlash] = useState(progress.completed);

  const currentScenario = LEVEL4_SCENARIOS[activeIndex];
  const isCurrentSolved = solvedIds.includes(currentScenario.id);

  const handleSelectOption = (optionId: string) => {
    if (progress.completed || systemSafeFlash || isCurrentSolved) return;

    const chosen = currentScenario.options.find((o) => o.id === optionId);
    if (!chosen) return;

    if (chosen.isCorrect) {
      const updatedSolved = Array.from(new Set([...solvedIds, currentScenario.id]));
      setSolvedIds(updatedSolved);
      setFeedback({ type: 'success', message: chosen.feedback });

      if (updatedSolved.length === LEVEL4_SCENARIOS.length) {
        setSystemSafeFlash(true);
        window.setTimeout(() => {
          onSuccess();
        }, 1100);
      } else {
        window.setTimeout(() => {
          const nextIdx = LEVEL4_SCENARIOS.findIndex((s) => !updatedSolved.includes(s.id));
          if (nextIdx !== -1) {
            setActiveIndex(nextIdx);
            setFeedback(null);
          }
        }, 1150);
      }
    } else {
      onWrongAttempt();
      setFeedback({ type: 'error', message: chosen.feedback });
    }
  };

  return (
    <MissionLayout
      missionId={4}
      progress={progress}
      hints={LEVEL4_HINTS}
      onUseHint={onUseHint}
    >
      <div className="space-y-5">
        {/* Scenario Progress Tabs */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {LEVEL4_SCENARIOS.map((scenario, idx) => {
            const solved = solvedIds.includes(scenario.id);
            const active = activeIndex === idx;

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setFeedback(null);
                }}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/15 text-white'
                    : solved
                      ? 'border-lime-400/40 bg-lime-500/10 text-lime-200'
                      : 'border-slate-800 bg-[#0B1426] text-slate-300 hover:border-slate-600'
                }`}
              >
                <div>
                  <span className="font-mono text-xs font-bold block">
                    SITUACIÓN 0{scenario.id}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {solved ? 'Resuelta' : active ? 'En análisis' : 'Pendiente'}
                  </span>
                </div>
                {solved ? (
                  <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                ) : (
                  <MessageSquareWarning className="h-4 w-4 text-orange-300 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Scenario Card */}
        <div className="rounded-2xl border border-teal-500/25 bg-[#0B1426]/95 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="text-xs text-slate-300">
              <span className="font-mono font-bold text-cyan-300">
                ALERTA {currentScenario.id} DE {LEVEL4_SCENARIOS.length}
              </span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span>{currentScenario.context}</span>
            </div>

            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {solvedIds.length}/{LEVEL4_SCENARIOS.length} alertas resueltas
            </span>
          </div>

          {/* Incoming Message Display */}
          <div className="mt-5 rounded-xl border border-orange-400/25 bg-[#070E1D] p-5">
            <p className="text-xs font-semibold text-orange-300">{currentScenario.sender}</p>
            <p className="mt-2 font-display text-lg sm:text-xl font-semibold leading-snug text-white">
              {currentScenario.message}
            </p>
          </div>

          <p className="mt-5 text-sm font-semibold text-slate-200">
            ¿Qué acción decide tomar el equipo?
          </p>

          <div className="mt-3 grid gap-3">
            {currentScenario.options.map((option) => {
              const showAsSolved = isCurrentSolved && option.isCorrect;

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={progress.completed || isCurrentSolved}
                  onClick={() => handleSelectOption(option.id)}
                  className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left text-sm sm:text-base transition-all ${
                    showAsSolved
                      ? 'border-lime-400 bg-lime-500/15 text-lime-100'
                      : 'border-slate-700/80 bg-[#081020] text-slate-100 hover:border-cyan-400 hover:bg-[#0D1A33] disabled:opacity-75'
                  }`}
                >
                  <span>{option.label}</span>
                  {showAsSolved && <CheckCircle2 className="h-5 w-5 shrink-0 text-lime-300" />}
                </button>
              );
            })}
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
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-lime-300" />
              ) : (
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" />
              )}
              <span>{feedback.message}</span>
            </motion.div>
          )}

          {systemSafeFlash && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 flex items-center justify-center gap-3 rounded-xl border border-lime-400/50 bg-lime-500/20 px-5 py-4 font-display text-base font-bold text-lime-200"
            >
              <LockOpen className="h-5 w-5 text-lime-300" />
              <span>SISTEMA SEGURO VERIFICADO — TODAS LAS ALERTAS NEUTRALIZADAS</span>
            </motion.div>
          )}
        </div>
      </div>
    </MissionLayout>
  );
}
