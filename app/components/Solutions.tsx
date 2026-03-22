"use client";

import Reveal from "./Reveal";

const industries = [
  {
    title: "Corporate Offices",
    description:
      "Integrated IT, networking, and security solutions for enterprise environments.",
    image: "/imagery/industry-1.png"
  },
  {
    title: "Healthcare",
    description:
      "HIPAA-ready infrastructure with surveillance, fire safety, and access control.",
    image: "/imagery/project-2.png"
  },
  {
    title: "Education",
    description:
      "Campus-wide networking, PA systems, and CCTV for safe learning environments.",
    image: "/imagery/project-3.png"
  },
  {
    title: "Retail & Hospitality",
    description:
      "Point-of-sale networking, surveillance analytics, and background audio systems.",
    image: "/imagery/industry-2.png"
  },
  {
    title: "Industrial & Manufacturing",
    description:
      "Rugged infrastructure, industrial CCTV, and fire detection for plant safety.",
    image: "/imagery/project-4.png"
  },
  {
    title: "Government & Public Sector",
    description:
      "Secure, compliant IT deployments with multi-site monitoring and control.",
    image: "/imagery/industry-3.png"
  },
];

export default function Solutions() {
  return (
    <section className="py-24 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-[#666] mb-4">
              Industries
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Solutions by Sector
            </h2>
          </div>
        </Reveal>

        {/* Industry cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <Reveal key={industry.title} delay={i * 0.15}>
              <div className="group relative rounded-2xl border border-border overflow-hidden h-[340px] cursor-pointer bg-black">
                {/* Background Image */}
                <img 
                  src={industry.image} 
                  alt={industry.title} 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-700 pointer-events-none" />
                
                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed font-light">
                    {industry.description}
                  </p>
                  
                  {/* Learn More link fades in and slides up */}
                  <div className="overflow-hidden mt-4">
                    <div className="text-xs font-semibold uppercase tracking-widest text-white flex items-center gap-2 translate-y-[200%] group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      <span>Learn More</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
