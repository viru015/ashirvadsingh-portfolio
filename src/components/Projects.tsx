import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  Layers,
  Link,
  Lock,
  Mic,
  Server,
  X,
} from "lucide-react";
import { projectsData, type ProjectItem } from "../data/portfolioData";
import Modal from "./ui/Modal";

type ModalTab = "overview" | "architecture" | "features";

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProject = selectedId
    ? projectsData.find((p) => p.id === selectedId) ?? null
    : null;

  const totalLabel = String(projectsData.length).padStart(2, "0");

  return (
    <>
      <section id="projects" className="section">
        <div className="editorial-text-shadow">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="section-eyebrow mb-3">
                <span>04 // SELECTED WORKS</span>
              </div>
              <h2 className="section-title mb-3">Featured Projects</h2>
              <p className="section-subtitle">
                Full-stack, desktop, Android, and AI-powered systems — click any
                card to inspect architecture, screenshots, and technical
                details.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400 shrink-0">
              01 — {totalLabel} // PRODUCTION &amp; BUILDS
            </div>
          </div>

          <div className="editorial-divider mb-8" />

          <div className="grid md:grid-cols-6 gap-6">
            {projectsData.map((project, index) => {
              const numLabel = String(index + 1).padStart(2, "0");
              const spanClass =
                project.featured || project.span === "full"
                  ? "md:col-span-6 md:grid md:grid-cols-12 border-fire-400/35 bg-[rgba(8,20,35,0.10)] hover:bg-[rgba(8,20,35,0.20)]"
                  : project.span === "half"
                    ? "md:col-span-3"
                    : "md:col-span-2";

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedId(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(project.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open details for ${project.name}`}
                  className={`project-card group hover:shadow-2xl flex flex-col focus:outline-none focus:ring-2 focus:ring-fire-400 ${spanClass}`}
                >
                  {project.image ? (
                    <div
                      className={`aspect-[16/10] w-full relative overflow-hidden border-white/10 ${
                        project.featured
                          ? "bg-[#06090f] md:col-span-6 md:h-full md:aspect-auto md:flex md:items-center md:justify-center md:p-3 border-b md:border-b-0 md:border-r"
                          : "bg-[#091423] border-b"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `${project.name} preview`}
                        loading="lazy"
                        className={`w-full transition-transform duration-300 group-hover:scale-[1.02] ${
                          project.featured
                            ? "h-full object-cover md:object-contain md:rounded-xl"
                            : "h-full object-cover"
                        }`}
                      />
                    </div>
                  ) : (
                    <ArchitectureVisual project={project} />
                  )}

                  <div
                    className={`p-5 flex flex-col flex-1 ${
                      project.featured ? "md:col-span-6 md:p-7" : ""
                    }`}
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                        <span className="text-fire-300 font-semibold">
                          {numLabel}
                        </span>
                        <span className="text-white/25">/</span>
                        <span>{project.category}</span>
                      </div>
                      {project.highlight ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-fire-500/15 text-fire-300 text-[11px] font-mono font-medium border border-fire-400/30">
                          {project.featured ? (
                            <Mic className="w-3 h-3 shrink-0" />
                          ) : (
                            <Layers className="w-3 h-3 shrink-0" />
                          )}
                          {project.highlight}
                        </span>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <h3
                        className={`font-serif font-medium text-slate-50 leading-tight ${
                          project.featured
                            ? "text-2xl md:text-3xl"
                            : "text-xl md:text-2xl"
                        }`}
                      >
                        {project.name}
                      </h3>
                      <div className="font-mono text-[11px] text-fire-300/90 mt-1">
                        {project.subcategory}
                      </div>
                    </div>

                    <div className="editorial-divider mb-3" />

                    <p
                      className={`text-sm text-slate-300 mb-4 flex-1 ${
                        project.featured
                          ? "leading-relaxed"
                          : project.span === "half"
                            ? "line-clamp-3 leading-relaxed"
                            : "line-clamp-2"
                      }`}
                    >
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-white/[0.05] font-mono text-[11px] text-slate-200 rounded-md border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-auto border-t border-white/10">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            aria-label={`${project.name} live demo`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-fire-600 text-white text-xs font-medium hover:bg-fire-500 active:scale-[0.98] transition-all shrink-0"
                          >
                            <Globe className="w-3.5 h-3.5" /> Live Demo{" "}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : null}
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            aria-label={`${project.name} GitHub repository`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.07] text-slate-200 border border-white/15 text-xs font-medium hover:bg-white/[0.14] hover:text-white active:scale-[0.98] transition-all shrink-0"
                          >
                            GitHub <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : project.privateLabel ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] text-slate-300 border border-white/10 font-mono text-[11px] shrink-0">
                            <Lock className="w-3 h-3 text-slate-400" />
                            {project.privateLabel}
                          </span>
                        ) : null}
                      </div>
                      <span className="font-mono text-[11px] text-fire-300 group-hover:underline">
                        Inspect details →
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedId(null)}
        titleId={
          selectedProject ? `modal-title-${selectedProject.id}` : "modal-project"
        }
        eyebrow={selectedProject?.category}
        title={selectedProject?.name ?? ""}
        subtitle={selectedProject?.subcategory}
      >
        {selectedProject && (
          <ProjectModalContent
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedId(null)}
          />
        )}
      </Modal>
    </>
  );
}

