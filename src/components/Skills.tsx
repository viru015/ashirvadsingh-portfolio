import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code,
  Database,
  Globe,
  Laptop,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  skillCategories,
  skillDetails,
  type SkillDetail,
} from "../data/portfolioData";

const categoryIcons: Record<string, typeof Code> = {
  Programming: Code,
  Frontend: Laptop,
  "Backend & Database": Database,
  "Android Development": Smartphone,
  "Tools & Technologies": Globe,
};

export default function Skills() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const activeDetail: SkillDetail | null = selectedTech
    ? skillDetails[selectedTech] ?? null
    : null;

  const handleToggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev === tech ? null : tech));
  };

  return (
    <section id="skills" className="section">
      <div className="glass-panel p-6 sm:p-8 md:p-12 rounded-3xl editorial-text-shadow">
        <div className="mb-8">
          <div className="section-eyebrow mb-3">
            <span>03 // TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="section-title mb-3">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Click any technology below to inspect how I use it, which projects
            apply it, and what I&apos;m currently learning.
          </p>
        </div>

        <div className="editorial-divider mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.title] ?? Code;
            return (
              <div
                key={cat.title}
                className="editorial-card p-5 flex flex-col gap-3.5 hover:border-white/25"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-fire-500/15 border border-fire-400/25 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-fire-300" />
                  </div>
                  <div className="font-serif text-lg font-medium text-slate-50">
                    {cat.title}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => {
                    const isSelected = selectedTech === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => handleToggleTech(tech)}
                        aria-pressed={isSelected}
                        aria-controls="skill-detail-panel"
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 ${
                          isSelected
                            ? "bg-fire-600 text-white shadow-sm"
                            : "bg-white/[0.06] text-slate-200 border border-white/15 hover:bg-fire-500/15 hover:text-fire-200 hover:border-fire-400/40"
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </motion.div>

        <AnimatePresence>
          {activeDetail && (
            <motion.div
              id="skill-detail-panel"
              role="region"
              aria-label={`${activeDetail.name} details`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              onKeyDown={(e) => {
                if (e.key === "Escape") setSelectedTech(null);
              }}
              className="mt-6 bg-[rgba(8,20,35,0.14)] backdrop-blur-[6px] p-5 sm:p-6 rounded-2xl border border-fire-400/35 shadow-[0_8px_24px_rgba(3,9,18,0.2)]"
            >
              <motion.div
                key={activeDetail.name}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.14 }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3 className="font-serif text-xl font-medium text-slate-50">
                        {activeDetail.name}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-fire-500/15 text-fire-300 border border-fire-400/30">
                        {activeDetail.stage}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Category: {activeDetail.category}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTech(null)}
                    aria-label={`Close ${activeDetail.name} details`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      What it is used for
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {activeDetail.purpose}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      How I&apos;ve worked with it
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {activeDetail.usage}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      Used in:
                    </span>
                    {activeDetail.projects.map((proj) => (
                      <a
                        key={proj}
                        href="#projects"
                        className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 text-xs font-medium text-slate-200 hover:text-fire-300 hover:border-fire-400/40 transition-colors"
                      >
                        {proj}
                      </a>
                    ))}
                  </div>

                  {activeDetail.learningNote ? (
                    <div className="inline-flex items-center gap-1.5 text-xs text-fire-300 bg-fire-500/15 px-3 py-1 rounded-full border border-fire-400/25">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeDetail.learningNote}</span>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center font-mono text-xs text-slate-400">
          No percentage bars — these are tools I&apos;ve worked with through
          projects and coursework.
        </p>
      </div>
    </section>
  );
}
