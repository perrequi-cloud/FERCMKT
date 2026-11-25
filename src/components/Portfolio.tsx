import React, { useState } from 'react';
import { Play, ArrowUpRight, TrendingUp } from 'lucide-react';
import {
  PortfolioCategory,
  PortfolioProject,
  SITE_CONFIG,
} from '../data/siteConfig';
import {
  filterProjectsByCategory,
  formatAspectRatioLabel,
  getCategoryProjectCount,
  getPrimaryCategory,
} from '../utils/portfolioLogic';
import { ProjectModal } from './ProjectModal';

export const Portfolio: React.FC = () => {
  const { portfolioSection } = SITE_CONFIG;
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('Todos');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = filterProjectsByCategory(
    portfolioSection.projects,
    selectedCategory
  );

  return (
    <section
      id="proyectos"
      className="py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9AE600] mb-3.5">
              {portfolioSection.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.1] text-balance">
              {portfolioSection.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            {portfolioSection.description}
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
          className="mt-10 flex flex-wrap items-center gap-2 pb-2"
        >
          {portfolioSection.categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = getCategoryProjectCount(
              portfolioSection.projects,
              category
            );
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] ${
                  isSelected
                    ? 'bg-[#9AE600] text-black shadow-sm'
                    : 'bg-[#0C0E10] text-zinc-300 border border-white/[0.08] hover:border-[#9AE600]/40 hover:text-white'
                }`}
              >
                <span>{category}</span>{' '}
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    isSelected ? 'text-black/75 font-extrabold' : 'text-zinc-500'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid: 3 Strategic Projects */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredProjects.map((project) => {
            const hasImgError = brokenImages[project.id];
            const primaryCategory = getPrimaryCategory(project);
            const formatLabel =
              project.formatLabel?.trim() ||
              formatAspectRatioLabel(project.format);
            const hasVideo =
              project.mediaType === 'video' && Boolean(project.mediaUrl);
            const cardSummary =
              project.shortDescription?.trim() || project.description;
            const hasClient = Boolean(
              project.client && project.client.trim().length > 0
            );
            const hasHighlight = Boolean(
              project.highlightNote && project.highlightNote.trim().length > 0
            );

            return (
              <article
                key={project.id}
                className="group relative rounded-3xl overflow-hidden bg-[#0B0C0E] border border-white/[0.08] hover:border-[#9AE600]/50 hover:-translate-y-1 transition-all duration-200 flex flex-col h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Ver proyecto ${project.number}: ${project.title}`}
                  className="text-left w-full flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600]"
                >
                  {/* Visual Thumbnail Container */}
                  <div className="relative w-full aspect-[4/3.6] overflow-hidden bg-zinc-950 shrink-0">
                    {!hasImgError ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className={`w-full h-full object-cover ${
                          project.thumbnailObjectPosition || 'object-center'
                        } group-hover:scale-105 transition-transform duration-300`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-zinc-900">
                        <span className="text-sm font-bold text-zinc-300">
                          {project.title}
                        </span>
                      </div>
                    )}

                    {/* Top number, format & video indicator */}
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 z-10">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-extrabold text-[#9AE600] bg-black/75 backdrop-blur-sm px-2 py-1 rounded-md border border-white/10 tabular-nums">
                          {project.number}
                        </span>
                        {formatLabel && (
                          <span className="text-[11px] font-semibold text-zinc-200 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                            {formatLabel}
                          </span>
                        )}
                      </div>

                      {hasVideo && (
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-[#9AE600] group-hover:bg-[#9AE600] group-hover:text-black transition-colors shrink-0"
                        >
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </span>
                      )}
                    </div>

                    {/* Subtle bottom transition gradient into card body */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/45 to-transparent"
                    />
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 pt-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9AE600]">
                        <span>{primaryCategory}</span>
                        {hasClient && (
                          <>
                            <span
                              aria-hidden="true"
                              className="text-zinc-600 font-normal"
                            >
                              ·
                            </span>
                            <span className="text-zinc-200 font-extrabold tracking-wide">
                              {project.client}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-lg font-extrabold text-white tracking-tight leading-snug">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        {cardSummary}
                      </p>

                      {hasHighlight && (
                        <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-start gap-1.5 text-[11px] font-semibold text-[#9AE600]">
                          <TrendingUp
                            className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{project.highlightNote}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-bold text-white group-hover:text-[#9AE600] transition-colors">
                      <span>Ver proyecto</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* In-Page Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
