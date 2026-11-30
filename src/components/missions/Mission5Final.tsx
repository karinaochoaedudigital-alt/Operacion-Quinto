import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Cpu,
  Delete,
  FileText,
  KeyRound,
  Newspaper,
  ShieldAlert,
  ShieldCheck,
  Unlock
} from 'lucide-react';
import { LEVEL5_HINTS, LEVEL5_MASTER_KEY } from '../../data/missions';
import { MissionProgress } from '../../types/game';
import { MissionLayout } from '../MissionLayout';

interface Mission5FinalProps {
  progress: MissionProgress;
  onUseHint: () => void;
  onWrongAttempt: () => void;
  onSuccess: () => void;
}

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'C', 'D', 'E', 'K', 'P', 'R', 'S'];

export function Mission5Final({
  progress,
  onUseHint,
  onWrongAttempt,
  onSuccess
}: Mission5FinalProps) {
  const [activeTab, setActiveTab] = useState<1 | 2 | 3 | 4>(1);
  const [codeChars, setCodeChars] = useState<string[]>(
    progress.completed ? LEVEL5_MASTER_KEY.split('') : []
  );
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );
  const [isUnlockingCore, setIsUnlockingCore] = useState(false);

  const handleAppendChar = useCallback(
    (char: string) => {
      if (progress.completed || isUnlockingCore) return;
      setCodeChars((prev) => (prev.length < 4 ? [...prev, char.toUpperCase()] : prev));
      setFeedback(null);
    },
    [progress.completed, isUnlockingCore]
  );

  const handleBackspace = useCallback(() => {
    if (progress.completed || isUnlockingCore) return;
    setCodeChars((prev) => prev.slice(0, -1));
    setFeedback(null);
  }, [progress.completed, isUnlockingCore]);

  const handleSubmitCode = useCallback(() => {
    if (progress.completed || isUnlockingCore) return;

    if (codeChars.length < 4) {
      setFeedback({
        type: 'error',
        message: 'La clave maestra necesita 4 caracteres (uno por cada módulo del núcleo).'
      });
      return;
    }

    const entered = codeChars.join('');
    if (entered === LEVEL5_MASTER_KEY) {
      setIsUnlockingCore(true);
      setFeedback({
        type: 'success',
        message: '¡CLAVE ACEPTADA! Reactivando la Central Digital Escolar...'
      });
      window.setTimeout(() => {
        onSuccess();
      }, 1500);
      return;
    }

    onWrongAttempt();

    const expected = LEVEL5_MASTER_KEY.split('');
    const correctPositions = codeChars
      .map((c, idx) => (c === expected[idx] ? idx + 1 : null))
      .filter((v): v is number => v !== null);

    if (correctPositions.length > 0) {
      setFeedback({
        type: 'error',
        message: `¡Casi! La posición ${correctPositions.join(' y ')} coincide, pero revisá los demás módulos antes de reintentar.`
      });
    } else {
      setFeedback({
        type: 'error',
        message:
          'Clave incorrecta. Revisá cada uno de los 4 módulos del núcleo y recordá las pistas de las misiones anteriores.'
      });
    }
  }, [codeChars, isUnlockingCore, onSuccess, onWrongAttempt, progress.completed]);

  // Allow keyboard typing directly into the terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (progress.completed || isUnlockingCore) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmitCode();
      } else if (/^[a-zA-Z0-9]$/.test(e.key)) {
        handleAppendChar(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAppendChar, handleBackspace, handleSubmitCode, isUnlockingCore, progress.completed]);

  const modules = [
    { id: 1 as const, label: 'Módulo 1 · Archivo', icon: FileText },
    { id: 2 as const, label: 'Módulo 2 · Secuencia', icon: Cpu },
    { id: 3 as const, label: 'Módulo 3 · Fuente', icon: Newspaper },
    { id: 4 as const, label: 'Módulo 4 · Seguridad', icon: ShieldCheck }
  ];

  return (
    <MissionLayout
      missionId={5}
      progress={progress}
      hints={LEVEL5_HINTS}
      onUseHint={onUseHint}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 4 Integrated Core Modules */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-700/75 bg-[#0B1426]/95 p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Acertijos del Núcleo (4 caracteres en orden)
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Resolvé cada módulo para descubrir los 4 caracteres de la clave final.
          </p>

          {/* Module Switcher Tabs */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveTab(mod.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                      : 'border-slate-800 bg-[#070E1D] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span className="truncate">{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Module Content */}
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#070E1D] p-5">
            {activeTab === 1 && (
              <div>
                <p className="font-mono text-xs font-bold text-cyan-300">
                  MÓDULO 01 · ARCHIVO PERDIDO
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  El servidor asignó credenciales numéricas a los cuatro formatos de documentos que
                  investigaron en la escuela. Solo la extensión del archivo que logró superar la
                  Misión 01 habilita el acceso del primer espacio:
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-sm">
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] px-3.5 py-2.5 text-slate-300">
                    <span className="font-bold text-cyan-300">[ 2 ]</span> .txt
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] px-3.5 py-2.5 text-slate-300">
                    <span className="font-bold text-cyan-300">[ 4 ]</span> .docx
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] px-3.5 py-2.5 text-slate-300">
                    <span className="font-bold text-cyan-300">[ 7 ]</span> .pdf
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] px-3.5 py-2.5 text-slate-300">
                    <span className="font-bold text-cyan-300">[ 9 ]</span> .pptx
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  Si no recuerdan qué archivo recuperaron, revisen la Bóveda de fragmentos debajo de
                  la consola.
                </p>
              </div>
            )}

            {activeTab === 2 && (
              <div>
                <p className="font-mono text-xs font-bold text-cyan-300">
                  MÓDULO 02 · CÓDIGO SECRETO
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  La compuerta del segundo sector se calibra con el ritmo numérico constante de la
                  Misión 02: la diferencia exacta de bloques entre cada nodo y el siguiente.
                </p>
                <div className="mt-4 rounded-lg border border-slate-800 bg-[#0B1426] p-4 text-sm text-slate-300">
                  <p className="font-semibold text-teal-200">Registro de calibración</p>
                  <p className="mt-1 leading-relaxed">
                    Consulten en la Bóveda el fragmento de la Misión 02 o vuelvan al mapa de
                    misiones para analizar los cinco nodos de bloques y descubrir ese valor
                    constante.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 3 && (
              <div>
                <p className="font-mono text-xs font-bold text-cyan-300">
                  MÓDULO 03 · DETECTIVES DE LA INFORMACIÓN
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Dos boletines llegaron al servidor central al mismo tiempo. Solo el reporte
                  confiable validado con los criterios de la Misión 03 aporta la clave correcta:
                </p>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] p-3">
                    <span className="font-mono font-bold text-cyan-300">[ K ]</span>{' '}
                    <span className="text-slate-200">
                      "¡¡APAGÓN TOTAL EN 3 MINUTOS!! ¡Enviá tu contraseña ahora para salvar los
                      archivos de la escuela!" (Sin autor · Sin fecha).
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] p-3">
                    <span className="font-mono font-bold text-cyan-300">[ R ]</span>{' '}
                    <span className="text-slate-200">
                      "Mantenimiento de cierre escolar · Publicado el 29/11/2026 por Prof. Lucía
                      Méndez (Área TIC) · Respaldo: Acta N.º 19."
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 4 && (
              <div>
                <p className="font-mono text-xs font-bold text-cyan-300">
                  MÓDULO 04 · ALERTA DIGITAL
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Antes de reactivar la Central aparece una ventana emergente que solicita datos del
                  equipo para acelerar el sistema. Aplicá las buenas prácticas de la Misión 04 para
                  elegir el protocolo válido:
                </p>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] p-3">
                    <span className="font-mono font-bold text-cyan-300">[ E ]</span>{' '}
                    <span className="text-slate-300">
                      Ingresar el correo y la dirección de la escuela en la ventana para finalizar
                      más rápido.
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] p-3">
                    <span className="font-mono font-bold text-cyan-300">[ S ]</span>{' '}
                    <span className="text-slate-300">
                      Cerrar la ventana sospechosa sin entregar datos privados y avisar al docente.
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#0B1426] p-3">
                    <span className="font-mono font-bold text-cyan-300">[ P ]</span>{' '}
                    <span className="text-slate-300">
                      Usar la clave anotada de otro compañero para saltear la verificación.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Interactive Terminal Keypad */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-teal-500/30 bg-[#0C172D]/95 p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
                <KeyRound className="h-4 w-4 text-cyan-400" />
                <span>Terminal de Clave Final</span>
              </div>
              <span className="font-mono text-xs text-slate-400">Mouse o teclado</span>
            </div>

            {/* 4-Slot Display */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((slotIdx) => {
                const value = codeChars[slotIdx] ?? '';
                const isNext = !progress.completed && codeChars.length === slotIdx;

                return (
                  <div
                    key={slotIdx}
                    className={`flex h-16 flex-col items-center justify-center rounded-xl border font-mono text-2xl font-extrabold transition-all tabular-nums ${
                      isUnlockingCore || progress.completed
                        ? 'border-lime-400 bg-lime-500/20 text-lime-200 shadow-[0_0_20px_rgba(132,204,22,0.28)]'
                        : value
                          ? 'border-cyan-400 bg-cyan-500/15 text-white'
                          : isNext
                            ? 'border-cyan-400/70 bg-[#070E1D] text-cyan-300'
                            : 'border-slate-800 bg-[#070E1D] text-slate-600'
                    }`}
                  >
                    <span>{value || '_'}</span>
                    <span className="text-[10px] font-medium text-slate-400">
                      M{slotIdx + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Interactive Keypad */}
            <div className="mt-5 grid grid-cols-6 gap-2">
              {KEYPAD_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  disabled={progress.completed || isUnlockingCore}
                  onClick={() => handleAppendChar(key)}
                  className="flex h-11 items-center justify-center rounded-lg border border-slate-700 bg-[#081020] font-mono text-sm font-bold text-slate-100 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 disabled:opacity-50"
                >
                  {key}
                </button>
              ))}
              <button
                type="button"
                disabled={progress.completed || isUnlockingCore}
                onClick={handleBackspace}
                aria-label="Borrar último carácter"
                title="Borrar último carácter"
                className="flex h-11 items-center justify-center rounded-lg border border-orange-400/40 bg-orange-500/10 text-orange-200 transition-colors hover:bg-orange-500/20 disabled:opacity-50"
              >
                <Delete className="h-4 w-4" />
              </button>
            </div>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`mt-4 flex items-start gap-3 rounded-xl border p-3.5 text-sm ${
                  feedback.type === 'success'
                    ? 'border-lime-400/45 bg-lime-500/15 text-lime-100'
                    : 'border-orange-400/40 bg-orange-500/15 text-orange-100'
                }`}
              >
                {feedback.type === 'success' ? (
                  <Unlock className="mt-0.5 h-5 w-5 shrink-0 text-lime-300" />
                ) : (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" />
                )}
                <span>{feedback.message}</span>
              </motion.div>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            {progress.completed ? (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-lime-400/40 bg-lime-500/15 px-4 py-3 text-sm font-semibold text-lime-200">
                <CheckCircle2 className="h-5 w-5" />
                <span>Central Digital desbloqueada con clave {LEVEL5_MASTER_KEY}</span>
              </div>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={isUnlockingCore || codeChars.length === 0}
                  onClick={() => {
                    setCodeChars([]);
                    setFeedback(null);
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs font-semibold text-slate-300 hover:bg-slate-700 disabled:opacity-50"
                >
                  Limpiar
                </button>
                <button
                  type="button"
                  disabled={isUnlockingCore}
                  onClick={handleSubmitCode}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-lime-400 to-teal-400 px-5 py-3 font-display text-sm sm:text-base font-bold text-slate-950 transition-all hover:from-lime-300 hover:to-teal-300 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
                >
                  <Unlock className="h-4 w-4" />
                  <span>{isUnlockingCore ? 'Desbloqueando sistema...' : 'Desbloquear Central'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MissionLayout>
  );
}
