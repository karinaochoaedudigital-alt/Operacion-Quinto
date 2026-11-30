import { motion } from 'motion/react';
import { ArrowRight, Award, KeyRound, Sparkles } from 'lucide-react';
import { BADGES } from '../data/missions';
import { MissionId, MissionProgress } from '../types/game';

interface MissionRewardModalProps {
  missionId: MissionId;
  progress: MissionProgress;
  onContinue: () => void;
}

export function MissionRewardModal({
  missionId,
  progress,
  onContinue
}: MissionRewardModalProps) {
  const badge = BADGES[missionId];
  const isFinal = missionId === 5;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="w-full max-w-lg rounded-2xl border border-lime-400/35 bg-[#0B1528] p-6 sm:p-8 shadow-[0_0_50px_rgba(132,204,22,0.18)]"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5 text-lime-300">
            <Award className="h-5 w-5" />
            <span className="font-mono text-xs font-bold tracking-wider uppercase">
              Misión {missionId.toString().padStart(2, '0')} superada
            </span>
          </div>
          <span className="font-mono text-sm font-bold text-lime-300 tabular-nums">
            +{progress.scoreAwarded} / 20 pts
          </span>
        </div>

        <h2
          id="reward-modal-title"
          className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white"
        >
          ¡Insignia desbloqueada!
        </h2>

        {/* Badge Box */}
        <div className="mt-5 flex items-start gap-4 rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-lime-400 text-slate-950">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display text-lg font-extrabold tracking-wide text-cyan-200">
              {badge.name}
            </p>
            <p className="mt-1 text-sm text-slate-300">{badge.description}</p>
          </div>
        </div>

        {/* Fragment Delivered */}
        <div className="mt-4 rounded-xl border border-teal-500/30 bg-[#071020] p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
              <KeyRound className="h-4 w-4" />
              <span>{badge.fragmentTitle}</span>
            </div>
            <span className="font-mono text-sm font-bold text-lime-300">
              {badge.fragmentCode}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-300">{badge.fragmentRule}</p>
        </div>

        {/* Points summary */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
          <span>
            Pistas usadas: <strong className="text-slate-200">{progress.hintsUsed}</strong>
          </span>
          <span>
            Intentos fallidos: <strong className="text-slate-200">{progress.wrongAttempts}</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-lime-400 to-teal-400 px-6 py-3.5 font-display text-base font-bold text-slate-950 transition-all hover:from-lime-300 hover:to-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
        >
          <span>
            {isFinal ? 'Ver pantalla de victoria' : `Ir a la Misión 0${missionId + 1}`}
          </span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </motion.div>
    </div>
  );
}
