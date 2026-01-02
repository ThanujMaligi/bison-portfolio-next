"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SceneAbout() {
  const items = [
    {
      title: "Workflow Architecture",
      text: "Expert at building complex, multi-step n8n, Make.com, and custom Python/Node.js pipelines to automate enterprise sales, marketing, and document processes.",
    },
    {
      title: "AI & RAG Orchestration",
      text: "Orchestrating OpenAI API, Anthropic Claude, and Google Gemini models with Pinecone/pgvector stores for Retrieval-Augmented Generation (RAG) agent deployments.",
    },
    {
      title: "Full-Stack Foundations",
      text: "Engineering scalable server architectures with Node.js, Express, FastAPI, and MySQL alongside high-performance Next.js interface components.",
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
        Stop 02 // Professional Profile
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mb-8"
      >
        Workflow Architect & AI Engineer
      </motion.h2>

      {/* Staggered Grid of Info cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left mt-2">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: 0.3 + idx * 0.15,
            }}
            className="p-6 rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md flex flex-col gap-3"
          >
            <h3 className="font-heading font-bold text-base tracking-wide text-white">
              {item.title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
