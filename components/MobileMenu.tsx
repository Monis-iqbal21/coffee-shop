"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/constants";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] flex flex-col bg-espresso-950/98 backdrop-blur-2xl md:hidden"
        >
          <div className="flex items-center justify-between px-6 py-6">
            <span className="font-serif-display text-xl tracking-wide text-cream">
              {SITE_NAME}
            </span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-full border border-cream/15 p-2 text-cream"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display text-4xl font-medium text-cream/80 transition-colors hover:text-gold"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="px-8 pb-10 text-xs uppercase tracking-[0.3em] text-cream/40">
            Premium Coffee Since 1999
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
