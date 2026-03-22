"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const statusMessages = [
  "Initializing Systems...",
  "Loading Premium Services...",
  "Optimizing Experience...",
  "Securing Environment...",
  "Ready to Launch",
];

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    // Disable scrolling when loading
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Auto-advance status messages
    const statusInterval = setInterval(() => {
      setStatusIndex((prev) => (prev < statusMessages.length - 1 ? prev + 1 : prev));
    }, 450);

    // Initial load timer
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => {
      clearInterval(statusInterval);
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, [loading]);

  const words = "SP COMPUTER".split("");

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -100,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
        >
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-200/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-100/30 rounded-full blur-[120px]" />

          <div className="relative flex flex-col items-center">
            {/* Welcome Text */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#888] text-xs font-semibold uppercase tracking-[0.5em] mb-4"
            >
              Welcome to
            </motion.p>

            {/* Logo Text with Reveal Animation */}
            <div className="flex mb-12">
              {words.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + index * 0.1,
                    ease: "easeOut",
                  }}
                  className={`text-4xl md:text-6xl font-black tracking-tighter ${
                    char === " " ? "mr-4" : "text-[#111]"
                  }`}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>

            {/* Circular Progress Ring with Logo in Center */}
            <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  className="text-gray-100"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="377"
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 3.2, ease: "linear" }}
                  className="text-sky-500"
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(14, 165, 233, 0.3))",
                  }}
                />
              </svg>
              
              {/* Logo Center */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm bg-white flex items-center justify-center"
              >
                <div className="relative w-16 h-16">
                  <Image 
                    src="/logo.png" 
                    alt="SP Computers Logo" 
                    fill 
                    className="object-contain"
                  />
                </div>
              </motion.div>

              {/* Decorative Pulsing Ring */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border border-sky-500/20"
              />
            </div>

            {/* Status Text Wrapper */}
            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={statusIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs uppercase tracking-[0.4em] font-medium text-sky-500/80"
                >
                  {statusMessages[statusIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Background Overlay with Texture */}
          <div className="absolute inset-0 opacity-[0.4] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
