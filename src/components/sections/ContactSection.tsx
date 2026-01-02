"use client";

import React, { useState } from "react";
import Magnetic from "../ui/Magnetic";
import { Mail, Clock, Send, FileDown } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", details: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save inquiry to localStorage
    setTimeout(() => {
      const inquiries = JSON.parse(localStorage.getItem("bison_inquiries") || "[]");
      inquiries.push({ ...formData, date: new Date().toISOString() });
      localStorage.setItem("bison_inquiries", JSON.stringify(inquiries));
      
      setIsSubmitting(false);
      setFormData({ name: "", email: "", details: "" });

      // Run confetti blast!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ffffff", "#3b82f6", "#06b6d4"],
      });

      alert("Thank you! Your message has been sent successfully.");
    }, 1000);
  };

  const handleResumeDownload = () => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#ffffff", "#3b82f6"],
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#ffffff", "#06b6d4"],
    });
    alert("Downloading Thanuj's Resume Outline...");
  };

  return (
    <section id="contact" className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
            05 // Get In Touch
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl">
            Establish Connection
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
          {/* Info Details (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <p className="text-gray-400 font-light leading-relaxed">
              Schedule a consultation to audit your current business workflows and discover where AI automation or custom interface designs can optimize your timeline.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-gray-500" />
                <span className="text-xs font-medium tracking-wide">maligithanuj@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-xs font-medium tracking-wide">Mon - Fri, 9am - 6pm EST</span>
              </div>
            </div>

            {/* Resume & Social Links */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Magnetic>
                <button
                  onClick={handleResumeDownload}
                  className="flex items-center gap-2 bg-white text-black font-semibold text-xs tracking-widest uppercase px-6 py-3 rounded-full hover:scale-105 transition-transform cursor-pointer"
                >
                  <FileDown className="w-4 h-4" /> Download Resume
                </button>
              </Magnetic>

              <div className="flex items-center gap-3 ml-2">
                <Magnetic>
                  <a
                    href="https://github.com/ThanujMaligi"
                    target="_blank"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="https://www.linkedin.com/in/thanuj-kumar-maligi-8882b2288/"
                    target="_blank"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Form (7 columns) */}
          <div className="lg:col-span-7 bg-white/3 border border-white/8 backdrop-blur-md p-8 md:p-10 rounded-3xl w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] font-mono tracking-widest uppercase text-gray-500">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="bg-black/40 border border-white/8 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] font-mono tracking-widest uppercase text-gray-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. john@company.com"
                    className="bg-black/40 border border-white/8 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-[10px] font-mono tracking-widest uppercase text-gray-500">
                  Project Details
                </label>
                <textarea
                  id="details"
                  required
                  rows={5}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Describe your business process or what system you need built..."
                  className="bg-black/40 border border-white/8 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              <Magnetic>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-black font-semibold text-xs tracking-widest uppercase py-3.5 px-8 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 cursor-pointer self-start"
                >
                  <Send className="w-4 h-4" /> {isSubmitting ? "Sending..." : "Send Inquiry"}
                </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
