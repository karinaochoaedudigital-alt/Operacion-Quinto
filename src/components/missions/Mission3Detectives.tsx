import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  FileSearch,
  Globe,
  ShieldAlert,
  UserCheck
} from 'lucide-react';
import { LEVEL3_HINTS, LEVEL3_JUSTIFICATIONS, LEVEL3_SOURCES } from '../../data/missions';
import { MissionProgress } from '../../types/game';
import { MissionLayout } from '../MissionLayout';

interface Mission3DetectivesProps {
  progress: MissionProgress;
  onUseHint: () => void;
  onWrongAttempt: () => void;
  onSuccess: () => void;
}

export function Mission3Detectives({
  progress,
  onUseHint,
  onWrongAttempt,
  onSuccess
}: Mission3DetectivesProps) {
  const [selectedSource, setSelectedSource] = useState<'A' | 'B' | null>(
    progress.completed ? 'A' : null
  );
  const [selectedJustification, setSelectedJustification] = useState<string | null>(
    progress.completed ? 'j2' : null
  );
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );
  const [showVerifiedStamp, setShowVerifiedStamp] = useState(progress.completed);

  const handleVerify = () => {
    if (progress.completed || showVerifiedStamp) return;

    if (!selectedSource || !selectedJustification) {
      setFeedback({
        type: 'error',
        message: 'Completá los dos pasos: elegí una fuente y seleccioná por qué es confiable.'
      });
      return;
    }

    const sourceObj = LEVEL3_SOURCES.find((s) => s.id === selectedSource);
    const reasonObj = LEVEL3_JUSTIFICATIONS.find((j) => j.id === selectedJustification);

    if (sourceObj?.isReliable && reasonObj?.isCorrect) {
      setShowVerifiedStamp(true);
      setFeedback({
        type: 'success',
        message: '¡Verificación exitosa! Fuente confiable confirmada con argumentos sólidos.'
      });
      window.setTimeout(() => {
        onSuccess();
      }, 1050);
      return;
    }

    onWrongAttempt();

    if (!sourceObj?.isReliable) {
      setFeedback({
        type: 'error',
        message:
          '¡Ojo con esa fuente! Revisá si tiene autor identificado, fecha real y evidencias comprobables, o si solo intenta llamar la atención.'
      });
    } else {
      setFeedback({
        type: 'error',
        message:
          'Elegiste bien la fuente, pero revisá la justificación: pensá qué datos concretos demuestran que una noticia es seria.'
      });
    }
  };

  return (
    <MissionLayout
      missionId={3}
      progress={progress}
      hints={LEVEL3_HINTS}
      onUseHint={onUseHint}
    >
      <div className="space-y-5">
        {/* Two Neutral Comparison Sources */}
        <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
          {LEVEL3_SOURCES.map((source) => {
            const isChosen = selectedSource === source.id;

            return (
              <article
                key={source.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-all ${
                  isChosen
                    ? 'border-cyan-400 bg-[#0D1A33] shadow-[0_0_24px_rgba(6,182,212,0.16)]'
                    : 'border-slate-700/75 bg-[#0B1426]/95'
                }`}
              >
                <div>
                  {/* Simulated Browser Address Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs text-slate-400">
                    <div className="flex items-center gap-2 font-mono text-cyan-300">
                      <Globe className="h-3.5 w-3.5" />
                      <span>{source.domain}</span>
                    </div>
                    <span className="font-semibold text-slate-300">{source.label}</span>
                  </div>

                  <p className="mt-3 text-xs font-medium text-slate-400">
                    {source.publicationName}
                  </p>

                  <h2 className="mt-1.5 font-display text-lg sm:text-xl font-bold leading-snug text-white">
                    {source.headline}
                  </h2>

                  {/* Author & Date Metadata (clean unboxed text) */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-slate-400" />
                      <span>{source.author}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{source.publishDate}</span>
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-200">{source.summary}</p>

                  <div className="mt-4 rounded-xl border border-slate-800 bg-[#070E1D] p-3.5 text-xs leading-relaxed text-slate-300">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                      <FileSearch className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Respaldo y evidencias</span>
                    </div>
                    <p className="mt-1">{source.evidence}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    disabled={progress.completed}
                    onClick={() => {
                      setSelectedSource(source.id);
                      if (feedback?.type === 'error') setFeedback(null);
                    }}
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                      isChosen
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-cyan-400/60 hover:text-white'
                    }`}
                  >
                    {isChosen ? `${source.label} seleccionada` : `Elegir ${source.label} como confiable`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Step 2: Justification Decision */}
        <div className="rounded-2xl border border-teal-500/25 bg-[#0C172D]/95 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Paso 2: Justificá la elección de tu equipo
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                ¿Qué característica demuestra que la fuente elegida es confiable?
              </p>
            </div>

            {showVerifiedStamp && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                className="flex items-center gap-2 rounded-xl border-2 border-lime-400 bg-lime-500/15 px-4 py-2 font-mono text-xs font-extrabold tracking-wider text-lime-300"
              >
                <BadgeCheck className="h-5 w-5" />
                <span>INFORMACIÓN VERIFICADA</span>
              </motion.div>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {LEVEL3_JUSTIFICATIONS.map((opt) => {
              const isSelected = selectedJustification === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={progress.completed}
                  onClick={() => {
                    setSelectedJustification(opt.id);
                    if (feedback?.type === 'error') setFeedback(null);
                  }}
                  className={`rounded-xl border p-4 text-left text-sm leading-relaxed transition-all ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-500/15 text-white'
                      : 'border-slate-800 bg-[#070E1D] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {opt.text}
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
                <span>Veredicto validado: Fuente A con autor, fecha y evidencias</span>
              </div>
            ) : (
              <button
                type="button"
                disabled={showVerifiedStamp}
                onClick={handleVerify}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-8 py-3.5 font-display text-sm sm:text-base font-bold text-slate-950 transition-all hover:from-cyan-300 hover:to-teal-300 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Emitir veredicto</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </MissionLayout>
  );
}
