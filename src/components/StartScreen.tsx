import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, ShieldAlert, Terminal, Users } from 'lucide-react';
import { MISSION_META } from '../data/missions';
import { MissionId } from '../types/game';

interface StartScreenProps {
  initialTeamName: string;
  onStartMission: (teamName: string) => void;
}

export function StartScreen({ initialTeamName, onStartMission }: StartScreenProps) {
  const [teamName, setTeamName] = useState(initialTeamName);
  const [errorMsg, setErrorMsg] = useState('');
  const [bootStep, setBootStep] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setBootStep(1), 220),
      window.setTimeout(() => setBootStep(2), 520),
      window.setTimeout(() => setBootStep(3), 850)
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = teamName.trim();
    if (cleaned.length < 2) {
      setErrorMsg('Escriban un nombre de equipo de al menos 2 caracteres para activar la consola.');
      return;
    }
    setErrorMsg('');
    onStartMission(cleaned);
  };

  const missionIds: MissionId[] = [1, 2, 3, 4, 5];

  return (
    <div className="min-h-screen console-grid-bg flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        {/* Activation Banner */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-4 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2 font-mono text-cyan-300">
            <Terminal className="h-4 w-4" />
            <span>CENTRAL DIGITAL ESCOLAR</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-orange-300">
              {bootStep < 3 ? 'ACTIVANDO CONSOLA DE EMERGENCIA...' : 'CONSOLA LISTA PARA OPERAR'}
            </span>
          </div>
          <div className="font-mono text-slate-400">
            5.º GRADO · EDUCACIÓN DIGITAL Y TIC
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Hero Briefing */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-cyan-500/20 bg-[#0B1426]/90 p-6 sm:p-8 shadow-2xl"
          >
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                5 MISIONES. 1 EQUIPO. ¿PODRÁN DESBLOQUEAR EL SISTEMA?
              </p>

              <h1
                className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                OPERACIÓN ÚLTIMO NIVEL
              </h1>

              <div className="mt-5 space-y-3 text-base leading-relaxed text-slate-300">
                <p>
                  El ciclo lectivo está por terminar, pero una falla inesperada en la{' '}
                  <strong className="text-cyan-200 font-semibold">Central Digital</strong> bloqueó
                  cinco archivos fundamentales de la escuela.
                </p>
                <p>
                  Su misión como equipo de agentes digitales es superar cinco desafíos consecutivos,
                  recuperar los fragmentos de acceso y reactivar el sistema antes del cierre final.
                </p>
              </div>

              {/* 5 Locked Missions Indicator */}
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Estado de la Central Digital</span>
                  <span className="font-mono text-orange-300">5 módulos bloqueados</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {missionIds.map((id, index) => {
                    const meta = MISSION_META[id];
                    const revealed = bootStep >= 1 || index === 0;
                    return (
                      <motion.div
                        key={id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: revealed ? 1 : 0.4, scale: 1 }}
                        transition={{ duration: 0.25, delay: index * 0.08 }}
                        className="flex flex-col justify-between rounded-xl border border-slate-700/70 bg-[#081020] p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-cyan-300">
                            {meta.code}
                          </span>
                          <Lock className="h-3.5 w-3.5 text-orange-400" />
                        </div>
                        <p className="mt-2 text-xs font-medium leading-snug text-slate-200">
                          {meta.shortTitle}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Brief Team Rules */}
            <div className="mt-7 border-t border-slate-800 pt-5">
              <h2 className="text-sm font-semibold text-white">Reglas de la operación</h2>
              <ul className="mt-3 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <span className="font-mono text-cyan-400">01.</span>
                  <span>Jueguen en equipo y conversen cada paso.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-cyan-400">02.</span>
                  <span>Lean cuidadosamente cada desafío.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-cyan-400">03.</span>
                  <span>Las pistas ayudan, pero restan puntos.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-cyan-400">04.</span>
                  <span>Cada misión desbloquea la siguiente.</span>
                </li>
                <li className="flex items-start gap-2 sm:col-span-2">
                  <span className="font-mono text-lime-400">05.</span>
                  <span>
                    No gana quien termina primero, sino el equipo que logra completar toda la
                    operación.
                  </span>
                </li>
              </ul>
            </div>
          </motion.section>

          {/* Right Team Registration & Launch Console */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-teal-500/25 bg-[#0C172D]/95 p-6 sm:p-8 shadow-2xl"
          >
            <div>
              <div className="flex items-center gap-3 text-teal-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Paso previo al ingreso</p>
                  <h2 className="font-display text-xl font-bold text-white">
                    Registro del equipo
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Elijan un nombre que los identifique como grupo (sin usar datos personales reales).
                Su progreso quedará guardado automáticamente en esta computadora.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="team-name-input"
                    className="block text-sm font-semibold text-slate-200"
                  >
                    Nombre del equipo
                  </label>
                  <input
                    id="team-name-input"
                    type="text"
                    maxLength={32}
                    value={teamName}
                    onChange={(e) => {
                      setTeamName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Ej: Los CiberHalcones"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-[#060B17] px-4 py-3 text-base text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    autoFocus
                  />
                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-2 text-xs font-medium text-orange-300"
                    >
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3.5 font-display text-base font-bold text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.28)] transition-all hover:from-cyan-300 hover:to-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <span>INICIAR MISIÓN</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            </div>

            <div className="mt-8 rounded-xl border border-slate-800 bg-[#070E1D] p-4 text-xs leading-relaxed text-slate-400">
              <p className="font-semibold text-slate-200">Sistema sin reloj obligatorio</p>
              <p className="mt-1">
                Trabajen a su ritmo. Puntaje máximo: <span className="font-mono text-lime-300">100 puntos</span>{' '}
                (20 por cada misión). No se requiere sonido ni conexión externa.
              </p>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
