"use client";

import React, { forwardRef, useRef } from "react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "./animated-beam";
import { Brain, Chrome, Database, Link2, Archive } from "lucide-react";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 border-border bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

export function AnimatedBeamDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);
  const div7Ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-black/30 p-10"
      ref={containerRef}
    >
      <div className="flex size-full flex-col max-w-lg max-h-[400px] items-stretch justify-between gap-10">
        <div className="flex flex-row items-center justify-between">
          <Circle ref={div1Ref} className="bg-gradient-to-br from-cyan-500 to-blue-600 border-cyan-400">
            <Chrome className="size-6 text-white" />
          </Circle>
          <Circle ref={div5Ref} className="bg-gradient-to-br from-emerald-500 to-teal-600 border-emerald-400">
            <Link2 className="size-6 text-white" />
          </Circle>
        </div>
        <div className="flex flex-row items-center justify-between">
          <Circle ref={div2Ref} className="bg-gradient-to-br from-purple-500 to-pink-600 border-purple-400">
            <Archive className="size-6 text-white" />
          </Circle>
          <Circle ref={div4Ref} className="size-16 bg-gradient-to-br from-indigo-500 to-purple-600 border-indigo-400">
            <Brain className="size-8 text-white" />
          </Circle>
          <Circle ref={div6Ref} className="bg-gradient-to-br from-amber-500 to-orange-600 border-amber-400">
            <Database className="size-6 text-white" />
          </Circle>
        </div>
        <div className="flex flex-row items-center justify-between">
          <Circle ref={div3Ref} className="bg-gradient-to-br from-pink-500 to-rose-600 border-pink-400">
            <Chrome className="size-6 text-white" />
          </Circle>
          <Circle ref={div7Ref} className="bg-gradient-to-br from-indigo-500 to-violet-600 border-indigo-400">
            <Link2 className="size-6 text-white" />
          </Circle>
        </div>
      </div>

      {/* Animated Beams */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div1Ref}
        toRef={div4Ref}
        curvature={-75}
        endYOffset={-10}
        gradientStartColor="#06b6d4"
        gradientStopColor="#6366f1"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div2Ref}
        toRef={div4Ref}
        gradientStartColor="#a855f7"
        gradientStopColor="#ec4899"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div3Ref}
        toRef={div4Ref}
        curvature={75}
        endYOffset={10}
        gradientStartColor="#ec4899"
        gradientStopColor="#f43f5e"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div5Ref}
        toRef={div4Ref}
        curvature={-75}
        endYOffset={-10}
        reverse
        gradientStartColor="#10b981"
        gradientStopColor="#6366f1"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div6Ref}
        toRef={div4Ref}
        reverse
        gradientStartColor="#f59e0b"
        gradientStopColor="#6366f1"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div7Ref}
        toRef={div4Ref}
        curvature={75}
        endYOffset={10}
        reverse
        gradientStartColor="#6366f1"
        gradientStopColor="#8b5cf6"
      />
    </div>
  );
}
