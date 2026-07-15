"use client";

import { motion } from "framer-motion";
import CoffeeBeanIcon from "./CoffeeBeanIcon";
import { cn } from "@/lib/utils";

interface BeanConfig {
  top: string;
  left: string;
  size: number;
  rotate: number;
  duration: number;
  delay: number;
  opacity: number;
}

const BEANS: BeanConfig[] = [
  { top: "12%", left: "8%", size: 28, rotate: -18, duration: 9, delay: 0, opacity: 0.5 },
  { top: "22%", left: "88%", size: 20, rotate: 30, duration: 11, delay: 1.2, opacity: 0.4 },
  { top: "68%", left: "5%", size: 24, rotate: 60, duration: 8, delay: 0.6, opacity: 0.45 },
  { top: "78%", left: "92%", size: 32, rotate: -40, duration: 10, delay: 2, opacity: 0.5 },
  { top: "45%", left: "94%", size: 18, rotate: 12, duration: 7, delay: 1.6, opacity: 0.35 },
  { top: "8%", left: "45%", size: 16, rotate: -25, duration: 12, delay: 0.4, opacity: 0.3 },
  { top: "88%", left: "40%", size: 22, rotate: 45, duration: 9.5, delay: 2.4, opacity: 0.4 },
  { top: "35%", left: "3%", size: 20, rotate: -50, duration: 10.5, delay: 1, opacity: 0.35 },
];

export default function FloatingBeans({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {BEANS.map((bean, i) => (
        <motion.div
          key={i}
          className="absolute text-espresso-700"
          style={{
            top: bean.top,
            left: bean.left,
            width: bean.size,
            opacity: bean.opacity,
          }}
          initial={{ rotate: bean.rotate }}
          animate={{
            y: [0, -26, 0],
            rotate: [bean.rotate, bean.rotate + 25, bean.rotate],
          }}
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <CoffeeBeanIcon className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
