import { useEffect } from 'react';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectVisualGraphic } from './Projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#161B21] border border-white/[0.12] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#101418]/85 border border-white/[0.12] text-slate-200 hover:text-white hover:border-[#38B98A]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image or Architectural Vector Header */}
        <div className="relative aspect-[16/9] w-full bg-[#101418] border-b border-white/[0.08] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? `${project.title} preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectVisualGraphic motif={project.visualMotif} />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#161B21] via-transparent to-transparent"
          />
        </div>

        {/* Details Content */}
        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-slate-400 flex items-center gap-2">
            <span className="text-[#38B98A]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.context}</span>
          </p>

          <h3
            id="project-modal-title"
            className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack */}
          {(project.technologies.length > 0 || project.techPlaceholder) && (
            <div className="mt-6 pt-6 border-t border-white/[0.08]">
              <h4 className="text-sm font-semibold text-white mb-2">Technologies</h4>
              {project.technologies.length > 0 ? (
                <p className="text-sm font-mono-tabular text-slate-300">
                  {project.technologies.join(' · ')}
                </p>
              ) : (
                <p className="text-sm font-mono-tabular text-slate-400">
                  {project.techPlaceholder}
                </p>
              )}
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
              >
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
              >
                <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            ) : !project.liveDemoUrl ? (
              <span className="text-sm text-slate-400">
                Repository URL not listed ({project.githubPlaceholder ?? 'editable in src/data/portfolio.ts'}).
              </span>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
