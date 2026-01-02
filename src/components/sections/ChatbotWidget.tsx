"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Minus } from "lucide-react";

interface Message {
  text: string;
  sender: "user" | "bot";
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! 👋 Welcome to bison.automates. Ask me anything about our workflow architectures, n8n automations, tech stack, or request a custom setup!",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = input.trim();
    if (!query) return;

    setMessages((prev) => [...prev, { text: query, sender: "user" }]);
    setInput("");
    setIsTyping(true);

    const systemPrompt = "You are the AI assistant for bison.automates, an expert agency specializing in n8n workflow pipelines, AI Agent RAG, and custom full-stack solutions. Be concise, professional, and focus on capturing leads. Tell them about our services and suggest leaving their email address.";
    const knowledgeBase = `bison.automates Details:
Services: n8n Workflow Automation, AI agents & RAG orchestration, API integrations (QuickBooks, HubSpot, Stripe), full-stack development.
Technical Skills: n8n, Make, Python, Node.js, PyTorch, YOLOv8/v11, PostgreSQL, MongoDB, AWS.
Owner: Thanuj Kumar Maligi
Contact email: maligithanuj@gmail.com`;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          system_prompt: systemPrompt,
          knowledge_base: knowledgeBase,
        }),
      });

      setIsTyping(false);

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [...prev, { text: data.reply, sender: "bot" }]);
      } else {
        const reply = getOfflineBisonReply(query);
        setMessages((prev) => [...prev, { text: reply, sender: "bot" }]);
      }
    } catch (error) {
      console.log("Local backend server offline. Using client simulation.");
      setIsTyping(false);
      const reply = getOfflineBisonReply(query);
      setMessages((prev) => [...prev, { text: reply, sender: "bot" }]);
    }
  };

  const getOfflineBisonReply = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes("price") || q.includes("cost") || q.includes("pricing") || q.includes("charge")) {
      return "Every automation workflow is customized for your specific business stack. Contact Thanuj directly at maligithanuj@gmail.com or use the form below to get a custom proposal!";
    }
    if (q.includes("service") || q.includes("offer") || q.includes("what do you do") || q.includes("overview")) {
      return "We build enterprise-grade n8n pipelines, AI agents (RAG customer support), and full-stack API connections (HubSpot, Stripe, Xero, etc.).";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
      return "You can reach Thanuj directly at maligithanuj@gmail.com. Leave your email address here and we will reach out!";
    }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! How can I assist you with n8n and AI integration workflows today?";
    }
    if (q.includes("stack") || q.includes("tech") || q.includes("build")) {
      return "We utilize n8n, Make.com, PyTorch, Node.js, Python, PostgreSQL, and AWS to orchestrate high-security business pipelines.";
    }
    return "Thank you! I'm operating in offline simulated mode. Please submit your inquiry through the contact form, and Thanuj will get back to you!";
  };

  return (
    <div className="fixed bottom-9 right-9 z-[9999] flex flex-col items-end">
      {/* Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-15 h-15 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-108 active:scale-95 transition-transform duration-300 cursor-pointer"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat Window (Positioned using inline styling to bypass Tailwind arbitrary class compilation bugs) */}
      {isOpen && (
        <div 
          className="absolute right-0 w-[340px] md:w-[380px] h-[480px] md:h-[520px] bg-[#0b0e14] border border-white/8 rounded-2xl shadow-3xl flex flex-col overflow-hidden animate-slide-up origin-bottom-right"
          style={{ bottom: "4.75rem" }}
        >
          {/* Header */}
          <div className="bg-white text-black px-5 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm select-none">
                B
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm tracking-wide">bison.automates</h4>
                <p className="text-[10px] opacity-75">Typically replies instantly</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-black hover:opacity-70 p-1 cursor-pointer">
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 bg-[#05070a]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[82%] flex flex-col ${
                  msg.sender === "user" ? "self-end" : "self-start"
                }`}
              >
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-white text-black rounded-br-none font-medium"
                      : "bg-[#0b0e14] text-white border border-white/8 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="max-w-[82%] self-start">
                <div className="px-4 py-3 rounded-2xl bg-[#0b0e14] text-white border border-white/8 rounded-bl-none flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/8 bg-[#0b0e14]">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about automations, AI agents, or pricing..."
                className="flex-1 bg-black border border-white/8 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-white transition-colors"
                autoComplete="off"
              />
              <button
                type="submit"
                className="bg-white text-black p-2 rounded-lg flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[9px] text-gray-500 text-center mt-2 tracking-wider">
              Powered by bison.automates
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
