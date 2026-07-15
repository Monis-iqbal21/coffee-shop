"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Check } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import { IMAGES } from "@/constants";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[40px] border border-cream/10 aurora-bg px-8 py-16 md:px-20 md:py-24"
        >
          <div className="absolute inset-0 bg-espresso-950/40" />
          <div className="absolute inset-0 bg-noise mix-blend-overlay" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col gap-6">
              <span className="text-xs uppercase tracking-[0.35em] text-gold">Stay Steeped</span>
              <h2 className="font-serif-display text-4xl leading-tight text-balance text-cream sm:text-5xl">
                Join the circle for early access to rare harvests.
              </h2>
              <p className="max-w-md text-cream/60">
                One email a month. New origins, roastery notes, and a first
                look at limited releases before they sell out.
              </p>

              {submitted ? (
                <div className="flex items-center gap-3 rounded-full bg-cream/10 px-6 py-4 text-cream">
                  <Check className="h-5 w-5 text-gold" />
                  You&apos;re on the list. Welcome to Noir &amp; Bean.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
                  <div className="glass flex flex-1 items-center gap-3 rounded-full px-5 py-2">
                    <Mail className="h-4 w-4 text-cream/50" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full bg-transparent py-2 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="justify-center">
                    Subscribe
                  </Button>
                </form>
              )}
            </div>

            <div className="relative mx-auto hidden aspect-square w-full max-w-[280px] lg:block">
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full overflow-hidden rounded-[28px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]"
              >
                <Image src={IMAGES.cupSteamMoody} alt="Steaming coffee cup" fill sizes="280px" className="object-cover" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
