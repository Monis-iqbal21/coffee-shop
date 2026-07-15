"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CoffeeBeanIcon from "./CoffeeBeanIcon";
import { SITE_NAME } from "@/constants";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-cream"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            className="text-gold"
          >
            <CoffeeBeanIcon className="h-12 w-8" />
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 160 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          <p className="text-xs uppercase tracking-[0.4em] text-espresso-800/50">{SITE_NAME}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
