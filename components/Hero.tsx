"use client";

import { motion } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import FloatingBeans from "./FloatingBeans";
import Image from "next/image";
import bannerImg from "../app/assets/banner-img.png";
const TEXT_DELAY = 3.6;

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif-display text-[22vw] font-black leading-none text-espresso-950/[0.04]"
      >
        NOIR
      </div>

      <FloatingBeans />

      <Container className="relative grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: TEXT_DELAY, ease: easeOut }}
            className=" flex items-center gap-2  px-5 py-2 text-xs uppercase tracking-[0.25em] text-espresso-800/85"
          >
            <span className="h-1.5 w-1.5 " />
            Premium Coffee Since 1999
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: TEXT_DELAY + 0.15, ease: easeOut }}
            className="font-serif-display text-6xl font-medium leading-[1.02] text-espresso-950 sm:text-7xl md:text-8xl"
          >
            Coffee,
            <br />
            <span className="italic text-gradient-gold">poured slowly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: TEXT_DELAY + 0.3, ease: easeOut }}
            className="max-w-md text-balance text-lg leading-relaxed text-espresso-800/75"
          >
            Rare single-origin beans, roasted in small batches and served as
            ritual. This is coffee treated like craft, not commodity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: TEXT_DELAY + 0.45, ease: easeOut }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button variant="primary">Explore Menu</Button>
            <Button variant="outline" showArrow={false}>
              Our Story
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: TEXT_DELAY + 0.6, ease: easeOut }}
            className="glass flex items-center gap-3 rounded-2xl px-5 py-3"
          >
            <div className="flex -space-x-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-sm text-espresso-800/80">
              <span className="font-semibold text-espresso-950">4.9/5</span> from
              15,000+ customers
            </p>
          </motion.div>
        </div>

        <div className="relative mx-auto flex w-full justify-center">
          <Image
            src={bannerImg}
            alt="Hero Image"
            width={1200}
            height={700}
            className="rounded-xl object-contain"
            priority
          />
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: TEXT_DELAY + 0.9 }}
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-espresso-800/55"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
