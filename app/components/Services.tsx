"use client";

import {
  Monitor,
  Network,
  Camera,
  Fingerprint,
  Flame,
  Volume2,
  Layers,
  Wrench,
} from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Monitor,
    title: "IT Solutions",
    description:
      "End-to-end IT infrastructure design, deployment, and management tailored for modern enterprises.",
  },
  {
    icon: Network,
    title: "Network Installation",
    description:
      "High-performance structured cabling and wireless networks built for reliability and speed.",
  },
  {
    icon: Camera,
    title: "CCTV Surveillance",
    description:
      "Advanced surveillance systems with AI-powered analytics, remote monitoring, and 24/7 recording.",
  },
  {
    icon: Fingerprint,
    title: "Access Control",
    description:
      "Biometric, card-based, and smart access control solutions for secure facility management.",
  },
  {
    icon: Flame,
    title: "Fire Alarm Systems",
    description:
      "Intelligent fire detection and alarm systems compliant with international safety standards.",
  },
  {
    icon: Volume2,
    title: "Public Address Systems",
    description:
      "Crystal-clear PA and audio distribution systems for commercial and industrial spaces.",
  },
  {
    icon: Layers,
    title: "ELV Integration",
    description:
      "Unified extra-low voltage systems integration — BMS, AV, security, and communication in one ecosystem.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description:
      "Proactive maintenance plans and rapid-response technical support to minimize downtime.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-[#666] mb-4">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Services We Deliver
            </h2>
          </div>
        </Reveal>

        {/* Service cards — staggered by index × 0.15s */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 0.15}>
                <div className="group relative p-8 rounded-2xl border border-border bg-white hover:border-black/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default h-full">
                  <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-gray-100 text-[#666] group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#666] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
