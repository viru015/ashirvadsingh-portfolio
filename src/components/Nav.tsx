import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Milestones", href: "#milestones" },
  { name: "Hackathons", href: "#hackathons" },
  { name: "Certificates", href: "#certificates" },
  { name: "Learning", href: "#learning" },
  { name: "Contact", href: "#contact" },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 100) {
        setActiveSection("home");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observerOptions = { rootMargin: "-12% 0% -48% 0%", threshold: 0 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    links.forEach((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const scrollTo = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`editorial-nav editorial-text-shadow ${
        scrolled
          ? "bg-[rgba(8,20,35,0.26)] backdrop-blur-[8px] border-white/15 shadow-[0_6px_24px_rgba(3,9,18,0.22)]"
          : "bg-[rgba(8,20,35,0.18)] backdrop-blur-[6px] border-white/15"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Left Editorial Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#home");
          }}
          className="flex items-center gap-3 text-slate-50 hover:text-white transition-colors rounded-lg py-1 focus:outline-none focus:ring-2 focus:ring-fire-400 shrink-0"
        >
          <img
            src="/Profile_Picture.jpg"
            alt="Ashirvad Singh portrait"
            className="hidden lg:block w-10 h-10 rounded-full object-cover object-[50%_22%] border border-white/25 ring-1 ring-black/25 shadow-sm shrink-0"
          />
          <span className="font-serif text-base sm:text-lg font-medium tracking-[0.04em] uppercase whitespace-nowrap">
            ASHIRVAD SINGH
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-white/20"
          />
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300 whitespace-nowrap">
            STUDENT DEVELOPER
          </span>
        </a>

        {/* Right Desktop Navigation + Far-Right CTA */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-5 min-w-0">
          <div className="flex items-center gap-3 xl:gap-4">
            {links.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`nav-link relative whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-fire-400 rounded ${
                    isActive ? "text-slate-50 font-semibold" : "text-slate-300"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveRule"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-fire-400"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#projects");
            }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/25 bg-[rgba(8,20,35,0.18)] backdrop-blur-[6px] hover:bg-[rgba(8,20,35,0.34)] hover:border-white/45 text-[13px] font-medium text-white transition-all whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-fire-400"
          >
            <span>Explore My Work</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#projects");
            }}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full border border-white/25 bg-[#0b192b]/65 hover:bg-white/[0.12] text-xs font-medium text-white transition-all whitespace-nowrap"
          >
            <span>Explore My Work</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>

          <button
            type="button"
            className="text-slate-100 p-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Width Translucent Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden border-t border-white/10 bg-[#071220]/90 backdrop-blur-xl shadow-2xl px-4 py-3"
          >
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-300 px-2 pb-2 border-b border-white/10 mb-2 sm:hidden">
              STUDENT DEVELOPER
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {links.map((link) => {
                const sectionId = link.href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium text-left transition-colors ${
                      isActive
                        ? "bg-white/[0.12] text-fire-300 border border-fire-400/30"
                        : "text-slate-200 hover:bg-white/[0.08]"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/10">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects");
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-white/25 bg-[#0b192b]/75 hover:bg-white/[0.14] text-sm font-medium text-white transition-all"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
