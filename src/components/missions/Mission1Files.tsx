import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Search,
  ShieldAlert
} from 'lucide-react';
import { LEVEL1_FILES, LEVEL1_HINTS } from '../../data/missions';
import { MissionProgress, SimulatedFile } from '../../types/game';
import { MissionLayout } from '../MissionLayout';

interface Mission1FilesProps {
  progress: MissionProgress;
  onUseHint: () => void;
  onWrongAttempt: () => void;
  onSuccess: () => void;
}

type FolderFilter = 'Todas' | 'Documentos' | 'Multimedia' | 'Respaldos';

export function Mission1Files({
  progress,
  onUseHint,
  onWrongAttempt,
  onSuccess
}: Mission1FilesProps) {
  const [activeFolder, setActiveFolder] = useState<FolderFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFileId, setSelectedFileId] = useState<string>(LEVEL1_FILES[0].id);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );
  const [isRecovering, setIsRecovering] = useState(false);

  const filteredFiles = useMemo(() => {
    return LEVEL1_FILES.filter((file) => {
      const folderOk = activeFolder === 'Todas' || file.folder === activeFolder;
      const queryOk =
        searchQuery.trim() === '' ||
        file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.extension.toLowerCase().includes(searchQuery.toLowerCase());
      return folderOk && queryOk;
    });
  }, [activeFolder, searchQuery]);

  const selectedFile: SimulatedFile =
    LEVEL1_FILES.find((f) => f.id === selectedFileId) ?? LEVEL1_FILES[0];

  const getFileIcon = (ext: string) => {
    if (ext === '.jpg' || ext === '.png') return FileImage;
    if (ext === '.mp3') return FileAudio;
    if (ext === '.pptx') return FileSpreadsheet;
    return FileText;
  };

  const handleConfirmSelection = () => {
    if (progress.completed || isRecovering) return;

    if (selectedFile.isCorrect) {
      setFeedback({
        type: 'success',
        message: '¡Archivo verificado! Recuperando informe_final.docx desde la carpeta Documentos...'
      });
      setIsRecovering(true);
      window.setTimeout(() => {
        onSuccess();
      }, 950);
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        message: selectedFile.errorFeedback
      });
    }
  };

  const folders: FolderFilter[] = ['Todas', 'Documentos', 'Multimedia', 'Respaldos'];

  return (
    <MissionLayout
      missionId={1}
      progress={progress}
      hints={LEVEL1_HINTS}
      onUseHint={onUseHint}
    >
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Simulated Folder Explorer */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-700/70 bg-[#0B1426]/95 p-5">
          {/* Explorer Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
              <FolderOpen className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-xs sm:text-sm">
                Equipo / Central_Escolar / {activeFolder}
              </span>
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar archivo o extensión"
                aria-label="Buscar archivo o extensión"
                className="w-full rounded-lg border border-slate-700 bg-[#060B17] py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Folder Filter Tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#070E1D] p-1.5">
            {folders.map((folder) => (
              <button
                key={folder}
                type="button"
                onClick={() => setActiveFolder(folder)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeFolder === folder
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {folder}
              </button>
            ))}
          </div>

          {/* File Rows */}
          <div className="mt-4 space-y-2" role="listbox" aria-label="Lista de archivos">
            {filteredFiles.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-[#070E1D] p-6 text-center text-sm text-slate-400">
                No hay archivos que coincidan con "{searchQuery}". Probá borrar la búsqueda.
              </div>
            ) : (
              filteredFiles.map((file) => {
                const Icon = getFileIcon(file.extension);
                const isSelected = selectedFile.id === file.id;

                return (
                  <button
                    key={file.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedFileId(file.id);
                      if (feedback?.type === 'error') setFeedback(null);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_16px_rgba(6,182,212,0.16)]'
                        : 'border-slate-800 bg-[#081020] hover:border-slate-600 hover:bg-[#0D182F]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
                            : 'border-slate-700 bg-slate-800/80 text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm font-semibold text-white">
                          {file.name}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {file.folder} · {file.typeLabel}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 shrink-0 tabular-nums">
                      <span>{file.size}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span>{file.modifiedDate}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: File Inspector & Action Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-teal-500/25 bg-[#0C172D]/95 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Inspector de archivo seleccionado
            </p>

            <div className="mt-3 rounded-xl border border-slate-700/80 bg-[#070E1D] p-4">
              <p className="font-mono text-lg font-bold text-white break-all">
                {selectedFile.name}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-800 pt-3 text-xs">
                <div>
                  <dt className="text-slate-400">Extensión</dt>
                  <dd className="mt-0.5 font-mono font-bold text-cyan-300">
                    {selectedFile.extension}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Carpeta</dt>
                  <dd className="mt-0.5 font-medium text-slate-200">{selectedFile.folder}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Texto editable</dt>
                  <dd
                    className={`mt-0.5 font-semibold ${
                      selectedFile.isEditableText ? 'text-lime-300' : 'text-orange-300'
                    }`}
                  >
                    {selectedFile.isEditableText ? 'Sí, editable' : 'No editable'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Tamaño</dt>
                  <dd className="mt-0.5 font-mono text-slate-200 tabular-nums">
                    {selectedFile.size}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-slate-800 pt-3">
                <p className="text-xs font-medium text-slate-400">Vista previa del contenido</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {selectedFile.previewText}
                </p>
              </div>
            </div>

            {/* Feedback Box */}
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-sm ${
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
          </div>

          <div className="mt-6">
            {progress.completed ? (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-lime-400/40 bg-lime-500/15 px-4 py-3 text-sm font-semibold text-lime-200">
                <CheckCircle2 className="h-5 w-5" />
                <span>Archivo correcto recuperado: informe_final.docx</span>
              </div>
            ) : (
              <button
                type="button"
                disabled={isRecovering}
                onClick={handleConfirmSelection}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-5 py-3.5 font-display text-sm sm:text-base font-bold text-slate-950 transition-all hover:from-cyan-300 hover:to-teal-300 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>
                  {isRecovering
                    ? 'Recuperando archivo...'
                    : `Recuperar "${selectedFile.name}"`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </MissionLayout>
  );
}
