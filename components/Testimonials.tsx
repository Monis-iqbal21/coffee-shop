"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { TESTIMONIALS } from "@/constants";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), []);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const active = TESTIMONIALS[index];
  const backLeft = TESTIMONIALS[(index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length];
  const backRight = TESTIMONIALS[(index + 1) % TESTIMONIALS.length];

  return (
    <section className="relative py-28 md:py-36">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words from people who take their coffee seriously."
          align="center"
        />

        <div
          className="relative flex w-full max-w-3xl items-center justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-between md:flex">
            <div className="glass w-64 -translate-x-6 rounded-3xl p-6 opacity-40 blur-[1px]">
              <p className="line-clamp-3 text-sm text-espresso-800/60">&ldquo;{backLeft.quote}&rdquo;</p>
            </div>
            <div className="glass w-64 translate-x-6 rounded-3xl p-6 opacity-40 blur-[1px]">
              <p className="line-clamp-3 text-sm text-espresso-800/60">&ldquo;{backRight.quote}&rdquo;</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass relative z-10 flex w-full max-w-xl flex-col items-center gap-6 rounded-[32px] p-10 text-center shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:p-14"
            >
              <Quote className="h-9 w-9 text-gold/60" />
              <p className="font-serif-display text-xl leading-relaxed text-balance text-espresso-950 md:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </p>
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.round(active.rating) ? "fill-gold" : "fill-none text-espresso-800/20"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/40">
                  <Image src={active.avatar} alt={active.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-espresso-950">{active.name}</p>
                  <p className="text-xs text-espresso-800/60">{active.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso-800/20 text-espresso-800 transition-colors hover:border-caramel hover:text-caramel"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-gold" : "w-1.5 bg-espresso-800/25"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso-800/20 text-espresso-800 transition-colors hover:border-caramel hover:text-caramel"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </section>
  );
}
