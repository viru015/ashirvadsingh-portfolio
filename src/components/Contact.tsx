import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Link,
  Mail,
  MapPin,
  Share2,
} from "lucide-react";

const VERIFIED_CONTACT = {
  displayName: "Ashirvad Singh",
  fullName: "Ashirvad Kumar Singh",
  role: "Computer Science Student | Developer | Independent Builder",
  institution: "Siksha 'O' Anusandhan (ITER), Bhubaneswar, Odisha, India",
  githubUrl: "https://github.com/viru015",
  githubHandle: "github.com/viru015",
  linkedinUrl: "https://www.linkedin.com/in/ashirvad-singh-654390418/",
  linkedinHandle: "linkedin.com/in/ashirvad-singh-654390418",
  email: "ashirvadsingh015@gmail.com",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Ashirvad-Kumar-Singh-Resume.pdf",
};

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState<"github" | "email" | null>(null);

  const handleCopy = async (key: "github" | "email", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback if clipboard permission is unavailable
    }
  };

  return (
    <section id="contact" className="section">
      <div className="glass-panel p-6 sm:p-8 md:p-12 rounded-3xl editorial-text-shadow">
        <div className="mb-8">
          <div className="section-eyebrow mb-3">
            <span>08 // CONNECT</span>
          </div>
          <h2 className="section-title mb-3">Get in Touch</h2>
          <p className="section-subtitle">
            Connect with {VERIFIED_CONTACT.fullName} for software engineering
            opportunities, technical collaboration, or project discussions.
          </p>
        </div>

        <div className="editorial-divider mb-8" />

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-7 space-y-3 min-w-0 w-full"
          >
            {/* GitHub */}
            <div className="flex items-stretch sm:items-center gap-2 min-w-0">
              <div className="flex-1 min-w-0">
                <ContactItem
                  icon={<Link className="w-5 h-5 text-fire-300" />}
                  label="GitHub"
                  value={VERIFIED_CONTACT.githubHandle}
                  href={VERIFIED_CONTACT.githubUrl}
                  external
                />
              </div>
              <CopyButton
                copied={copiedKey === "github"}
                onClick={() => handleCopy("github", VERIFIED_CONTACT.githubUrl)}
                ariaLabel="Copy GitHub profile URL"
              />
            </div>

            {/* LinkedIn */}
            <ContactItem
              icon={<Share2 className="w-5 h-5 text-fire-300" />}
              label="LinkedIn"
              value={VERIFIED_CONTACT.linkedinHandle}
              href={VERIFIED_CONTACT.linkedinUrl}
              external
            />

            {/* Email */}
            <div className="flex items-stretch sm:items-center gap-2 min-w-0">
              <div className="flex-1 min-w-0">
                <ContactItem
                  icon={<Mail className="w-5 h-5 text-fire-300" />}
                  label="Email"
                  value={VERIFIED_CONTACT.email}
                  href={`mailto:${VERIFIED_CONTACT.email}`}
                />
              </div>
              <CopyButton
                copied={copiedKey === "email"}
                onClick={() => handleCopy("email", VERIFIED_CONTACT.email)}
                ariaLabel="Copy email address"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 editorial-card p-6 space-y-4 min-w-0 w-full"
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-fire-300 mb-1">
                {VERIFIED_CONTACT.fullName}
              </div>
              <div className="text-sm font-medium text-slate-100">
                {VERIFIED_CONTACT.role}
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
              <MapPin className="w-4 h-4 text-fire-300 shrink-0 mt-0.5" />
              <span>{VERIFIED_CONTACT.institution}</span>
            </div>

            <div className="editorial-divider" />

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Feel free to inspect repositories on GitHub, connect on LinkedIn,
              or send an email directly.
            </p>

            <div className="pt-1 flex flex-col gap-3">
              <a
                href={VERIFIED_CONTACT.resumeUrl}
                download={VERIFIED_CONTACT.resumeFilename}
                className="btn-primary w-full justify-center"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="flex items-center gap-2.5 font-mono text-xs text-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open to internships &amp; collaborative builds</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CopyButton({
  copied,
  onClick,
  ariaLabel,
}: {
  copied: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-[rgba(8,20,35,0.18)] hover:bg-[rgba(8,20,35,0.34)] border border-white/15 text-xs font-medium text-slate-100 hover:text-fire-300 active:scale-[0.97] transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-fire-400 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-300">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={external ? `${label}: ${value} (opens in new tab)` : `${label}: ${value}`}
      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[rgba(8,20,35,0.08)] hover:bg-[rgba(8,20,35,0.22)] border border-white/15 hover:border-fire-400/40 active:scale-[0.99] transition-all group focus:outline-none focus:ring-2 focus:ring-fire-400 min-w-0 w-full"
    >
      <div className="w-10 h-10 rounded-lg bg-fire-500/15 flex items-center justify-center border border-fire-400/25 group-hover:bg-fire-500/25 transition-colors shrink-0">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[11px] text-slate-300 uppercase tracking-wider font-semibold">
          {label}
        </div>
        <div className="text-sm font-medium text-slate-50 group-hover:text-fire-300 flex items-center gap-1.5 transition-colors min-w-0">
          <span className="truncate">{value}</span>
          {external ? (
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-fire-300 shrink-0" />
          ) : null}
        </div>
      </div>
    </a>
  );
}
