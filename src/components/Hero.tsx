import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { HERO_IMAGE, PERSONAL_INFO, PROJECTS, RESUME_CONFIG } from '../data/portfolio';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24 overflow-hidden"
    >
      {/* Subtle ambient background radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-[#38B98A]/[0.07] blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm sm:text-base font-medium text-[#38B98A] tracking-wide mb-4">
                {PERSONAL_INFO.heroSubtitle}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1] text-balance">
                Hi, I&apos;m {PERSONAL_INFO.shortGreetingName}.
              </h1>

              <p className="mt-5 text-lg sm:text-xl font-medium text-slate-200 max-w-2xl leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>

              <p className="mt-4 text-base text-slate-400 max-w-xl leading-relaxed">
                {PERSONAL_INFO.introduction}
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col gap-6">
              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#101418] bg-[#38B98A] hover:bg-[#46c998] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101418]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={RESUME_CONFIG.fileUrl}
                  download={RESUME_CONFIG.fileName}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white glass-surface hover:border-[#38B98A]/50 hover:bg-white/[0.06] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A]"
                >
                  <Download className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Direct Social & Contact Links */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2 text-sm text-slate-300">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                >
                  <Github className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                >
                  <Linkedin className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 py-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] rounded-sm"
                >
                  <Mail className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Workspace Visual */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden glass-surface min-h-[280px] sm:min-h-[340px] lg:min-h-full">
              {!imgError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#161B21] via-[#12171D] to-[#101418]">
                  <Terminal className="w-10 h-10 text-[#38B98A] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-200">{PERSONAL_INFO.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.university}</p>
                </div>
              )}

              {/* Measured scrim for crisp text legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101418]/90 via-[#101418]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs text-slate-300 flex flex-wrap items-center gap-2">
                  <span className="font-medium text-white">{PERSONAL_INFO.university}</span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span>B.Tech CSE</span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="font-mono-tabular text-[#38B98A]">
                    Class of {PERSONAL_INFO.graduationYear}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Factual Summary Strip */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] rounded-xl overflow-hidden border border-white/[0.08]">
          <div className="bg-[#13181E] p-5 sm:p-6">
            <p className="text-xs text-slate-400">Education</p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-white">
              {PERSONAL_INFO.universityLocation}
            </p>
          </div>
          <div className="bg-[#13181E] p-5 sm:p-6">
            <p className="text-xs text-slate-400">Expected Graduation</p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-white font-mono-tabular">
              {PERSONAL_INFO.graduationYear}
            </p>
          </div>
          <div className="bg-[#13181E] p-5 sm:p-6">
            <p className="text-xs text-slate-400">Project Showcase</p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-white font-mono-tabular">
              {PROJECTS.length} Projects
            </p>
          </div>
          <div className="bg-[#13181E] p-5 sm:p-6">
            <p className="text-xs text-slate-400">Hack/Sprint Achievement</p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#38B98A]">
              Top 30 · Team Yonko
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
