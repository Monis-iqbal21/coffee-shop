"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Plus, Eye } from "lucide-react";
import type { Product } from "@/types";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -10, ry: px * 12 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry, translateZ: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="group glass relative flex flex-col overflow-hidden rounded-3xl p-4"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-espresso-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 280px, 45vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent" />

          <span className="absolute left-3 top-3 rounded-full bg-espresso-950/70 px-3 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">
            {product.category}
          </span>

          <motion.button
            initial={{ opacity: 0, y: 12 }}
            whileHover={{ scale: 1.05 }}
            className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 rounded-full bg-cream/95 py-2.5 text-xs font-semibold uppercase tracking-widest text-espresso-950 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" /> Quick View
          </motion.button>
        </div>

        <div className="flex flex-1 flex-col gap-2 px-1 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-display text-lg text-espresso-950">{product.name}</h3>
            <div className="flex items-center gap-1 text-xs text-gold">
              <Star className="h-3.5 w-3.5 fill-gold" />
              {product.rating}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-espresso-800/65">{product.description}</p>
          <div className="mt-2 flex items-center justify-between pt-2">
            <span className="font-serif-display text-xl text-espresso-950">${product.price}</span>
            <button
              aria-label={`Add ${product.name} to cart`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-800/25 text-espresso-800 transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-cream"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
