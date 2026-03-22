"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Phone support is available from 9am to 8pm.",
    detail: "+91 6354170064",
    link: "tel:+916354170064",
    animation: {
      rotate: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.5, repeat: Infinity, repeatDelay: 2 }
    }
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "For general inquiries and technical questions.",
    detail: "spcomputers.dhd@gmail.com",
    link: "mailto:spcomputers.dhd@gmail.com",
    animation: {
      y: [0, -8, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Apmc Building, Raliyati Rd, Dahod, Gujarat.",
    detail: "View on Google Maps",
    link: "https://maps.app.goo.gl/YourGoogleMapsLinkHere", // User can update exact link
    animation: {
      scale: [1, 1.2, 1],
      transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
    }
  }
];

export default function ContactCards() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactDetails.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="group relative bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center h-full hover:-translate-y-2 overflow-hidden">
                  {/* Background Accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 transition-all duration-500 group-hover:bg-sky-100 rounded-bl-full -mr-16 -mt-16" />
                  
                  {/* Icon Container with Motion */}
                  <div className="relative w-20 h-20 mb-8 flex items-center justify-center rounded-2xl bg-sky-50 text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-sm">
                    <motion.div
                      animate={item.animation}
                    >
                      <Icon size={32} strokeWidth={1.5} />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-gray-500 leading-relaxed mb-8 px-4">
                    {item.description}
                  </p>

                  <div className="mt-auto">
                    <a 
                      href={item.link}
                      target={item.title === "Visit Us" ? "_blank" : "_self"}
                      rel={item.title === "Visit Us" ? "noopener noreferrer" : ""}
                      className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 hover:text-sky-700 transition-colors group/link"
                    >
                      {item.detail}
                      <ExternalLink size={14} className="opacity-0 group-hover/link:opacity-100 transition-all -translate-x-2 group-hover/link:translate-x-0" />
                    </a>
                  </div>

                  {/* Bottom decorative bar */}
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-sky-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
