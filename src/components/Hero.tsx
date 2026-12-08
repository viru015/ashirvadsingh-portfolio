import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Compass, Link } from "lucide-react";

const heroMeta = [
  "COMPUTER SCIENCE STUDENT",
  "INDEPENDENT BUILDER",
  "BASED IN INDIA",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="section sm:min-h-[calc(100vh-40px)] pt-24 pb-40 sm:pt-24 sm:pb-32 flex flex-col items-center justify-center relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-hero px-5 sm:px-10 md:px-12 py-6 sm:py-8 md:py-9 max-w-3xl w-full"
      >
        {/* Top Editorial Eyebrow & Rule */}
        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
          <span className="section-eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-fire-400" />
            <span>01 // PORTFOLIO INTRODUCTION</span>
          </span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
            B.TECH CSE · ITER
          </span>
        </div>

        <div className="editorial-divider mb-5 sm:mb-7" />

        <div className="text-center editorial-text-shadow">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-slate-50 mb-3.5 sm:mb-4 tracking-tight leading-[1.08]">
            Hi, I&apos;m{" "}
            <span className="text-fire-400 italic">Ashirvad Singh.</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-100 mb-3.5 sm:mb-4 font-medium tracking-wide">
            Computer Science Student{" "}
            <span className="text-fire-400 mx-1">|</span> Developer{" "}
            <span className="text-fire-400 mx-1">|</span> Independent Builder
          </p>

          <p className="text-slate-100 text-sm sm:text-base mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
            Exploring software engineering, full-stack systems, and practical AI
            applications — turning focused ideas into working products.
          </p>

          {/* Editorial Metadata Row */}
          <div className="editorial-divider mb-3.5 sm:mb-4" />
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 py-2 sm:py-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-100">
            {heroMeta.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < heroMeta.length - 1 && (
                  <span aria-hidden="true" className="hidden sm:inline text-white/30">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
          <div className="editorial-divider mt-3.5 sm:mt-4 mb-6 sm:mb-8" />

          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-5 justify-center items-center">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full border border-white/30 bg-[rgba(8,20,35,0.18)] backdrop-blur-[6px] text-white text-sm font-medium shadow-[0_6px_20px_rgba(4,10,20,0.22)] transition-all hover:bg-[rgba(8,20,35,0.34)] hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-fire-400"
            >
              <Compass className="w-4 h-4 text-fire-300" />
              <span>Explore My Work</span>
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-slate-100 hover:text-fire-300 text-sm font-medium transition-colors hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-fire-400"
            >
              <span>Read My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15 text-xs text-slate-300">
            <a
              href="https://github.com/viru015"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-fire-300 transition-colors focus:outline-none focus:ring-2 focus:ring-fire-400 rounded px-1"
            >
              <Link className="w-3.5 h-3.5" />
              <span className="font-mono">github.com/viru015</span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200 hover:text-fire-300 transition-colors focus:outline-none focus:ring-2 focus:ring-fire-400 rounded px-1"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5 text-fire-400" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
