"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridProps {
  className?: string;
  color?: string;
  cellSize?: number;
  strokeWidth?: number;
  fade?: boolean;
}

export function AnimatedGrid({
  className,
  color = "rgba(255, 255, 255, 0.05)",
  cellSize = 40,
  strokeWidth = 1,
  fade = true,
}: AnimatedGridProps) {
  const numCols = Math.ceil(100 / cellSize);
  const numRows = Math.ceil(100 / cellSize);

  return (
    <svg
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        fade && "[mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]",
        className
      )}
    >
      <defs>
        <pattern
          id="grid-pattern"
          width={cellSize}
          height={cellSize}
          patternUnits="userSpaceOnUse"
        >
          <motion.path
            d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      
      {/* Animated highlights */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.rect
          key={i}
          width={cellSize}
          height={cellSize}
          fill={color}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0 
          }}
          animate={{ 
            opacity: [0, 0.3, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

export default AnimatedGrid;