function ArchitectureVisual({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const nodes = project.architectureNodes ?? [];

  return (
    <div
      className={`w-full bg-[#060f1c]/75 border-b border-white/10 relative overflow-hidden ${
        compact ? "rounded-2xl border p-5 mb-5" : "p-5"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-fire-500/10 blur-2xl"
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            System Architecture
          </span>
          {project.privateLabel && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300">
              <Lock className="w-2.5 h-2.5 text-fire-300" />
              Private Build
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {nodes.map((node, idx) => (
            <div
              key={node.label}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-fire-300 mb-0.5">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <span className="text-slate-100 font-semibold truncate">
                  {node.label}
                </span>
              </div>
              <div className="font-mono text-[10px] text-slate-400 truncate">
                {node.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectModalContent({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");
  const [shotIndex, setShotIndex] = useState(0);

  const shots = project.screenshots;
  const activeShot = shots[shotIndex] ?? shots[0];
  const hasGallery = shots.length > 1;

  const prevShot = () =>
    setShotIndex((i) => (i - 1 + shots.length) % shots.length);
  const nextShot = () => setShotIndex((i) => (i + 1) % shots.length);

  return (
    <div>
      {/* Screenshot Gallery or Architecture Overview Visual */}
      {activeShot ? (
        <div className="mb-5">
          <div className="relative aspect-[16/10] w-full bg-[#091322] rounded-2xl overflow-hidden border border-white/15">
            <img
              src={activeShot.src}
              alt={activeShot.alt}
              className="w-full h-full object-cover"
            />

            {hasGallery ? (
              <>
                <button
                  type="button"
                  onClick={prevShot}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0b1625]/85 hover:bg-[#0b1625] text-white border border-white/20 shadow-md flex items-center justify-center transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextShot}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0b1625]/85 hover:bg-[#0b1625] text-white border border-white/20 shadow-md flex items-center justify-center transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#0b1625]/85 border border-white/15 text-slate-100 font-mono text-[11px]">
                  {shotIndex + 1} / {shots.length}
                </div>
              </>
            ) : null}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-300">{activeShot.caption}</p>
            {hasGallery ? (
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Screenshot selector"
              >
                {shots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === shotIndex}
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    onClick={() => setShotIndex(idx)}
                    className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer ${
                      idx === shotIndex
                        ? "w-6 bg-fire-500"
                        : "w-2 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <ArchitectureVisual project={project} compact />
      )}

      {/* Modal Detail Tabs */}
      <div
        role="tablist"
        aria-label="Project detail sections"
        className="flex flex-wrap gap-2 mb-5 p-1 bg-white/[0.04] rounded-xl border border-white/10"
      >
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "architecture", label: "Technical Details" },
            { id: "features", label: `Features (${project.features.length})` },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 ${
                active
                  ? "bg-fire-600 text-white shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div role="tabpanel" className="space-y-4">
          <p className="text-slate-200 text-sm md:text-base leading-relaxed">
            {project.description}
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Problem Addressed
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Purpose &amp; Motivation
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.purpose} {project.whyBuilt}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/[0.06] text-slate-200 font-mono text-xs rounded-md border border-white/15"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "architecture" && (
        <div role="tabpanel" className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                <Layers className="w-4 h-4 text-fire-400" />
                Frontend / Client
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.architecture.frontend}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                <Server className="w-4 h-4 text-fire-400" />
                Backend / Core Logic
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.architecture.backend}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                <Database className="w-4 h-4 text-fire-400" />
                Database &amp; Storage
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.architecture.database}
              </p>
            </div>
            {project.architecture.ai ? (
              <div className="p-4 rounded-2xl bg-fire-500/10 border border-fire-400/25">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-fire-300 mb-1.5">
                  <Cpu className="w-4 h-4 text-fire-400" />
                  AI Integrations
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {project.architecture.ai}
                </p>
              </div>
            ) : null}
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Stack Components
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/[0.06] text-slate-200 font-mono text-xs rounded-md border border-white/15"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "features" && (
        <div role="tabpanel" className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {project.features.map((f) => (
              <div
                key={f.title}
                className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <div className="text-sm font-semibold text-slate-100 mb-1 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-fire-400 rounded-full mt-[0.48em] shrink-0" />
                  <span>{f.title}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-3.5">
                  {f.detail}
                </p>
              </div>
            ))}
          </div>

          {project.challengesAndSolutions &&
          project.challengesAndSolutions.length > 0 ? (
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Implementation Notes &amp; Solutions
              </h3>
              <ul className="space-y-1.5">
                {project.challengesAndSolutions.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 bg-fire-400 rounded-full mt-[0.45em] shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-5 mt-6 border-t border-white/15">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Globe className="w-4 h-4" /> Live Demo{" "}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : null}
        {project.github ? (
          <a
            href={project.github}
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
          onClick={onClose}
          className={project.liveUrl ? "btn-ghost" : "btn-primary"}
        >
          Close <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
