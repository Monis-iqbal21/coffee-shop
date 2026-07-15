"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import AnimatedCounter from "./AnimatedCounter";
import { IMAGES, STATS } from "@/constants";

const MILESTONES = [
  { year: "1999", label: "Founded in a 20-seat corner shop" },
  { year: "2006", label: "First micro-roastery opens" },
  { year: "2015", label: "Flagship atelier unveiled" },
  { year: "2024", label: "26 origins, one obsession" },
];

const ORIGINS = ["Sumatra", "Ethiopia", "Colombia", "Costa Rica", "Kenya", "Brazil", "Guatemala", "Honduras"];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function StorySection() {
  return (
    <section id="story" className="relative py-28 md:py-36">
      <Container className="grid gap-16 lg:grid-cols-2 lg:gap-14">
        <div className="relative flex items-center justify-center overflow-x-clip">
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: -4 }}
            whileInView={{ opacity: 1, x: 0, rotate: -4 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: easeOut }}
            className="relative z-10 aspect-[4/5] w-[62%] max-w-xs overflow-hidden rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]"
          >
            <Image src={IMAGES.cafeInterior} alt="Cafe interior" fill sizes="320px" className="object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 5 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: easeOut }}
            className="glass absolute right-0 top-10 z-20 aspect-[3/4] w-[46%] max-w-[220px] overflow-hidden rounded-3xl p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <Image src={IMAGES.baristaPour} alt="Barista pouring latte art" fill sizes="220px" className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="absolute -bottom-6 left-2 z-30 flex items-center gap-3 rounded-2xl bg-cream/95 px-5 py-4 shadow-[0_20px_40px_-15px_rgba(78,34,15,0.35)] backdrop-blur-sm"
          >
            <span className="font-serif-display text-3xl text-gold">26</span>
            <span className="max-w-[7rem] text-xs uppercase leading-tight tracking-widest text-espresso-800/70">
              Years of quiet obsession
            </span>
          </motion.div>
        </div>

        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Our Story"
            title="Three decades spent chasing one perfect cup."
            description="Noir & Bean began as a single roaster and a stubborn belief: that coffee deserves the same reverence as fine wine. Today, that belief still drives every batch we roast."
          />

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            {STATS.map((stat) => (
              <AnimatedCounter key={stat.id} stat={stat} />
            ))}
          </div>

          <div className="relative flex flex-col gap-6 border-t border-espresso-800/10 pt-8">
            <div className="absolute left-0 top-8 h-px w-full bg-gradient-to-r from-gold/40 via-cream/10 to-transparent" />
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col gap-2"
                >
                  <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(177,133,93,0.5)]" />
                  <span className="font-serif-display text-lg text-espresso-950">{m.year}</span>
                  <span className="text-xs leading-relaxed text-espresso-800/60">{m.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass flex flex-col gap-4 rounded-3xl p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
              <MapPin className="h-3.5 w-3.5" /> Sourced From
            </div>
            <div
              className="relative flex flex-wrap gap-3 rounded-2xl border border-espresso-800/12 p-5"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(78,34,15,0.16) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            >
              {ORIGINS.map((origin) => (
                <span
                  key={origin}
                  className="rounded-full border border-cream/15 bg-espresso-950/85 px-4 py-1.5 text-xs text-cream/80"
                >
                  {origin}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
