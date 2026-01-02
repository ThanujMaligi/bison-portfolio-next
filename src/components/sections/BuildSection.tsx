"use client";

import React from "react";
import Tilt from "../ui/Tilt";
import { ArrowUpRight } from "lucide-react";

export default function BuildSection() {
  const opportunities = [
    {
      title: "Startup Collaborations",
      desc: "Architecting custom agentic structures and database routing models for emerging teams.",
    },
    {
      title: "Freelancing Outlines",
      desc: "Delivering complete end-to-end web landing pages and custom chatbots directly to clients.",
    },
    {
      title: "Open Source Contributions",
      desc: "Supporting repository builds for AI tooling, API connectors, and Web Audio mapping nodes.",
    },
    {
      title: "Research Projects",
      desc: "Experimenting with next-generation LLM behaviors, vector search algorithms, and spatial feedback.",
    },
  ];

  return (
    <section id="highlights" className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
            04 // Build With Me
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl">
            Collaboration Channels
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {opportunities.map((opp, idx) => (
            <Tilt key={idx}>
              <div className="p-6 rounded-3xl bg-white/3 border border-white/8 backdrop-blur-md flex justify-between items-start hover:border-white/20 transition-all duration-300 group cursor-pointer">
                <div className="flex flex-col gap-3 max-w-[85%]">
                  <h3 className="font-heading font-bold text-lg text-white">
                    {opp.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    {opp.desc}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-black group-hover:scale-105 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
