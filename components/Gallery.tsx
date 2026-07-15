"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Lightbox from "./Lightbox";
import { GALLERY_IMAGES } from "@/constants";
import { cn } from "@/lib/utils";

const SPAN_CLASSES: Record<string, string> = {
  sm: "col-span-1 row-span-1",
  md: "col-span-1 row-span-1 sm:col-span-1 sm:row-span-2",
  lg: "col-span-2 row-span-2",
  tall: "col-span-1 row-span-2",
  wide: "col-span-2 row-span-1",
};

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Gallery"
          title="A closer look at the ritual."
          description="Beans, latte art, and the quiet corners of our roastery — captured as they happen."
        />

        <div className="grid auto-rows-[140px] grid-cols-2 gap-4 sm:auto-rows-[160px] sm:grid-cols-3 md:auto-rows-[180px] lg:grid-cols-4">
          {GALLERY_IMAGES.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "group relative cursor-pointer overflow-hidden rounded-2xl",
                SPAN_CLASSES[image.size]
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 320px, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-gradient-to-t from-espresso-950/85 via-espresso-950/10 to-transparent p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
                  <Expand className="h-3.5 w-3.5" /> {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      <Lightbox
        images={GALLERY_IMAGES}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
