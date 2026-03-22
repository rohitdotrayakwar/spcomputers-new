"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Background grid fades in as user scrolls down the first 40% of the container
  const bgOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  
  // Text color changes from black to white to maintain readability over images
  const textColor = useTransform(scrollYProgress, [0, 0.4], ["#111111", "#ffffff"]);
  
  // Slight scale down for the text as images reveal
  const textScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.85]);

  return (
    <section ref={containerRef} id="hero" className="relative h-[250vh] bg-white">
      {/* Sticky container holds the viewport design */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Background Layer: 4 Images in a grid that fade in */}
        <motion.div 
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full p-2 md:p-4 grid grid-cols-2 grid-rows-2 gap-2 md:gap-4 bg-black pointer-events-none"
        >
          <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden">
            <img src="/imagery/hero-1.png" alt="Data Center" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          </div>
          <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden">
            <img src="/imagery/hero-2.png" alt="Networking" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          </div>
          <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden">
            <img src="/imagery/project-1.png" alt="Infrastructure" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          </div>
          <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden">
            <img src="/imagery/project-2.png" alt="Retail IT" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          </div>
          
          {/* Subtle gradient overlay to ensure text contrast */}
          <div className="absolute inset-0 bg-black/40 xl:bg-black/20" />
        </motion.div>

        {/* Foreground Layer: Minimalist Logo Text */}
        <motion.div 
          style={{ color: textColor, scale: textScale }}
          className="relative z-10 flex flex-col items-center justify-center w-full px-4"
        >
          <div className="flex items-center text-[12vw] md:text-[8vw] font-extralight tracking-tight leading-none select-none">
            {/* Red Circle Accent with Yellow Glow */}
            <div className="relative inline-flex items-center justify-center w-[1em] h-[1em] rounded-full border-[0.04em] border-sky-500 text-sky-500 mr-[0.2em] shadow-[0_0_15px_rgba(234,179,8,0.4)] md:shadow-[0_0_25px_rgba(234,179,8,0.4)]">
              <span className="absolute font-light z-10">S</span>
              {/* Inner yellow subtle ring */}
              <div className="absolute inset-0 rounded-full border-[0.02em] border-yellow-400 opacity-50 scale-90" />
            </div>
            
            <span className="font-light mr-[0.2em] uppercase">P</span>
            
            <div className="flex items-end relative">
              <span className="font-extralight tracking-wide uppercase text-[8vw] md:text-[6vw]">Computers</span>
              <sup className="text-sm md:text-xl ml-2 mb-[4vw] md:mb-[3vw] text-gray-400 font-medium">TM</sup>
              
              {/* Yellow decorative dash */}
              <div className="absolute -bottom-[0.5vw] md:-bottom-[1vw] left-[10%] w-[15%] h-[0.5vw] md:h-[0.3vw] bg-yellow-400" />
              <div className="absolute -bottom-[0.5vw] md:-bottom-[1vw] left-[27%] w-[5%] h-[0.5vw] md:h-[0.3vw] bg-yellow-400" />
            </div>
          </div>
        </motion.div>
        
        {/* Scroll Down Indicator */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-[10px] md:text-xs tracking-[0.3em] uppercase text-gray-400 font-medium"
        >
          <span>Scroll</span>
          <div className="w-[1px] h-12 md:h-16 bg-gray-200 mt-4 overflow-hidden relative">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-sky-500 to-yellow-400"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
