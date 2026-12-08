import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  Code2,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { learningTopics } from "../data/portfolioData";
import ExpandablePanel from "./ui/ExpandablePanel";

const topicIcons = {
  "java-fundamentals": Code2,
  "full-stack": BookOpen,
  "android-dev": Smartphone,
  "ai-apps": Sparkles,
  "software-engineering": ShieldCheck,
} as const;

export default function Learning() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleTopic = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="learning" className="section">
      <div className="editorial-text-shadow">
        <div className="mb-8">
          <div className="section-eyebrow mb-3">
            <span>07 // CONTINUOUS GROWTH</span>
          </div>
          <h2 className="section-title mb-3">Learning &amp; Development</h2>
          <p className="section-subtitle">
            What I&apos;m currently focused on — click any topic to explore
            related technologies and projects.
          </p>
        </div>

        <div className="editorial-divider mb-8" />

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {learningTopics.map((item, i) => {
            const Icon = topicIcons[item.id as keyof typeof topicIcons] ?? BookOpen;
            const isOpen = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`editorial-card ${
                  isOpen
                    ? "ring-1 ring-fire-400/60 bg-white/[0.08]"
                    : "hover:bg-white/[0.08] hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTopic(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`learning-panel-${item.id}`}
                  className="w-full text-left p-6 rounded-2xl focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 bg-fire-500/15 border border-fire-400/25 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-fire-300" />
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 mt-1 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-fire-300" : ""
                      }`}
                    />
                  </div>
                  <div className="font-serif text-lg font-medium text-slate-50 mb-2">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="font-mono text-[11px] font-medium text-fire-300 mt-3">
                    {isOpen ? "Hide details" : "View details"}
                  </div>
                </button>

                <ExpandablePanel isOpen={isOpen} id={`learning-panel-${item.id}`}>
                  <div className="px-6 pb-6 pt-3 border-t border-white/10 text-xs text-slate-300 space-y-3">
                    <div>
                      <div className="font-semibold text-slate-100 mb-0.5">
                        What it involves
                      </div>
                      <p className="leading-relaxed">{item.involves}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-100 mb-0.5">
                        Why it matters
                      </div>
                      <p className="leading-relaxed">{item.relevance}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-100 mb-1">
                        Related technologies
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/15 font-mono text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-100 mb-1">
                        Applied in projects
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.projects.map((proj) => (
                          <a
                            key={proj}
                            href="#projects"
                            className="px-2 py-0.5 rounded bg-fire-500/15 border border-fire-400/25 text-[11px] font-medium text-fire-300 hover:bg-fire-500/25 transition-colors"
                          >
                            {proj}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-400 italic">
                      {item.currentFocus}
                    </div>
                  </div>
                </ExpandablePanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
