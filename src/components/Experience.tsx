import { Award, Users } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#38B98A] mb-3">
            05. Experience &amp; Achievements
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
            Hands-on collaboration and hackathon execution.
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="glass-surface rounded-2xl p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Metadata Column */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#38B98A]">
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.outcome}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
                      <Users className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                      {item.team}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Factual Description Column */}
                <div className="lg:col-span-8 lg:border-l lg:border-white/[0.08] lg:pl-10 space-y-4">
                  <p className="text-base text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-sm">
                    <div className="text-slate-400">
                      Project Built:{' '}
                      <span className="text-white font-medium">{item.projectBuilt}</span>
                      <span className="mx-2 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span>Blockchain-based online wallet</span>
                    </div>
                    <a
                      href="#projects"
                      className="text-[#38B98A] hover:text-[#46c998] font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      View in Projects
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
