import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  Code2,
  ExternalLink,
  Info,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { hackathonEvents } from "../data/portfolioData";
import Modal from "./ui/Modal";

export default function Hackathons() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedEvent = selectedId
    ? hackathonEvents.find((ev) => ev.id === selectedId) ?? null
    : null;

  const jumpToProjects = () => {
    setSelectedId(null);
    window.setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <>
      <section id="hackathons" className="section">
        <div className="editorial-text-shadow">
          <div className="mb-8">
            <div className="section-eyebrow mb-3">
              <span>06 // EVENTS &amp; COLLABORATION</span>
            </div>
            <h2 className="section-title mb-3">Hackathons &amp; Activities</h2>
            <p className="section-subtitle">
              Verified hackathons, coding competitions, and technical events —
              click any entry for certificate details, team info, and project
              contributions.
            </p>
          </div>

          <div className="editorial-divider mb-10" />

          <div className="relative max-w-3xl mx-auto">
            {/* Thin vertical connector */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/15" />

            {hackathonEvents.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="relative mb-9 last:mb-0"
              >
                <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-3.5 h-3.5 rounded-full bg-fire-500 border-2 border-[#0c1929] shadow-md z-10" />

                <button
                  type="button"
                  onClick={() => setSelectedId(event.id)}
                  aria-label={`View details for ${event.name}`}
                  className="w-full text-left editorial-card p-5 md:p-6 relative hover:bg-[rgba(8,20,35,0.14)] hover:border-white/25 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 group"
                >
                  <div className={i % 2 === 0 ? "md:ml-14" : "md:mr-14"}>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                      <span className="font-mono text-[11px] font-semibold text-fire-300 uppercase tracking-wider">
                        {event.role}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {event.associationLabel && (
                          <span className="font-mono text-[11px] bg-fire-500/15 text-fire-300 px-2.5 py-0.5 rounded border border-fire-400/25 font-medium">
                            {event.associationLabel}
                          </span>
                        )}
                        {event.certificateImage && (
                          <span className="font-mono text-[11px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-400/25 inline-flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                        <span className="font-mono text-[11px] font-medium text-fire-300 inline-flex items-center gap-0.5 group-hover:underline">
                          View details <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl md:text-2xl font-medium text-slate-50 mb-1.5">
                      {event.name}
                    </h3>

                    {(event.date || event.team || event.location) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2 font-mono text-[11px] text-slate-300">
                        {event.date && <span>{event.date}</span>}
                        {event.team && (
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3 h-3 text-fire-300" />
                            Team: {event.team}
                          </span>
                        )}
                        {event.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-fire-300" />
                            {event.location}
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {event.shortDescription}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedId(null)}
        titleId={
          selectedEvent
            ? `hackathon-modal-${selectedEvent.id}`
            : "hackathon-modal"
        }
        eyebrow={selectedEvent?.role}
        title={selectedEvent?.name ?? ""}
        subtitle={
          selectedEvent?.organizer
            ? `Organizer: ${selectedEvent.organizer}`
            : "Verified participation"
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedEvent && (
          <div className="space-y-4">
            {(selectedEvent.date ||
              selectedEvent.team ||
              selectedEvent.location ||
              selectedEvent.achievement) && (
              <div className="flex flex-wrap gap-2">
                {selectedEvent.date && (
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-200">
                    {selectedEvent.date}
                  </span>
                )}
                {selectedEvent.location && (
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-200 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-fire-300" />
                    {selectedEvent.location}
                  </span>
                )}
                {selectedEvent.team && (
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-200 inline-flex items-center gap-1">
                    <Users className="w-3 h-3 text-fire-300" />
                    Team: {selectedEvent.team}
                  </span>
                )}
                {selectedEvent.achievement && (
                  <span className="px-2.5 py-1 rounded-md bg-fire-500/15 border border-fire-400/30 font-mono text-[11px] text-fire-300 inline-flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    {selectedEvent.achievement}
                  </span>
                )}
              </div>
            )}

            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                <CalendarCheck className="w-4 h-4 text-fire-400" />
                What I Participated In
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedEvent.participatedIn}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                <Code2 className="w-4 h-4 text-fire-400" />
                My Contribution
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedEvent.contribution}
              </p>
            </div>

            {selectedEvent.certificateImage && (
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    <Award className="w-4 h-4 text-fire-400" />
                    Certificate
                  </div>
                  {selectedEvent.certificateFile && (
                    <a
                      href={selectedEvent.certificateFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-fire-300 hover:underline inline-flex items-center gap-1"
                    >
                      Open original <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <div className="rounded-xl overflow-hidden border border-white/15 bg-[#060f1d] p-1.5">
                  <img
                    src={selectedEvent.certificateImage}
                    alt={selectedEvent.certificateAlt ?? `${selectedEvent.name} certificate`}
                    className="w-full max-h-[340px] object-contain mx-auto rounded-lg"
                  />
                </div>
              </div>
            )}

            {selectedEvent.photos && selectedEvent.photos.length > 0 && (
              <div className="space-y-2.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Event Photos
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {selectedEvent.photos.map((photo) => (
                    <figure
                      key={photo.src}
                      className="rounded-xl overflow-hidden border border-white/15 bg-white/[0.03]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <figcaption className="p-2 text-[11px] text-slate-300 leading-snug">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {selectedEvent.associatedProjectId ? (
              <div className="p-4 rounded-2xl bg-fire-500/10 border border-fire-400/25 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fire-300">
                    Associated Project
                  </div>
                  <div className="text-sm font-semibold text-slate-50">
                    {selectedEvent.associationLabel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={jumpToProjects}
                  className="btn-primary text-xs py-2 px-3.5"
                >
                  View in Projects <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : null}

            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Relevant Technologies &amp; Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedEvent.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/[0.06] text-slate-200 border border-white/15 font-mono text-xs rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-400">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
              <span>{selectedEvent.mediaNote}</span>
            </div>

            <div className="pt-4 border-t border-white/15 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="btn-primary"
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
