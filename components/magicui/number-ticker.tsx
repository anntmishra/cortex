"use client";

import React, { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
  decimalPlaces?: number;
  startValue?: number;
}

export default function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  startValue = 0,
}: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(startValue);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateValue = () => {
      const startTime = performance.now() + delay * 1000;
      const duration = 2000; // 2 seconds

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        if (elapsed < 0) {
          requestAnimationFrame(animate);
          return;
        }

        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        const current =
          direction === "up"
            ? startValue + (value - startValue) * easeOutQuart
            : startValue - (startValue - value) * easeOutQuart;

        setDisplayValue(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(value);
        }
      };

      requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          updateValue();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, direction, delay, startValue]);

  return (
    <span ref={ref} className={cn("font-bold", className)}>
      {Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }).format(displayValue)}
    </span>
  );
}
