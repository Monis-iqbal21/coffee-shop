"use client";

import { useCountUp } from "@/hooks/useCountUp";
import type { StatItem } from "@/types";

export default function AnimatedCounter({ stat }: { stat: StatItem }) {
  const { ref, value } = useCountUp(stat.value);

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="font-serif-display text-4xl text-espresso-950 md:text-5xl">
        {value.toLocaleString()}
        {stat.suffix}
      </span>
      <span className="text-xs uppercase tracking-[0.2em] text-espresso-800/60">{stat.label}</span>
    </div>
  );
}
