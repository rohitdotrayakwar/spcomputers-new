"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Youtube, Facebook, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        scrolled 
          ? "py-4 shadow-sm border-b border-gray-100 bg-white/80 backdrop-blur-md" 
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group transition-all duration-500">
          <div className="relative w-10 h-10 overflow-hidden rounded-full shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
            <Image
              src="/logo.png"
              alt="SP Computers Logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-bold tracking-tighter text-[#111]">
              SP <span className="text-sky-500">COMPUTERS</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] font-medium text-gray-400 uppercase">
              Premium IT Solutions
            </span>
          </div>
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-[13px] tracking-wide text-gray-600 uppercase font-medium">
          {["Home", "Projects", "About", "Products", "Services", "Contact Us"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : item === "Products" ? "/#products" : `/#${item.toLowerCase().replace(" ", "-")}`}
              className="relative group transition-colors hover:text-sky-500 px-2 py-1"
            >
              <span className="relative z-10">{item}</span>
              {/* Yellow glow background on hover */}
              <span className="absolute inset-0 bg-yellow-400/10 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-[2px]" />
              {/* Optional minimal underline on hover */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-sky-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Right Social Icons */}
        <div className="hidden md:flex items-center gap-5 text-gray-500">
          <a 
            href="https://instagram.com/spcomputersdhd?igsh=ZHRvbmZ6bGhqb2dl" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-sky-500 relative group transition-colors"
          >
            <Instagram strokeWidth={1.5} className="w-4 h-4 relative z-10" />
            <span className="absolute inset-0 scale-150 bg-yellow-400/20 blur-[4px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="#" className="hover:text-sky-500 relative group transition-colors">
            <Youtube strokeWidth={1.5} className="w-5 h-5 relative z-10" />
            <span className="absolute inset-0 scale-150 bg-yellow-400/20 blur-[4px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="#" className="hover:text-sky-500 relative group transition-colors">
            <Facebook strokeWidth={1.5} className="w-4 h-4 relative z-10" />
            <span className="absolute inset-0 scale-150 bg-yellow-400/20 blur-[4px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
        
        {/* Mobile Menu Icon */}
        <div 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer hover:bg-yellow-50 p-2 rounded-md transition-colors z-50 relative"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-black" />
          ) : (
            <>
              <div className="w-6 h-px bg-black" />
              <div className="w-6 h-px bg-black" />
              <div className="w-4 h-px bg-sky-500 ml-auto" />
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[100%] left-0 w-full bg-white border-b border-gray-100 shadow-lg md:hidden z-40"
          >
            <div className="flex flex-col py-4 px-6 gap-4">
              {["Home", "Projects", "About", "Products", "Services", "Contact Us"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : item === "Products" ? "/#products" : `/#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-gray-800 hover:text-sky-500 transition-colors uppercase py-2 border-b border-gray-50 last:border-0"
                >
                  {item}
                </Link>
              ))}
              <div className="flex items-center gap-4 mt-2">
                <a href="https://instagram.com/spcomputersdhd?igsh=ZHRvbmZ6bGhqb2dl" className="text-gray-500 hover:text-sky-500">
                  <Instagram strokeWidth={1.5} className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-500 hover:text-sky-500">
                  <Youtube strokeWidth={1.5} className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-500 hover:text-sky-500">
                  <Facebook strokeWidth={1.5} className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
