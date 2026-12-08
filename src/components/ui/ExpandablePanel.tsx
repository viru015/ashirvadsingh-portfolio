import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ExpandablePanelProps {
  isOpen: boolean;
  id?: string;
  children: ReactNode;
}

/**
 * Smooth height/opacity expandable container for inline card & section details.
 */
export default function ExpandablePanel({
  isOpen,
  id,
  children,
}: ExpandablePanelProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
