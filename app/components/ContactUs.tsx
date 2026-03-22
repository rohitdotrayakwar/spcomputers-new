"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    // Reset after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact-us"
      className="py-24 bg-[#111111] text-white border-t border-[#333]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-[#888] mb-4">
              Ready to Start?
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Let&apos;s Build Your <br className="hidden md:block" />
              Infrastructure Together.
            </h2>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-lg text-[#888] max-w-xl mx-auto mb-10 leading-relaxed">
              From consultation to deployment, we engineer secure, scalable
              solutions that drive business growth. Get in touch with our team
              today.
            </p>
          </Reveal>

          {/* Redundant CTA buttons removed as they are now handled by ContactCards.tsx */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Reveal delay={0.6} className="h-full">
            <div className="bg-[#1a1a1a] p-8 md:p-10 rounded-3xl border border-[#333] shadow-2xl h-full">
              <h3 className="text-2xl font-bold mb-8 text-white">Send us a Message</h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#888] mb-2">Full Name*</label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all duration-300"
                      placeholder="John Doe"
                      disabled={isSubmitting || submitted}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#888] mb-2">Phone*</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all duration-300"
                      placeholder="+91 XXXXX XXXXX"
                      disabled={isSubmitting || submitted}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#888] mb-2">Email*</label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all duration-300"
                      placeholder="john@example.com"
                      disabled={isSubmitting || submitted}
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#888] mb-2">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all duration-300"
                      placeholder="How can we help?"
                      disabled={isSubmitting || submitted}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[#888] mb-2">Description</label>
                  <textarea
                    id="description"
                    rows={4}
                    className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or inquiry..."
                    disabled={isSubmitting || submitted}
                  ></textarea>
                </div>

                 <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className={`w-full py-4 font-bold rounded-xl transition-all duration-300 transform shadow-lg ${
                    submitted 
                      ? "bg-green-600 text-white" 
                      : "bg-sky-500 text-white hover:bg-sky-600 hover:scale-[1.02] active:scale-[0.98] shadow-sky-500/20"
                  } ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? "Sending..." : submitted ? "Message Sent!" : "Submit Inquiry"}
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.75} className="h-full">
            <div className="w-full h-full min-h-[450px] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-[#333]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.1998608507247!2d74.26532647530814!3d22.832094079307733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39611dad32ef1ec7%3A0x5259f93d30000000!2sSP%20Computers!5e0!3m2!1sen!2sin!4v1773986492556!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
