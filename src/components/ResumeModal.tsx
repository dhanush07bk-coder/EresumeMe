import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden bg-[#161B21] border border-white/[0.12] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#161B21] border-b border-white/[0.08]">
          <h3 id="resume-modal-title" className="text-base font-semibold text-white">
            Resume — {PERSONAL_INFO.name}
          </h3>

          <div className="flex items-center gap-2.5">
            <a
              href={RESUME_CONFIG.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open Tab</span>
            </a>

            <a
              href={RESUME_CONFIG.fileUrl}
              download={RESUME_CONFIG.fileName}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.1] text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Unmodified PDF Viewer */}
        <div className="flex-1 bg-[#101418] min-h-[65vh] sm:min-h-[72vh] flex flex-col">
          <iframe
            src={RESUME_CONFIG.fileUrl}
            title="Dhanush Babu K Resume PDF"
            className="w-full flex-1 min-h-[65vh] sm:min-h-[72vh] border-0"
          />
        </div>
      </div>
    </div>
  );
}
