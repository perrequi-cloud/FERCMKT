import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  Image as ImageIcon,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { PortfolioProject, SITE_CONFIG } from '../data/siteConfig';
import {
  formatAspectRatioLabel,
  getPrimaryCategory,
  normalizeTextList,
} from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<'video' | 'image'>('video');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (project) {
      const hasPlayableVideo =
        project.mediaType === 'video' && Boolean(project.mediaUrl?.trim());
      setViewMode(hasPlayableVideo ? 'video' : 'image');
      setImgError(false);
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isVertical = project.format !== '16:9';
  const hasPlayableVideo =
    project.mediaType === 'video' && Boolean(project.mediaUrl?.trim());
  const imageSource =
    project.mediaType === 'image' && project.mediaUrl?.trim()
      ? project.mediaUrl
      : project.thumbnail;
  const formatLabel =
    project.formatLabel?.trim() || formatAspectRatioLabel(project.format);
  const primaryCategory = getPrimaryCategory(project);
  const roleItems = normalizeTextList(project.myRole);
  const resultItems = normalizeTextList(project.results);
  const structuredMetrics = project.resultMetrics ?? [];
  const featuredMetrics = structuredMetrics.filter((m) => m.featured);
  const secondaryMetrics = structuredMetrics.filter((m) => !m.featured);
  const hasClient = Boolean(project.client && project.client.trim().length > 0);
  const hasPublishedDate = Boolean(
    project.publishedDate && project.publishedDate.trim().length > 0
  );
  const hasYear = Boolean(project.year && project.year.trim().length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-[#0B0C0E] border border-white/15 shadow-2xl overflow-hidden flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#08090B] shrink-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 min-w-0">
            <span className="font-extrabold text-[#9AE600] tabular-nums">
              {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#9AE600] uppercase tracking-wider truncate">
              {primaryCategory}
            </span>
            {hasClient && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-zinc-200 font-semibold">
                  {project.client}
                </span>
              </>
            )}
            {hasPublishedDate ? (
              <>
                <span aria-hidden="true" className="hidden md:inline">
                  ·
                </span>
                <span className="hidden md:inline text-zinc-400">
                  {project.publishedDate}
                </span>
              </>
            ) : (
              hasYear && (
                <>
                  <span aria-hidden="true" className="hidden md:inline">
                    ·
                  </span>
                  <span className="hidden md:inline text-zinc-400 tabular-nums">
                    {project.year}
                  </span>
                </>
              )
            )}
            {formatLabel && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-zinc-500">
                  {formatLabel}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasPlayableVideo && (
              <div className="flex items-center bg-zinc-900 border border-white/10 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('video')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'video'
                      ? 'bg-[#9AE600] text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('image')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'image'
                      ? 'bg-[#9AE600] text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <ImageIcon className="w-3 h-3" aria-hidden="true" />
                  <span>Portada</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del proyecto"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-zinc-900 border border-white/15 text-zinc-300 hover:text-white hover:border-[#9AE600] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Media Column: Adapts to Vertical 9:16 or Horizontal 16:9 */}
            <div
              className={`${
                isVertical ? 'lg:col-span-5' : 'lg:col-span-6'
              } bg-black flex items-center justify-center p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 ${
                  isVertical
                    ? 'max-w-[200px] sm:max-w-[260px] lg:max-w-[290px] aspect-[9/16]'
                    : 'aspect-video'
                }`}
              >
                {viewMode === 'video' && hasPlayableVideo ? (
                  <video
                    key={project.mediaUrl}
                    src={project.mediaUrl}
                    poster={project.thumbnail}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    Tu navegador no admite la reproducción de video.
                  </video>
                ) : !imgError ? (
                  <img
                    src={imageSource}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <span className="text-xs text-zinc-400">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Details Column */}
            <div
              className={`${
                isVertical ? 'lg:col-span-7' : 'lg:col-span-6'
              } p-5 sm:p-6 flex flex-col justify-between`}
            >
              <div>
                {/* Category & Client */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-zinc-400 mb-1.5">
                  <span className="text-[#9AE600] font-bold uppercase tracking-wider">
                    {primaryCategory}
                  </span>
                  {hasClient && (
                    <>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="text-zinc-200 font-bold">
                        Cliente: {project.client}
                      </span>
                    </>
                  )}
                  {hasPublishedDate && (
                    <>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="text-zinc-400">
                        {project.publishedDateLabel || 'Fecha de publicación'}:{' '}
                        {project.publishedDate}
                      </span>
                    </>
                  )}
                </div>

                {/* Project Title */}
                <h3
                  id="modal-project-title"
                  className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight"
                >
                  {project.title}
                </h3>

                {/* Brief Description */}
                {project.description && (
                  <p className="mt-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>
                )}

                {/* Objective */}
                {project.objective && project.objective.trim().length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-white/10">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9AE600]">
                      Objetivo del proyecto
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                      {project.objective}
                    </p>
                  </div>
                )}

                {/* Qué hice en el proyecto / Mi participación */}
                {roleItems.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-white/10">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-1.5">
                      Qué hice en el proyecto
                    </h4>
                    {roleItems.length === 1 ? (
                      <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        {roleItems[0]}
                      </p>
                    ) : (
                      <ul className="space-y-1.5">
                        {roleItems.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#9AE600] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Resultados verificables / Resultados reales — shown ONLY when non-empty */}
                {(structuredMetrics.length > 0 || resultItems.length > 0) && (
                  <div className="mt-3.5 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9AE600] flex items-center gap-1.5">
                        <TrendingUp
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                        <span>Resultados reales</span>
                      </h4>
                      {project.resultsContextNote && (
                        <span className="text-[11px] font-medium text-zinc-300 bg-[#9AE600]/10 border border-[#9AE600]/25 rounded-md px-2 py-0.5">
                          {project.resultsContextNote}
                        </span>
                      )}
                    </div>

                    {structuredMetrics.length > 0 ? (
                      <div className="space-y-2">
                        {/* Primary Featured Metrics */}
                        {featuredMetrics.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {featuredMetrics.map((metric, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl bg-[#101316] border border-[#9AE600]/35 px-3.5 py-2.5"
                              >
                                <div className="text-lg sm:text-xl font-extrabold text-[#9AE600] tracking-tight leading-none tabular-nums">
                                  {metric.value}
                                </div>
                                <div className="mt-1 text-[11px] sm:text-xs font-medium text-zinc-200">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Secondary Indicators Grid */}
                        {secondaryMetrics.length > 0 && (
                          <div
                            className={`grid grid-cols-2 ${
                              secondaryMetrics.length === 3
                                ? 'sm:grid-cols-3'
                                : 'sm:grid-cols-2'
                            } gap-2`}
                          >
                            {secondaryMetrics.map((metric, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2"
                              >
                                <div className="text-xs sm:text-sm font-extrabold text-white tracking-tight leading-snug tabular-nums">
                                  {metric.value}
                                </div>
                                <div className="mt-0.5 text-[11px] text-zinc-400 leading-tight">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : resultItems.length === 1 ? (
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-medium">
                        {resultItems[0]}
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {resultItems.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200 font-medium"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#9AE600] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Enlace discreto a la publicación original — shown ONLY when externalUrl exists */}
                {project.externalUrl && project.externalUrl.trim().length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-white/10">
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-400 hover:text-[#9AE600] transition-colors"
                    >
                      <span>Ver publicación original</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Footer Actions: Volver al portafolio & Consultar por WhatsApp */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/15 text-zinc-200 hover:text-white hover:border-white/30 text-xs font-bold transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Volver al portafolio</span>
                </button>

                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9AE600] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#acef1d] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight
                    className="w-4 h-4 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
