"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollParallaxProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const ScrollParallax = ({ children, className, intensity = 1 }: ScrollParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track this specific element's scroll progress in the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Apple-like Antigravity fade & 3D tilt effect:
  // - Starts slightly scaled down (0.8), tilted upwards (rotateX = 30deg), and transparent.
  // - Reaches full scale (1) and neutral tilt (0deg) at the center of the viewport.
  // - Exits by scaling down slightly and tilting backwards.
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.9]);
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [30 * intensity, 0, 0, -20 * intensity]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [100 * intensity, 0, 0, -50 * intensity]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        scale,
        rotateX,
        y,
        transformStyle: "preserve-3d",
        transformOrigin: "center bottom"
      }}
      className={cn("perspective-1000 w-full", className)}
    >
      {children}
    </motion.div>
  );
};
