"use client";

import React from "react";
import Tilt from "../ui/Tilt";
import { Cpu, Server, Database, Cloud } from "lucide-react";

interface TechItem {
  name: string;
  glowColor: string;
  delayClass: string;
}

interface CategoryProps {
  title: string;
  icon: React.ReactNode;
  items: TechItem[];
}

function TechCategory({ title, icon, items }: CategoryProps) {
  return (
    <div className="flex flex-col gap-6 bg-white/3 border border-white/8 backdrop-blur-md p-6 md:p-8 rounded-3xl">
      <div className="flex items-center gap-3 border-b border-white/5 pb-4">
        <div className="text-gray-400">{icon}</div>
        <h3 className="font-heading font-bold text-base tracking-wide text-white">
          {title}
        </h3>
      </div>
      
      {/* Floating Glowing Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <Tilt key={item.name}>
            <div
              className={`p-4 rounded-xl bg-black/40 border border-white/8 flex items-center justify-center text-center transition-all duration-300 hover:border-white/20 select-none group relative overflow-hidden`}
              style={{
                animation: `float-slow-y 6s infinite ease-in-out`,
                animationDelay: item.delayClass,
              }}
            >
              {/* Internal glowing backing */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-md pointer-events-none"
                style={{ backgroundColor: item.glowColor }}
              />
              <span className="text-xs font-semibold tracking-wider text-gray-300 group-hover:text-white group-hover:scale-105 transition-all">
                {item.name}
              </span>
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  );
}

export default function TechSection() {
  const categories = [
    {
      title: "Automation Platforms",
      icon: <Server className="w-5 h-5" />,
      items: [
        { name: "n8n (Self-hosted)", glowColor: "#ff6c37", delayClass: "0.2s" },
        { name: "n8n Cloud", glowColor: "#ff8c57", delayClass: "0.4s" },
        { name: "Make.com", glowColor: "#a855f7", delayClass: "0.6s" },
        { name: "Zapier", glowColor: "#ff4f00", delayClass: "0.8s" },
        { name: "Activepieces", glowColor: "#e11d48", delayClass: "0.1s" },
      ],
    },
    {
      title: "AI & ML Orchestration",
      icon: <Cpu className="w-5 h-5" />,
      items: [
        { name: "OpenAI API", glowColor: "#10b981", delayClass: "0.3s" },
        { name: "Claude API", glowColor: "#f97316", delayClass: "0.5s" },
        { name: "Google Gemini", glowColor: "#3b82f6", delayClass: "0.7s" },
        { name: "PyTorch", glowColor: "#ee4c2c", delayClass: "0.9s" },
        { name: "OpenCV", glowColor: "#5c3ee6", delayClass: "0.2s" },
        { name: "YOLOv8/v11", glowColor: "#06b6d4", delayClass: "0.4s" },
      ],
    },
    {
      title: "Backend & Cloud",
      icon: <Database className="w-5 h-5" />,
      items: [
        { name: "Node.js", glowColor: "#339933", delayClass: "0.5s" },
        { name: "Python", glowColor: "#ffd43b", delayClass: "0.7s" },
        { name: "PostgreSQL", glowColor: "#336791", delayClass: "0.9s" },
        { name: "MongoDB", glowColor: "#47a248", delayClass: "0.1s" },
        { name: "Pinecone DB", glowColor: "#4f46e5", delayClass: "0.3s" },
        { name: "AWS (EC2/S3)", glowColor: "#ff9900", delayClass: "0.5s" },
      ],
    },
    {
      title: "Business Integrations",
      icon: <Cloud className="w-5 h-5" />,
      items: [
        { name: "HubSpot", glowColor: "#ff7a59", delayClass: "0.6s" },
        { name: "Salesforce", glowColor: "#00a1e0", delayClass: "0.8s" },
        { name: "Stripe", glowColor: "#635bff", delayClass: "0.1s" },
        { name: "Airtable", glowColor: "#20c997", delayClass: "0.3s" },
        { name: "Slack API", glowColor: "#4a154b", delayClass: "0.5s" },
        { name: "Google Workspace", glowColor: "#4285f4", delayClass: "0.7s" },
      ],
    },
  ];

  return (
    <section id="design" className="py-24 border-t border-white/5">
      {/* Floating Keyframe injection */}
      <style jsx global>{`
        @keyframes float-slow-y {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono tracking-widest text-gray-500 uppercase">
            03 // Tech Foundation
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
          {categories.map((cat, idx) => (
            <TechCategory
              key={idx}
              title={cat.title}
              icon={cat.icon}
              items={cat.items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
