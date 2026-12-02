import { Download, ExternalLink, FileText } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolio';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-surface rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#38B98A]">06. Resume</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                Curriculum Vitae &amp; Academic Profile
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {RESUME_CONFIG.summaryNote}
              </p>
              <p className="text-xs font-mono-tabular text-slate-400 flex flex-wrap items-center gap-2 pt-1">
                <span>{PERSONAL_INFO.name}</span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.universityLocation}</span>
                <span aria-hidden="true">·</span>
                <span>{RESUME_CONFIG.fileName}</span>
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3.5">
              <div
                aria-hidden="true"
                className="hidden sm:flex w-11 h-11 rounded-lg bg-[#38B98A]/10 border border-[#38B98A]/25 items-center justify-center shrink-0"
              >
                <FileText className="w-5 h-5 text-[#38B98A]" />
              </div>

              <a
                href={RESUME_CONFIG.fileUrl}
                download={RESUME_CONFIG.fileName}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101418]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={RESUME_CONFIG.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-[#38B98A]/50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
              >
                <FileText className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                <span>View Resume</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
              <span>
                PDF Document:{' '}
                <code className="font-mono-tabular text-slate-300">
                  {RESUME_CONFIG.fileUrl}
                </code>
              </span>
            </div>
            <span className="font-mono-tabular text-slate-500">PDF · Ready for download</span>
          </div>
        </div>
      </div>
    </section>
  );
}
