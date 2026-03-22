"use client";

import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white text-[#111111] overflow-hidden border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Main Info Column */}
          <div className="space-y-12">
            <div>
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  Experience. Innovation. <br className="hidden md:block" /> Seamless Integration.
                </h2>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="text-lg text-[#666] leading-relaxed mb-6">
                  S P COMPUTERS is a premier provider of IT and networking solutions, 
                  specializing in the installation of Extra Low Voltage (ELV) systems. 
                  We are dedicated to delivering innovative technology solutions that 
                  enhance operational efficiency and ensure a seamless integration of 
                  various systems for businesses across multiple sectors.
                </p>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-[#111]">Satyen M. Panchal</span>
                  <span className="text-sm font-medium text-sky-500 uppercase tracking-widest">Owner</span>
                </div>
              </Reveal>
            </div>

            <div className="space-y-8">
              <Reveal delay={0.3}>
                <h3 className="text-2xl font-bold border-b border-gray-100 pb-4">Our Mission</h3>
                <p className="text-[#666] leading-relaxed italic">
                  "To provide innovative IT, network, and ELV installation solutions that 
                  empower businesses to enhance security, communication, and operational efficiency."
                </p>
              </Reveal>

              <Reveal delay={0.45}>
                <h3 className="text-2xl font-bold border-b border-gray-100 pb-4">Why Choose Us?</h3>
                <p className="text-[#666] leading-relaxed">
                  At S P COMPUTERS, we are committed to excellence and customer satisfaction. 
                  Our skilled technicians bring extensive experience and expertise, 
                  ensuring that your IT and ELV installations are completed to the highest standards. 
                  We work closely with clients to develop customized solutions that align with 
                  their unique operational requirements and goals.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Details / Services Column */}
          <div className="bg-[#f9f9f9] p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm">
            <Reveal slower delay={0.2}>
              <h3 className="text-2xl font-bold mb-8 uppercase tracking-widest text-gray-400 text-sm">Services Offered</h3>
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-sky-500 rounded-full block"></span>
                    IT Solutions
                  </h4>
                  <p className="text-sm text-[#666] leading-relaxed">
                    Comprehensive IT consulting, infrastructure design, and ongoing support tailored to the specific needs of businesses.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-sky-500 rounded-full block"></span>
                    Network Installation
                  </h4>
                  <p className="text-sm text-[#666] leading-relaxed">
                    Professional installation, configuration, and maintenance of secure and reliable wired and wireless networks.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-sky-500 rounded-full block"></span>
                    ELV Systems Installation
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#666]">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-sky-500 rounded-full"></span>
                      CCTV Surveillance
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-sky-500 rounded-full"></span>
                      Access Control
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-sky-500 rounded-full"></span>
                      Fire Alarm Systems
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-sky-500 rounded-full"></span>
                      Public Address Systems
                    </li>
                  </ul>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="text-xl font-bold mb-2">Maintenance & Support</h4>
                  <p className="text-sm text-[#666] italic">
                    Ensuring optimal performance and reliability of all installed systems through expert ongoing support.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
