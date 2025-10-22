'use client';

import { motion } from 'framer-motion';

export default function CortexLogo({ size = 32, animated = true }: { size?: number; animated?: boolean }) {
  return (
    <div className="flex items-center space-x-2">
      {/* Animated Spiral Logo */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="spiral-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Outer Spiral */}
          <motion.path
            d="M50 10 C70 10, 90 30, 90 50 C90 70, 70 90, 50 90 C30 90, 10 70, 10 50 C10 30, 30 10, 50 10"
            stroke="url(#spiral-gradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animated ? { 
              pathLength: 1, 
              opacity: 1,
              rotate: 360 
            } : { pathLength: 1, opacity: 1 }}
            transition={animated ? {
              pathLength: { duration: 2, ease: "easeInOut" },
              opacity: { duration: 0.5 },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" }
            } : {}}
          />

          {/* Middle Spiral */}
          <motion.path
            d="M50 20 C65 20, 80 35, 80 50 C80 65, 65 80, 50 80 C35 80, 20 65, 20 50 C20 35, 35 20, 50 20"
            stroke="url(#spiral-gradient)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animated ? { 
              pathLength: 1, 
              opacity: 0.8,
              rotate: -360 
            } : { pathLength: 1, opacity: 0.8 }}
            transition={animated ? {
              pathLength: { duration: 2, delay: 0.2, ease: "easeInOut" },
              opacity: { duration: 0.5, delay: 0.2 },
              rotate: { duration: 15, repeat: Infinity, ease: "linear" }
            } : {}}
          />

          {/* Inner Spiral */}
          <motion.path
            d="M50 30 C60 30, 70 40, 70 50 C70 60, 60 70, 50 70 C40 70, 30 60, 30 50 C30 40, 40 30, 50 30"
            stroke="url(#spiral-gradient)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animated ? { 
              pathLength: 1, 
              opacity: 0.6,
              rotate: 360 
            } : { pathLength: 1, opacity: 0.6 }}
            transition={animated ? {
              pathLength: { duration: 2, delay: 0.4, ease: "easeInOut" },
              opacity: { duration: 0.5, delay: 0.4 },
              rotate: { duration: 10, repeat: Infinity, ease: "linear" }
            } : {}}
          />

          {/* Center Dot */}
          <motion.circle
            cx="50"
            cy="50"
            r="4"
            fill="url(#spiral-gradient)"
            filter="url(#glow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={animated ? { 
              scale: [1, 1.2, 1], 
              opacity: 1 
            } : { scale: 1, opacity: 1 }}
            transition={animated ? {
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.5, delay: 0.6 }
            } : {}}
          />
        </svg>

        {/* Pulsing Background Glow */}
        {animated && (
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>

      {/* Logo Text */}
      <motion.div
        className="flex flex-col"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Cortex
        </span>
      </motion.div>
    </div>
  );
}

// Compact version for smaller spaces
export function CortexLogoCompact({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="spiral-gradient-compact" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <path
        d="M50 10 C70 10, 90 30, 90 50 C90 70, 70 90, 50 90 C30 90, 10 70, 10 50 C10 30, 30 10, 50 10"
        stroke="url(#spiral-gradient-compact)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M50 20 C65 20, 80 35, 80 50 C80 65, 65 80, 50 80 C35 80, 20 65, 20 50 C20 35, 35 20, 50 20"
        stroke="url(#spiral-gradient-compact)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M50 30 C60 30, 70 40, 70 50 C70 60, 60 70, 50 70 C40 70, 30 60, 30 50 C30 40, 40 30, 50 30"
        stroke="url(#spiral-gradient-compact)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle
        cx="50"
        cy="50"
        r="4"
        fill="url(#spiral-gradient-compact)"
      />
    </svg>
  );
}
