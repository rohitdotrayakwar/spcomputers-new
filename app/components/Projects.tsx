"use client";

import Reveal from "./Reveal";

const projects = [
  {
    title: "Corporate HQ Security Overhaul",
    category: "CCTV & Access Control",
    description:
      "Full-scale surveillance and biometric access deployment across a 12-floor corporate tower.",
    image: "/imagery/project-1.png"
  },
  {
    title: "Hospital IT Infrastructure",
    category: "Networking & IT",
    description:
      "End-to-end IT backbone with 500+ nodes, redundant connectivity, and HIPAA-compliant storage.",
    image: "/imagery/project-2.png"
  },
  {
    title: "Smart Campus Deployment",
    category: "ELV Integration",
    description:
      "Integrated PA, CCTV, fire alarm, and BMS systems across a university campus.",
    image: "/imagery/project-3.png"
  },
  {
    title: "Retail Chain Connectivity",
    category: "Network Installation",
    description:
      "Multi-site networking solution connecting 40+ retail outlets with centralized monitoring.",
    image: "/imagery/industry-2.png"
  },
  {
    title: "Government Data Center",
    category: "IT Solutions",
    description:
      "Tier-3 compliant data center infrastructure with advanced cooling and power management.",
    image: "/imagery/hero-1.png"
  },
  {
    title: "Industrial Fire Safety",
    category: "Fire Alarm Systems",
    description:
      "Comprehensive fire detection and suppression system for a 200,000 sq ft manufacturing plant.",
    image: "/imagery/project-4.png"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-[#666] mb-4">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured Projects
            </h2>
          </div>
        </Reveal>

        {/* Project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.15}>
              <div className="group relative aspect-[4/3] rounded-2xl bg-black overflow-hidden cursor-pointer">
                {/* Background Image */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                />

                {/* Always-on gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#999] group-hover:text-white/80 mb-1 transition-colors duration-500">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-semibold text-white/90 group-hover:text-white mb-2 transition-colors duration-500">
                    {project.title}
                  </h3>
                  
                  {/* Expanding description wrapper */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="text-sm text-white/70 leading-relaxed pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {project.description}
                      </p>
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
