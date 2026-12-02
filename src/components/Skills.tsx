import { useState } from 'react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolio';

type FilterId = 'all' | SkillCategory['id'];

const FILTER_OPTIONS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'frameworks', label: 'Frameworks & Libraries' },
  { id: 'tools', label: 'Databases & Tools' },
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#38B98A] mb-3">03. Technical Skills</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Technologies I work with.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#161B21] border border-white/[0.08]"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B98A] ${
                    isActive
                      ? 'bg-[#38B98A] text-[#101418]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="glass-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="pb-5 border-b border-white/[0.08]">
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">{category.subtitle}</p>
                </div>

                {/* Unboxed clean typographic skill list */}
                <ul className="mt-4 divide-y divide-white/[0.06]">
                  {category.items.map((skill, idx) => (
                    <li
                      key={skill}
                      className="py-3 flex items-center justify-between text-sm sm:text-base group"
                    >
                      <span className="font-medium text-slate-200 group-hover:text-white transition-colors">
                        {skill}
                      </span>
                      <span className="font-mono-tabular text-xs text-slate-500 group-hover:text-[#38B98A] transition-colors">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
