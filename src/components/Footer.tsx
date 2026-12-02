import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8 sm:py-10 bg-[#0D1014]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-sm text-slate-400">
        <p className="text-center md:text-left">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
          <span className="mx-2 text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>{PERSONAL_INFO.universityLocation}</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
            <span>{PERSONAL_INFO.email}</span>
          </a>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Linkedin className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#38B98A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
