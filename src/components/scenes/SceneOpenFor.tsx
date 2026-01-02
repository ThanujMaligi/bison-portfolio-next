"use client";

import React from "react";
import { motion } from "framer-motion";
import Tilt from "../ui/Tilt";
import { Cpu, Server, ShieldCheck } from "lucide-react";

export default function SceneOpenFor() {
  const cards = [
    {
      icon: <Server className="w-5 h-5" />,
      title: "n8n Orchestration",
      desc: "Self-hosted n8n and Make.com integrations, error routers, Slack hooks, and secure AWS EC2 container gateways.",
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Machine Learning",
      desc: "Computer Vision with YOLOv8/v11 models, satellite multi-spectral cloud forecasts using DDPM diffusion models.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Full-Stack Security",
      desc: "JWT placement engines, MySQL tables, REST APIs, OAuth 2.0 gates, and HIPAA/GDPR data compliance pipelines.",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto h-full text-white relative z-10 px-4">
      <motion.span
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase mb-4 text-white"
      >
        Stop 03 // Core Capabilities
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mb-8"
      >
        What We Orchestrate
      </motion.h2>

      {/* Grid of 3D Tilt Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left mt-2">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: 0.3 + idx * 0.15,
            }}
            className="h-full"
          >
            <Tilt className="h-full">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md flex flex-col gap-4 h-full hover:border-white/20 transition-colors duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  {card.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading font-bold text-base tracking-wide text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
