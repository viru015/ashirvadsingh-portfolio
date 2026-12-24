import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  User,
  X,
} from "lucide-react";
import {
  certificatesData,
  type CertificateCategory,
} from "../data/portfolioData";
import Modal from "./ui/Modal";

type FilterOption = "All" | CertificateCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Hackathons",
  "Competitions",
  "Events & Sessions",
];

export default function Certificates() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered =
    filter === "All"
      ? certificatesData
      : certificatesData.filter((cert) => cert.category === filter);

  const selectedCert = selectedId
    ? certificatesData.find((cert) => cert.id === selectedId) ?? null
    : null;

  return (
    <>
      <section id="certificates" className="section">
        <div className="editorial-text-shadow">
          <div className="mb-8">
            <div className="section-eyebrow mb-3">
              <span>07 // VERIFIED CREDENTIALS</span>
            </div>
            <h2 className="section-title mb-3">
              Certificates &amp; Achievements
            </h2>
            <p className="section-subtitle">
              Verified certificates from hackathons, coding competitions, and
              technical sessions — click any certificate to inspect or download
              the original.
            </p>
          </div>

          <div className="editorial-divider mb-6" />

          {/* Filter pills matching translucent editorial style */}
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2 mb-8"
          >
            {FILTER_OPTIONS.map((option) => {
              const count =
                option === "All"
                  ? certificatesData.length
                  : certificatesData.filter((c) => c.category === option).length;
              const isActive = filter === option;

              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 ${
                    isActive
                      ? "bg-fire-500/20 border-fire-400/50 text-fire-200 font-semibold"
                      : "bg-[rgba(8,20,35,0.08)] border-white/15 text-slate-300 hover:bg-[rgba(8,20,35,0.22)] hover:text-white"
                  }`}
                >
                  {option} <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Responsive Certificate Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((cert, i) => {
              const isAchievement = cert.type === "Achievement";
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedId(cert.id)}
                  aria-label={`View certificate: ${cert.title}`}
                  className="text-left editorial-card overflow-hidden flex flex-col hover:bg-[rgba(8,20,35,0.14)] hover:border-white/25 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-fire-400 group"
                >
                  {/* Crisp opaque certificate thumbnail */}
                  <div className="relative aspect-[16/11] w-full bg-[#060f1d]/80 p-2.5 border-b border-white/10 overflow-hidden">
                    <img
                      src={cert.previewImage}
                      alt={`${cert.title} certificate preview`}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card content */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border inline-flex items-center gap-1 font-medium ${
                          isAchievement
                            ? "bg-fire-500/15 border-fire-400/35 text-fire-300"
                            : "bg-sky-500/10 border-sky-400/25 text-sky-200"
                        }`}
                      >
                        {isAchievement ? (
                          <Award className="w-3 h-3" />
                        ) : (
                          <BadgeCheck className="w-3 h-3" />
                        )}
                        {cert.type}
                      </span>

                      <span className="font-mono text-[10px] text-slate-300 uppercase tracking-wider">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-medium text-slate-50 leading-snug mb-1.5">
                      {cert.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {cert.issuer}
                    </p>

                    {cert.highlight && (
                      <div className="mb-3">
                        <span className="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.06] border border-white/15 text-slate-100">
                          {cert.highlight}
                        </span>
                      </div>
                    )}

                    <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-slate-300">
                        {cert.date}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-fire-300 inline-flex items-center gap-0.5 group-hover:underline">
                        Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Resolution Certificate Lightbox Modal */}
      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedId(null)}
        titleId={
          selectedCert
            ? `certificate-modal-${selectedCert.id}`
            : "certificate-modal"
        }
        eyebrow={
          selectedCert
            ? `${selectedCert.type} · ${selectedCert.category}`
            : undefined
        }
        title={selectedCert?.title ?? ""}
        subtitle={selectedCert ? `Issued by ${selectedCert.issuer}` : undefined}
        maxWidthClass="max-w-4xl"
      >
        {selectedCert && (
          <div className="space-y-5">
            {/* Full crisp opaque preview */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#050c18] p-2 sm:p-3">
              <img
                src={selectedCert.previewImage}
                alt={`${selectedCert.title} full certificate`}
                className="w-full max-h-[62vh] object-contain mx-auto rounded-xl"
              />
            </div>

            {/* Verified metadata */}
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                  <User className="w-3.5 h-3.5 text-fire-400" />
                  Recipient
                </div>
                <div className="text-sm text-slate-100 font-medium">
                  {selectedCert.recipient}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-fire-400" />
                  Date
                </div>
                <div className="text-sm text-slate-100 font-medium">
                  {selectedCert.date}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                  <FileText className="w-3.5 h-3.5 text-fire-400" />
                  Original File
                </div>
                <div className="text-sm text-slate-100 font-medium">
                  {selectedCert.fileFormat}
                  {selectedCert.highlight ? ` · ${selectedCert.highlight}` : ""}
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedCert.description}
            </p>

            {/* Action bar */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs sm:text-sm py-2 px-4"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Original ({selectedCert.fileFormat})</span>
                </a>
                <a
                  href={selectedCert.fileUrl}
                  download={selectedCert.downloadName}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 bg-[rgba(8,20,35,0.22)] hover:bg-[rgba(8,20,35,0.4)] text-xs sm:text-sm font-medium text-slate-100 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 hover:bg-white/10 text-xs sm:text-sm font-medium text-slate-200 transition-colors cursor-pointer"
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
