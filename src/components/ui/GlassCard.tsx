"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-2xl border border-border/50 bg-card/60 backdrop-blur-xl",
        "shadow-lg shadow-black/5 dark:shadow-black/20",
        hover && "hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5",
        "transition-all duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
