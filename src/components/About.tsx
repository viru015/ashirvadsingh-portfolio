import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, Code2, Download, User } from "lucide-react";
import {
  aboutBioDetails,
  aboutCards,
  professionalProfile,
} from "../data/portfolioData";
import ExpandablePanel from "./ui/ExpandablePanel";

const cardIcons = {
  education: BookOpen,
  focus: Code2,
  status: User,
} as const;

export default function About() {
  const [bioExpanded, setBioExpanded] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="about" className="section">
      <div className="glass-panel p-6 sm:p-8 md:p-12 rounded-3xl editorial-text-shadow">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="section-eyebrow">
            <span>02 // PROFILE &amp; BACKGROUND</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
            BHUBANESWAR, ODISHA, INDIA
          </span>
        </div>

        <div className="editorial-divider mb-8" />

        <div className="flex flex-col md:flex-row gap-10 md:gap-12 items-start">
          <div className="md:w-5/12">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-[rgba(8,20,35,0.22)] rounded-2xl flex items-center justify-center mb-6 border border-white/15">
              <User className="w-10 h-10 text-fire-400" />
            </div>
            <motion.h2
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              className="section-title mb-2"
            >
              About Me
            </motion.h2>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-fire-300 mb-4">
              Ashirvad Kumar Singh · B.Tech CSE
            </div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 }}
              className="text-slate-100 leading-relaxed text-sm md:text-base"
            >
              I&apos;m Ashirvad Kumar Singh, a B.Tech Computer Science and
              Engineering student at Siksha &apos;O&apos; Anusandhan (ITER),
              Bhubaneswar, Odisha. I focus on software engineering, full-stack
              web development, backend systems, and native Android engineering,
              building practical AI-powered applications and developer-focused
              products through independent projects, experimentation, and
              structured problem-solving.
            </motion.p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setBioExpanded((prev) => !prev)}
                aria-expanded={bioExpanded}
                aria-controls="about-bio-details"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fire-300 hover:text-fire-200 transition-colors focus:outline-none focus:ring-2 focus:ring-fire-400 rounded-lg px-2 py-1 -ml-2 cursor-pointer"
              >
                <span>{aboutBioDetails.toggleLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    bioExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              <a
                href="/resume.pdf"
                download="Ashirvad-Kumar-Singh-Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[rgba(8,20,35,0.22)] hover:bg-[rgba(8,20,35,0.38)] border border-white/20 hover:border-fire-400/50 text-xs font-medium text-white transition-all focus:outline-none focus:ring-2 focus:ring-fire-400"
              >
                <Download className="w-3.5 h-3.5 text-fire-300" />
                <span>Download Resume</span>
              </a>
            </div>

            <ExpandablePanel isOpen={bioExpanded} id="about-bio-details">
              <ul className="mt-3 space-y-2 border-t border-white/15 pt-3 text-sm text-slate-200 leading-relaxed">
                {aboutBioDetails.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-fire-400 mt-[0.52em] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </ExpandablePanel>
          </div>

          <div className="md:w-7/12 w-full">
            <div className="grid sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-4 items-start">
              {aboutCards.map((item, i) => {
                const Icon = cardIcons[item.id as keyof typeof cardIcons] ?? User;
                const isOpen = expandedCardId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className={`editorial-card ${
                      isOpen
                        ? "ring-1 ring-fire-400/60 bg-[rgba(8,20,35,0.16)]"
                        : "hover:bg-[rgba(8,20,35,0.14)] hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`about-card-${item.id}`}
                      className="w-full text-left p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="w-10 h-10 bg-fire-500/15 border border-fire-400/25 rounded-lg flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-fire-300" />
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-300 mt-1 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-fire-300" : ""
                          }`}
                        />
                      </div>
                      <div className="font-serif text-lg font-medium text-slate-50">
                        {item.label}
                      </div>
                      <div className="font-mono text-[11px] text-slate-300 mt-0.5">
                        {item.sub}
                      </div>
                      <div className="text-[11px] font-medium text-fire-300 mt-2.5">
                        {isOpen ? "Hide details" : "Explore details"}
                      </div>
                    </button>

                    <ExpandablePanel isOpen={isOpen} id={`about-card-${item.id}`}>
                      <div className="px-5 pb-5 pt-3 border-t border-white/10 text-xs text-slate-200 space-y-2.5">
                        <p className="leading-relaxed">{item.summary}</p>
                        <ul className="space-y-1.5">
                          {item.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-fire-400 mt-[0.55em] shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </ExpandablePanel>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Professional Profile Overview */}
        <div className="mt-10 pt-8 border-t border-white/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fire-300 mb-1">
                PROFESSIONAL PROFILE
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-50">
                Ashirvad Kumar Singh — Academic &amp; Engineering Snapshot
              </h3>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              INDEPENDENT BUILDER · VERIFIED RECORD
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {professionalProfile.map((entry) => (
              <div
                key={entry.id}
                className="editorial-card p-4 hover:border-white/25 transition-colors"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fire-300 mb-1">
                  {entry.label}
                </div>
                <div className="text-sm font-medium text-slate-50 mb-1 leading-snug">
                  {entry.value}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
