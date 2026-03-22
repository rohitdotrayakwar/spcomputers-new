"use client";

import { Shield, Zap, Users, Clock, Award, Headphones } from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Multi-layered security architecture protecting your critical business assets around the clock.",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description:
      "Streamlined project execution with minimal disruption to your ongoing operations.",
  },
  {
    icon: Users,
    title: "Certified Engineers",
    description:
      "A team of certified professionals with deep expertise across IT and ELV domains.",
  },
  {
    icon: Clock,
    title: "24/7 Monitoring",
    description:
      "Continuous system monitoring and alert management for uninterrupted business continuity.",
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description:
      "ISO-aligned processes ensuring every installation meets the highest industry benchmarks.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Responsive technical support with guaranteed SLAs and priority issue resolution.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-[#666] mb-4">
              Why Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Built on Trust & Expertise
            </h2>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={i * 0.15}>
                <div className="group flex gap-5 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 cursor-default">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl border border-border text-[#666] group-hover:border-black group-hover:text-black transition-all duration-300">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-[#666] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
