import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ProjectVisualMotif,
} from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Web & Full-Stack',
  'Web Application',
  'Blockchain',
  'Python & C',
];

export function ProjectVisualGraphic({ motif }: { motif?: ProjectVisualMotif }) {
  return (
    <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#161C23] via-[#12171D] to-[#0E1216] overflow-hidden">
      {/* Subtle architectural grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${motif ?? 'default'}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${motif ?? 'default'})`} />
      </svg>

      {/* Domain-specific minimal vector diagram */}
      {motif === 'admission' && (
        <svg viewBox="0 0 240 140" className="relative w-48 h-28" aria-hidden="true">
          <rect x="28" y="22" width="184" height="96" rx="8" fill="#101418" stroke="rgba(255,255,255,0.14)" />
          <rect x="44" y="38" width="64" height="8" rx="4" fill="#38B98A" fillOpacity="0.85" />
          <rect x="44" y="58" width="152" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="44" y="72" width="128" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
          <rect x="44" y="90" width="48" height="14" rx="4" fill="#38B98A" fillOpacity="0.22" stroke="#38B98A" strokeOpacity="0.6" />
          <rect x="102" y="90" width="48" height="14" rx="4" fill="rgba(255,255,255,0.06)" />
        </svg>
      )}

      {motif === 'prediction' && (
        <svg viewBox="0 0 240 140" className="relative w-48 h-28" aria-hidden="true">
          <path d="M 28 106 L 212 106" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <path d="M 28 34 L 28 106" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <path
            d="M 32 94 L 74 78 L 116 84 L 158 50 L 204 38"
            fill="none"
            stroke="#38B98A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="158" cy="50" r="4" fill="#101418" stroke="#38B98A" strokeWidth="2" />
          <circle cx="204" cy="38" r="4" fill="#38B98A" />
        </svg>
      )}

      {motif === 'weather' && (
        <svg viewBox="0 0 240 140" className="relative w-48 h-28" aria-hidden="true">
          <rect x="40" y="74" width="18" height="34" rx="3" fill="rgba(255,255,255,0.14)" />
          <rect x="70" y="54" width="18" height="54" rx="3" fill="#38B98A" fillOpacity="0.55" />
          <rect x="100" y="40" width="18" height="68" rx="3" fill="#38B98A" fillOpacity="0.9" />
          <rect x="130" y="62" width="18" height="46" rx="3" fill="rgba(255,255,255,0.18)" />
          <rect x="160" y="48" width="18" height="60" rx="3" fill="#38B98A" fillOpacity="0.7" />
          <rect x="190" y="68" width="18" height="40" rx="3" fill="rgba(255,255,255,0.14)" />
          <line x1="28" y1="108" x2="216" y2="108" stroke="rgba(255,255,255,0.18)" />
        </svg>
      )}

      {motif === 'graphics' && (
        <svg viewBox="0 0 240 140" className="relative w-48 h-28" aria-hidden="true">
          <rect x="44" y="34" width="58" height="58" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
          <circle cx="136" cy="70" r="32" fill="#38B98A" fillOpacity="0.14" stroke="#38B98A" strokeWidth="1.75" />
          <polygon points="168,32 204,96 132,96" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#38B98A] mb-3">04. Project Showcase</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Applications and engineering builds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#161B21] border border-white/[0.08]"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] ${
                    active
                      ? 'bg-[#38B98A] text-[#101418]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Consistent 3-column responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const hasFailed = Boolean(failedImages[project.id]);
            return (
              <article
                key={project.id}
                className="glass-surface glass-surface-hover rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
              >
                <div className="flex-1 flex flex-col">
                  {/* Uniform 16:10 Preview Media Header */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} project details`}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-[#13181E] border-b border-white/[0.08] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38B98A]"
                  >
                    {project.image && !hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} preview`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    ) : project.visualMotif ? (
                      <ProjectVisualGraphic motif={project.visualMotif} />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#161B21] via-[#12171D] to-[#101418]">
                        <Layers className="w-7 h-7 text-[#38B98A] mb-2" aria-hidden="true" />
                        <span className="text-sm font-semibold text-white">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101418]/60 via-transparent to-transparent opacity-80"
                    />
                  </button>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-400 flex items-center gap-2">
                        <span className="text-[#38B98A]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.context}</span>
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-white tracking-tight">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="hover:text-[#38B98A] transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Unboxed Technology Stack or Editable Placeholder */}
                    {(project.technologies.length > 0 || project.techPlaceholder) && (
                      <div className="mt-5 pt-4 border-t border-white/[0.06]">
                        {project.technologies.length > 0 ? (
                          <p className="text-xs font-mono-tabular text-slate-400 leading-relaxed">
                            {project.technologies.join(' · ')}
                          </p>
                        ) : (
                          <p className="text-xs font-mono-tabular text-slate-500 leading-relaxed">
                            {project.techPlaceholder}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#38B98A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#38B98A] hover:text-[#101418] border border-white/[0.1] hover:border-[#38B98A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#38B98A] hover:text-[#101418] border border-white/[0.1] hover:border-[#38B98A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : !project.liveDemoUrl ? (
                    <span className="text-xs text-slate-500 whitespace-nowrap truncate">
                      Repo link pending
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
