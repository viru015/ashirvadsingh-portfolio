import { motion } from "framer-motion";
import {
  BookOpen,
  Code,
  GitBranch,
  Home,
  Link,
  Mail,
  Milestone,
  Share2,
  User,
  Zap,
} from "lucide-react";

const navItems = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Zap },
  { name: "Projects", href: "#projects", icon: Code },
  { name: "Milestones", href: "#milestones", icon: Milestone },
  { name: "Hackathons", href: "#hackathons", icon: GitBranch },
  { name: "Learning", href: "#learning", icon: BookOpen },
  { name: "Contact", href: "#contact", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[rgba(8,20,35,0.18)] backdrop-blur-[6px] text-slate-100 editorial-text-shadow">
      <div className="section py-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center lg:items-start gap-1"
          >
            <div className="flex items-center gap-2 text-slate-50 font-serif text-sm font-medium tracking-[0.06em] uppercase">
              <span className="w-2 h-2 rounded-full bg-fire-500" />
              <span>ASHIRVAD KUMAR SINGH</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
              B.Tech CSE · ITER, Bhubaneswar
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="flex flex-wrap justify-center gap-3.5 md:gap-4 text-xs"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-200 hover:text-fire-300 transition-colors hover:underline inline-flex items-center gap-1"
                >
                  <Icon className="w-3.5 h-3.5" /> {item.name}
                </a>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="flex flex-wrap items-center justify-center gap-4 text-xs"
          >
            <a
              href="https://github.com/viru015"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-fire-300 transition-colors"
            >
              <Link className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ashirvad-singh-654390418/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-fire-300 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a
              href="mailto:ashirvadsingh015@gmail.com"
              aria-label="Email Ashirvad Kumar Singh"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-fire-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
            <span className="text-slate-300 font-mono">
              &copy; 2026 Ashirvad Kumar Singh.
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
