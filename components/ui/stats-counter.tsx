"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatsCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function StatsCounter({
  value,
  duration = 1.5,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: StatsCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });
  const digits = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = digits.current;
    if (!node || !isInView) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const finalValue = value.toFixed(decimals);
    const unsubscribe = springValue.on("change", latest => {
      if (!preference.matches) node.textContent = latest.toFixed(decimals);
    });
    const settle = () => {
      if (preference.matches) {
        springValue.jump(value);
        node.textContent = finalValue;
      }
    };
    preference.addEventListener("change", settle);
    if (preference.matches) settle();
    else motionValue.set(value);
    return () => {
      unsubscribe();
      preference.removeEventListener("change", settle);
      node.textContent = finalValue;
    };
  }, [isInView, value, decimals, motionValue, springValue]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{prefix}{value.toFixed(decimals)}{suffix}</span>
      <span aria-hidden="true">{prefix}<span ref={digits}>{value.toFixed(decimals)}</span><sup>{suffix}</sup></span>
    </span>
  );
}
