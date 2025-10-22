'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [isLoading, setIsLoading] = useState(true);
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    // Set window size on client side
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onComplete) onComplete();
    }, 3000); // 3 seconds loading time

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          {/* Animated Background Gradient */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20"
            />
            
            {/* Animated Circles */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [360, 180, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl"
            />
          </div>

          {/* Logo Container */}
          <div className="relative z-10 flex flex-col items-center space-y-8">
            {/* Animated Spiral Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                duration: 1, 
                ease: [0.34, 1.56, 0.64, 1],
                delay: 0.2 
              }}
              className="relative"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="loading-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="50%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                    <filter id="loading-glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Background Glow */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="url(#loading-gradient)"
                    opacity="0.2"
                    filter="url(#loading-glow)"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Outer Circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="35"
                    stroke="url(#loading-gradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="220"
                    initial={{ strokeDashoffset: 220, opacity: 0 }}
                    animate={{ 
                      strokeDashoffset: 0, 
                      opacity: 1,
                      rotate: 360,
                    }}
                    transition={{
                      strokeDashoffset: { duration: 1.5, ease: "easeInOut" },
                      opacity: { duration: 0.5 },
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    }}
                    style={{ transformOrigin: "50px 50px" }}
                  />

                  {/* Middle Circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="23"
                    stroke="url(#loading-gradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="145"
                    initial={{ strokeDashoffset: 145, opacity: 0 }}
                    animate={{ 
                      strokeDashoffset: 0, 
                      opacity: 1,
                      rotate: -360,
                    }}
                    transition={{
                      strokeDashoffset: { duration: 1.5, ease: "easeInOut", delay: 0.2 },
                      opacity: { duration: 0.5, delay: 0.2 },
                      rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                    }}
                    style={{ transformOrigin: "50px 50px" }}
                  />

                  {/* Inner Circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="12"
                    stroke="url(#loading-gradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="75"
                    initial={{ strokeDashoffset: 75, opacity: 0 }}
                    animate={{ 
                      strokeDashoffset: 0, 
                      opacity: 1,
                      rotate: 360,
                    }}
                    transition={{
                      strokeDashoffset: { duration: 1.5, ease: "easeInOut", delay: 0.4 },
                      opacity: { duration: 0.5, delay: 0.4 },
                      rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    }}
                    style={{ transformOrigin: "50px 50px" }}
                  />

                  {/* Center Dot */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="4"
                    fill="url(#loading-gradient)"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.6,
                    }}
                    style={{ transformOrigin: "50px 50px" }}
                  />
                </svg>
              </div>
            </motion.div>

            {/* Logo Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col items-center space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Cortex
              </h1>
              
              {/* Loading Bar */}
              <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.5, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                />
              </div>

              {/* Loading Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-sm text-gray-400"
              >
                Loading your second brain...
              </motion.p>
            </motion.div>
          </div>

          {/* Particles Effect */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                x: Math.random() * windowSize.width,
                y: Math.random() * windowSize.height,
              }}
              animate={{ 
                opacity: [0, 1, 0],
                y: [
                  Math.random() * windowSize.height,
                  Math.random() * windowSize.height - 100,
                ],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-1 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
