"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sprout, Flame, CircleDot, Droplets, Coffee } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { PROCESS_STEPS } from "@/constants";

const ICONS = [Sprout, Flame, CircleDot, Droplets, Coffee];

export default function CoffeeProcess() {
  return (
    <section className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="The Process"
          title="From soil to cup, nothing is left to chance."
          align="center"
          className="mx-auto"
        />

        <div className="relative">
          <div className="absolute left-6 top-10 hidden h-px w-[calc(100%-3rem)] bg-espresso-800/12 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-6 top-10 hidden h-px w-[calc(100%-3rem)] origin-left bg-gradient-to-r from-gold via-caramel to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex flex-col items-center gap-5 text-center"
                >
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-espresso-900 text-gold shadow-[0_0_30px_-10px_rgba(177,133,93,0.6)] transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -top-2 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-espresso-950">
                      {step.index}
                    </span>
                  </div>

                  <div className="relative h-32 w-full max-w-[160px] overflow-hidden rounded-2xl opacity-70 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0">
                    <Image src={step.image} alt={step.title} fill sizes="160px" className="object-cover" />
                  </div>

                  <h3 className="font-serif-display text-xl text-espresso-950">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-espresso-800/60">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
