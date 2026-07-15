"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";

type ConflictingHandlers =
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd";

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingHandlers>;

interface ButtonProps extends NativeButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  showArrow?: boolean;
  magnetic?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  showArrow = true,
  magnetic = true,
  className,
  ...props
}: ButtonProps) {
  const { ref, offset, onMouseMove, onMouseLeave } = useMagnetic<HTMLButtonElement>(0.25);

  const variants = {
    primary:
      "bg-gradient-to-r from-ember to-caramel text-espresso-950 shadow-[0_8px_30px_-8px_rgba(121,71,38,0.6)] hover:shadow-[0_8px_40px_-4px_rgba(121,71,38,0.8)]",
    outline: "border border-espresso-800/25 text-espresso-900 hover:border-caramel hover:bg-espresso-800/5",
    ghost: "text-espresso-900 hover:text-caramel",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={magnetic ? onMouseMove : undefined}
      onMouseLeave={magnetic ? onMouseLeave : undefined}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-medium tracking-wide transition-colors duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </motion.button>
  );
}
