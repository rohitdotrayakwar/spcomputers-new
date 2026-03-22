"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const dynamicWords = ["Technology!", "Space!", "Future!", "You!"];

export default function SketchSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % dynamicWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  
  // -- SCROLL PARALLAX SETUP --
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax effects: Background is almost static, content moves quickly
  const yBg = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["40%", "-60%"]);
  
  // Smoothly disappear the text as we scroll down before the next section covers it
  const opacityText = useTransform(scrollYProgress, [0.1, 0.6], [1, 0]);

  // -- MOUSE PARALLAX SETUP --
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Background shifts opposite to mouse direction
  const bgMouseX = useTransform(smoothX, [-1, 1], ["1.5%", "-1.5%"]);
  const bgMouseY = useTransform(smoothY, [-1, 1], ["1.5%", "-1.5%"]);

  // Text shifts with mouse direction
  const textMouseX = useTransform(smoothX, [-1, 1], ["-15px", "15px"]);
  const textMouseY = useTransform(smoothY, [-1, 1], ["-15px", "15px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize to [-1, 1]
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    // Reset to center smoothly
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-40 md:py-64 bg-white flex flex-col items-center justify-center border-b border-border"
    >
      {/* Sketch Background Image */}
      <div className="absolute inset-0 w-full h-full opacity-[0.2] pointer-events-none overflow-hidden">
        <motion.div style={{ x: bgMouseX, y: bgMouseY }} className="w-full h-full">
          <motion.div style={{ y: yBg }} className="w-full h-full origin-center scale-[1.05]">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000" 
              alt="Architectural Sketch" 
              className="w-full h-full object-cover grayscale mix-blend-multiply" 
            />
          </motion.div>
        </motion.div>
        {/* Gradients to fade out the edges smoothly */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pointer-events-none">
        <motion.div style={{ x: textMouseX, y: textMouseY }}>
          <motion.div style={{ y: yText, opacity: opacityText }} className="flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl text-gray-400 font-light tracking-[0.2em] uppercase mb-2">
              What we provide is
            </h3>
            <h2 className="text-5xl md:text-8xl font-black text-[#111] tracking-tighter uppercase leading-none">
              SMARTER
            </h2>
            
            <div className="h-16 md:h-24 relative w-full flex justify-center mt-6">
              <AnimatePresence mode="wait">
                <motion.h2 
                  key={wordIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute text-5xl md:text-8xl font-black text-sky-500 tracking-tighter uppercase leading-none drop-shadow-sm"
                >
                  {dynamicWords[wordIndex]} <span className="text-sky-400">!</span>
                </motion.h2>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Overlapping 'Our Portfolio' Header */}
      <div className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 z-20 flex justify-center w-full max-w-4xl px-4 pointer-events-none">
         <div className="relative inline-flex items-center justify-center px-6 md:px-10 py-2 bg-white pointer-events-auto">
            {/* Top Left Bracket */}
            <div className="absolute top-0 left-0 w-4 h-4 md:w-6 md:h-6 border-t-[3px] border-l-[3px] border-yellow-500" />
            
            <h2 className="text-4xl md:text-6xl font-black text-[#6B7280] uppercase tracking-tighter mx-4">
                OUR PORTFOLIO
            </h2>

            {/* Bottom Right Bracket */}
            <div className="absolute bottom-0 right-0 w-4 h-4 md:w-6 md:h-6 border-b-[3px] border-r-[3px] border-yellow-500" />
         </div>
      </div>
    </section>
  );
}
