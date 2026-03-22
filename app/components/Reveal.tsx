"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Reveal — Reusable scroll-triggered animation wrapper.
 *
 * Slides content in from the left with a subtle fade,
 * matching an Apple / Stripe / Vercel motion language.
 *
 * @param children  — Content to animate
 * @param delay     — Extra delay in seconds (useful for staggering siblings)
 * @param width     — Container width behaviour ("fit" or "full")
 * @param className — Optional extra Tailwind classes
 * @param slower    — Slightly slower duration (ideal for images)
 */

interface RevealProps {
  children: ReactNode;
  delay?: number;
  width?: "fit" | "full";
  className?: string;
  slower?: boolean;
}

export default function Reveal({
  children,
  delay = 0,
  width = "full",
  className = "",
  slower = false,
}: RevealProps) {
  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: slower ? 0.9 : 0.7,
        ease: "easeOut",
        delay,
      }}
      className={`${width === "full" ? "w-full" : "w-fit"} ${className}`}
    >
      {children}
    </motion.div>
  );
}
