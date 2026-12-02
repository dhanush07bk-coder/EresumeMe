import { useState } from 'react';
import { Code2, Cpu, Globe, GraduationCap, Lightbulb, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const FOCUS_AREAS = [
  {
    title: 'Software Development',
    description:
      'Designing clean, maintainable applications with structured logic and reliable data flows.',
    icon: Code2,
  },
  {
    title: 'Web Technologies',
    description:
      'Building responsive full-stack interfaces with React, Node.js, Flask, and modern databases.',
    icon: Globe,
  },
  {
    title: 'AI & Machine Learning',
    description:
      'Exploring data analysis and predictive modeling using Python, Pandas, NumPy, Matplotlib, and Scikit-learn.',
    icon: Cpu,
  },
  {
    title: 'Practical Digital Solutions',
    description:
      'Turning ideas into real-world applications through structured problem-solving and iterative building.',
    icon: Lightbulb,
  },
];

export function AboutEducation() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* About Me Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#38B98A] mb-3">01. About Me</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Building ideas into real-world applications.
            </h2>

            <div className="mt-6 space-y-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              <p>{PERSONAL_INFO.introduction}</p>
              <p>
                Currently pursuing my {PERSONAL_INFO.degree} at{' '}
                {PERSONAL_INFO.universityLocation}, I enjoy working across full-stack web
                development, Python and C systems programming, and blockchain prototypes.
              </p>
            </div>

            {/* Focus Areas */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-white/[0.08]">
              {FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div key={area.title} className="space-y-2">
                    <div className="flex items-center gap-2.5 text-white font-semibold text-sm">
                      <Icon className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                      <span>{area.title}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Profile Photograph & Education Column */}
          <div id="education" className="lg:col-span-5 space-y-6">
            {/* Profile Photograph Surface */}
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-white/[0.14] bg-[#101418] shrink-0">
                  {!photoError ? (
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.profileImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-center scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#38B98A]/15">
                      <span className="text-2xl font-bold text-[#38B98A] tracking-tight">
                        DB
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">{PERSONAL_INFO.role}</p>
                  <p className="text-xs text-[#38B98A] mt-2 font-medium">
                    {PERSONAL_INFO.universityLocation}
                  </p>
                </div>
              </div>

              <dl className="mt-6 pt-6 border-t border-white/[0.08] space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#38B98A] shrink-0" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-slate-200 font-medium">{PERSONAL_INFO.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Focus Areas</dt>
                  <dd className="text-slate-200 font-medium text-right">
                    Software, Web &amp; AI/ML
                  </dd>
                </div>
              </dl>
            </div>

            {/* Education Surface */}
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-sm font-medium text-[#38B98A]">02. Education</p>
                <GraduationCap className="w-5 h-5 text-[#38B98A] shrink-0" aria-hidden="true" />
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                {PERSONAL_INFO.degree}
              </h3>

              <p className="mt-2 text-sm sm:text-base text-slate-300">
                {PERSONAL_INFO.universityLocation}
              </p>

              <div className="mt-5 pt-5 border-t border-white/[0.08] flex items-center justify-between text-sm">
                <span className="text-slate-400">Expected Graduation</span>
                <span className="font-mono-tabular font-semibold text-white">
                  {PERSONAL_INFO.graduationYear}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
