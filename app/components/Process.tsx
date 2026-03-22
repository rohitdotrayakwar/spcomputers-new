"use client";

import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Consult",
    description:
      "We listen, assess your environment, and identify challenges.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Architect a tailored solution with detailed specifications.",
  },
  {
    number: "03",
    title: "Install",
    description:
      "Deploy infrastructure with precision and zero operational disruption.",
  },
  {
    number: "04",
    title: "Integrate",
    description:
      "Unify all systems into a seamless, interoperable ecosystem.",
  },
  {
    number: "05",
    title: "Support",
    description:
      "Ongoing maintenance, monitoring, and rapid issue resolution.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-24 bg-[#FAFAFA] border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-[#666] mb-4">
              Our Process
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              How We Work
            </h2>
          </div>
        </Reveal>

        {/* Timeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.15}>
              <div className="group relative flex flex-col items-center text-center p-6">
                {/* Connector line */}
                {i > 0 && (
                  <div className="hidden md:block absolute top-10 -left-1/2 w-full h-px bg-border z-0" />
                )}

                {/* Step circle */}
                <div className="relative z-10 w-16 h-16 rounded-full border-2 border-border bg-white flex items-center justify-center text-lg font-bold text-[#999] group-hover:border-black group-hover:text-black transition-all duration-300 mb-5">
                  {step.number}
                </div>

                <h3 className="text-base font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[#666] leading-relaxed max-w-[180px]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
