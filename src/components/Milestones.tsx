import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Globe,
  Layers,
  Lightbulb,
  Link,
  Wrench,
  X,
} from "lucide-react";
import {
  projectMilestones,
  type MilestoneItem,
  type MilestoneProjectId,
} from "../data/portfolioData";
import Modal from "./ui/Modal";

type FilterOption = "all" | MilestoneProjectId;

const FILTER_OPTIONS: Array<{ id: FilterOption; label: string }> = [
  { id: "all", label: "All Milestones" },
  { id: "elyqor", label: "Elyqor" },
  { id: "digkey", label: "DigKey" },
  { id: "docback", label: "DocBack" },
  { id: "civicfix", label: "CivicFix" },
];

export default function Milestones() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedMilestone, setSelectedMilestone] =
    useState<MilestoneItem | null>(null);

  const visibleMilestones =
    activeFilter === "all"
      ? projectMilestones
      : projectMilestones.filter((m) => m.projectId === activeFilter);

  return (
    <>
      <section id="milestones" className="section">
        <div className="editorial-text-shadow">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="section-eyebrow mb-3">
                <span>05 // ENGINEERING LOG</span>
              </div>
              <h2 className="section-title mb-3">Project Milestones</h2>
              <p className="section-subtitle">
                Architectural decisions, implementation stages, and engineering
                reflections grounded in each project&apos;s actual build history.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400 shrink-0">
              SHOWING {String(visibleMilestones.length).padStart(2, "0")} OF{" "}
              {String(projectMilestones.length).padStart(2, "0")} ENTRIES
            </div>
          </div>

          <div className="editorial-divider mb-6" />

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter milestones by project"
            className="flex flex-wrap gap-2 mb-10"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 ${
                    active
                      ? "bg-fire-600 text-white shadow-sm shadow-fire-700/30"
                      : "bg-[rgba(8,20,35,0.16)] backdrop-blur-[4px] text-slate-100 border border-white/15 hover:bg-[rgba(8,20,35,0.32)] hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Vertical Editorial Timeline */}
          <div className="relative pl-8 sm:pl-12">
            {/* Thin vertical connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-fire-400/70 via-white/20 to-white/5"
            />

            <AnimatePresence mode="popLayout">
              <div className="space-y-6">
                {visibleMilestones.map((milestone, index) => {
                  const markerNum = String(index + 1).padStart(2, "0");
                  return (
                    <motion.article
                      key={milestone.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="relative"
                    >
                      {/* Numbered marker */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-8 sm:-left-12 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[rgba(8,20,35,0.45)] backdrop-blur-[4px] border border-fire-400/60 text-fire-300 font-mono text-[10px] sm:text-xs font-semibold flex items-center justify-center shadow-md"
                      >
                        {markerNum}
                      </div>

                      <div className="editorial-card p-5 sm:p-6 hover:bg-[rgba(8,20,35,0.14)] hover:border-white/25">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-fire-300">
                              {milestone.projectName}
                            </span>
                            <span className="text-slate-500">·</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-300">
                              {milestone.stage}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-slate-400">
                            MILESTONE {markerNum}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-50 mb-2 leading-snug">
                          {milestone.title}
                        </h3>

                        <p className="text-sm text-slate-300 leading-relaxed mb-4">
                          {milestone.summary}
                        </p>

                        <div className="editorial-divider mb-4" />

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {milestone.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[11px] text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedMilestone(milestone)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-fire-300 hover:text-fire-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 rounded-lg px-2 py-1 -mr-2"
                          >
                            <span>Read reflections &amp; retrospective</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedMilestone)}
        onClose={() => setSelectedMilestone(null)}
        titleId={
          selectedMilestone
            ? `milestone-modal-${selectedMilestone.id}`
            : "milestone-modal"
        }
        eyebrow={
          selectedMilestone
            ? `${selectedMilestone.projectName} · ${selectedMilestone.stage}`
            : undefined
        }
        title={selectedMilestone?.title ?? ""}
        subtitle="Engineering reflection & build retrospective"
        maxWidthClass="max-w-2xl"
      >
        {selectedMilestone && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                <Layers className="w-3.5 h-3.5 text-fire-400" />
                What Was Being Built
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {selectedMilestone.whatWasBuilt}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  <Wrench className="w-3.5 h-3.5 text-fire-400" />
                  Engineering Challenge
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedMilestone.challenge}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-fire-400" />
                  Implementation Approach
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedMilestone.approach}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-fire-500/10 border border-fire-400/25">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fire-300 mb-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-fire-400" />
                What Was Learned
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {selectedMilestone.learned}
              </p>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                Technologies Involved
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedMilestone.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/[0.06] text-slate-200 border border-white/15 font-mono text-xs rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/15">
              {selectedMilestone.links?.liveUrl ? (
                <a
                  href={selectedMilestone.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Globe className="w-4 h-4" /> Live Demo{" "}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : null}
              {selectedMilestone.links?.github ? (
                <a
                  href={selectedMilestone.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Link className="w-4 h-4" /> GitHub Repository{" "}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setSelectedMilestone(null)}
                className={
                  selectedMilestone.links?.liveUrl ? "btn-ghost" : "btn-primary"
                }
              >
                Close <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
