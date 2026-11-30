import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Download, Printer, RotateCcw, ShieldCheck, Trophy } from 'lucide-react';
import { BADGES } from '../data/missions';
import { MissionId, MissionProgress, calculateTotalScore, getTeamRank } from '../types/game';

interface VictoryScreenProps {
  teamName: string;
  missions: Record<MissionId, MissionProgress>;
  completedAt: string | null;
  onPlayAgain: () => void;
}

export function VictoryScreen({
  teamName,
  missions,
  completedAt,
  onPlayAgain
}: VictoryScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const totalScore = calculateTotalScore(missions);
  const rank = getTeamRank(totalScore);
  const missionIds: MissionId[] = [1, 2, 3, 4, 5];

  const displayDate = completedAt
    ? new Date(completedAt).toLocaleDateString('es-AR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : new Date().toLocaleDateString('es-AR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });

  // Pure canvas digital confetti celebration
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#22D3EE', '#2DD4BF', '#A3E635', '#FB923C', '#F8FAFC'];
    const particles = Array.from({ length: 85 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.6 + Math.random() * 2.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.78;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      animId = window.requestAnimationFrame(render);
    };
    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCertificate = () => {
    const safeTeam = teamName
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const badgeItemsHtml = missionIds
      .map(
        (id) =>
          `<li style="padding:10px 14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;">
            <strong style="display:block;color:#0f172a;font-size:13px;">${BADGES[id].name}</strong>
            <span style="color:#475569;font-size:12px;">${BADGES[id].missionTitle}</span>
          </li>`
      )
      .join('');

    const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Certificado — ${safeTeam} — Operación Último Nivel</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; background: #0f172a; color: #0f172a; margin: 0; padding: 32px; }
  .sheet { max-width: 900px; margin: 0 auto; background: #ffffff; border: 6px solid #0891b2; border-radius: 18px; padding: 40px 48px; box-shadow: 0 24px 60px rgba(0,0,0,0.35); }
  .kicker { font-size: 12px; letter-spacing: 2px; font-weight: 700; color: #0e7490; text-transform: uppercase; }
  h1 { margin: 10px 0 6px; font-size: 34px; color: #0f172a; }
  .sub { font-size: 16px; color: #334155; margin-bottom: 28px; }
  .team-box { background: #ecfeff; border: 2px solid #06b6d4; border-radius: 14px; padding: 20px 24px; margin-bottom: 24px; }
  .team-label { font-size: 12px; text-transform: uppercase; color: #0e7490; font-weight: 700; }
  .team-name { font-size: 28px; font-weight: 800; color: #0f172a; margin: 4px 0; }
  .stats { display: flex; gap: 24px; flex-wrap: wrap; margin-top: 10px; font-size: 15px; color: #1e293b; }
  .badges { list-style: none; padding: 0; margin: 18px 0 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
  .footer { border-top: 1px solid #cbd5e1; padding-top: 16px; display: flex; justify-content: space-between; font-size: 13px; color: #475569; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="kicker">5.º Grado · Educación Digital y TIC · Escape Room</div>
    <h1>CERTIFICADO DE MISIÓN COMPLETADA</h1>
    <div class="sub">Operación Último Nivel — La Central Digital ha sido recuperada con éxito.</div>
    <div class="team-box">
      <div class="team-label">Equipo de Agentes Digitales</div>
      <div class="team-name">${safeTeam}</div>
      <div class="stats">
        <span><strong>Rango:</strong> ${rank.title}</span>
        <span><strong>Puntaje:</strong> ${totalScore} / 100 puntos</span>
        <span><strong>Misiones:</strong> 5 / 5 completadas</span>
      </div>
    </div>
    <p style="font-size:15px;line-height:1.6;color:#334155;">${rank.message}</p>
    <h2 style="font-size:15px;margin-top:24px;color:#0f172a;">Insignias obtenidas</h2>
    <ul class="badges">${badgeItemsHtml}</ul>
    <div class="footer">
      <span>Fecha de cierre: ${displayDate}</span>
      <span>Central Digital Escolar · Operación Último Nivel</span>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileSlug = teamName
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/(^-|-$)/g, '');
    link.download = `certificado-${fileSlug || 'equipo'}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Interactive Screen Victory View */}
      <div className="no-print relative min-h-screen console-grid-bg px-4 py-10 sm:px-6">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 h-full w-full"
        />

        <div className="relative z-20 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-lime-400/35 bg-[#0B1528]/95 p-6 sm:p-10 shadow-[0_0_60px_rgba(6,182,212,0.2)]"
          >
            {/* Top Victory Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div className="flex items-center gap-3 text-lime-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-lime-400/40 bg-lime-500/15">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                    OPERACIÓN ÚLTIMO NIVEL · SISTEMA RESTABLECIDO
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    ¡MISIÓN COMPLETADA!
                  </h1>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-slate-400">Equipo</p>
                <p className="font-display text-xl font-bold text-cyan-200">{teamName}</p>
              </div>
            </div>

            {/* Required Victory Narrative */}
            <div className="mt-6 rounded-2xl border border-cyan-500/25 bg-[#071020] p-5 sm:p-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-lime-300">
                LA CENTRAL DIGITAL HA SIDO RECUPERADA.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                El sistema vuelve a funcionar. Los archivos están recuperados, las pistas fueron
                descifradas y la información fue verificada.
              </p>
              <p className="mt-2 text-base font-medium text-cyan-100">
                La operación fue un éxito gracias al trabajo en equipo.
              </p>
            </div>

            {/* Real Calculated Metrics */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
                <p className="text-xs font-medium text-slate-400">Puntaje obtenido</p>
                <p className="mt-1.5 font-mono text-3xl font-extrabold text-lime-300 tabular-nums">
                  {totalScore} <span className="text-base text-slate-400">/ 100 pts</span>
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#081020] p-5">
                <p className="text-xs font-medium text-slate-400">Misiones completadas</p>
                <p className="mt-1.5 flex items-center gap-2 font-mono text-3xl font-extrabold text-cyan-300 tabular-nums">
                  <span>5 / 5</span>
                  <CheckCircle2 className="h-6 w-6 text-lime-400" />
                </p>
              </div>

              <div className="rounded-2xl border border-teal-500/35 bg-[#0D1A30] p-5">
                <p className="text-xs font-medium text-teal-300">Rango alcanzado</p>
                <p className="mt-1.5 font-display text-lg font-extrabold text-white">
                  {rank.title}
                </p>
              </div>
            </div>

            {/* Personalized Rank Message */}
            <div className="mt-4 rounded-xl border border-slate-800 bg-[#081020] px-5 py-4 text-sm leading-relaxed text-slate-200">
              {rank.message}
            </div>

            {/* 5 Earned Badges */}
            <div className="mt-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Award className="h-5 w-5 text-lime-300" />
                <span>Insignias ganadas en la operación</span>
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {missionIds.map((id) => {
                  const badge = BADGES[id];
                  const m = missions[id];
                  return (
                    <div
                      key={id}
                      className="flex flex-col justify-between rounded-2xl border border-cyan-500/30 bg-[#081326] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-cyan-300">0{id}</span>
                          <span className="font-mono font-semibold text-lime-300 tabular-nums">
                            {m.scoreAwarded} pts
                          </span>
                        </div>
                        <p className="mt-2 font-display text-sm font-extrabold text-white">
                          {badge.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Printer className="h-4 w-4" />
                  <span>Imprimir certificado</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-2 rounded-xl border border-teal-400/40 bg-teal-500/15 px-5 py-3 text-sm font-semibold text-teal-100 transition-colors hover:bg-teal-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Guardar certificado</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-lime-400 px-7 py-3.5 font-display text-sm sm:text-base font-bold text-slate-950 transition-all hover:from-cyan-300 hover:to-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              >
                <RotateCcw className="h-4 w-4" />
                <span>VOLVER A JUGAR</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Print-Only Formal School Certificate */}
      <div className="print-only hidden p-8 text-slate-900">
        <div className="mx-auto max-w-4xl rounded-2xl border-4 border-cyan-600 bg-white p-10">
          <div className="flex items-center justify-between border-b border-slate-300 pb-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-cyan-700" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                  Educación Digital y TIC · 5.º Grado
                </p>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  OPERACIÓN ÚLTIMO NIVEL — CERTIFICADO DE EQUIPO
                </h1>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-600">{displayDate}</p>
          </div>

          <div className="my-6 rounded-xl border border-cyan-300 bg-cyan-50 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-800">
              Otorgado al equipo de agentes digitales
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">{teamName}</p>
            <p className="mt-2 text-base font-semibold text-slate-800">
              Rango: {rank.title} · Puntaje final: {totalScore} / 100 puntos · 5/5 misiones
              completadas
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-700">
            Por haber superado con éxito los cinco desafíos de recuperación de la Central Digital
            Escolar: manejo de archivos, pensamiento lógico, verificación de fuentes y ciudadanía
            digital responsable.
          </p>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {missionIds.map((id) => (
              <div key={id} className="rounded-lg border border-slate-300 bg-slate-50 p-2.5">
                <p className="text-[11px] font-bold text-slate-900">{BADGES[id].name}</p>
                <p className="mt-0.5 text-[10px] text-slate-600">{BADGES[id].missionTitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
