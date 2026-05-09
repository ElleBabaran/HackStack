"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Database, Globe, Lightbulb, PencilRuler, Search, ShieldAlert, Cpu } from "lucide-react";

const agents = [
  { id: "orchestrator", label: "Orchestrator", icon: <BrainCircuit />, x: 50, y: 50, color: "text-primary" },
  { id: "research", label: "Research Agent", icon: <Search />, x: 20, y: 30, color: "text-secondary" },
  { id: "product", label: "Product Strategist", icon: <Lightbulb />, x: 80, y: 30, color: "text-yellow-400" },
  { id: "architecture", label: "Architecture Agent", icon: <Database />, x: 20, y: 70, color: "text-accent" },
  { id: "ui", label: "UI/UX Critic", icon: <PencilRuler />, x: 80, y: 70, color: "text-pink-500" },
];

export default function AgentMatrix() {
  return (
    <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center p-8">
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <Globe className="w-96 h-96 animate-pulse text-primary" />
      </div>

      <div className="relative w-full max-w-4xl aspect-video rounded-2xl glass-panel-accent overflow-hidden border border-white/10 p-4">
        {/* Connection Lines (Simulated SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            d="M 20% 30% Q 50% 10% 50% 50%"
            stroke="white" strokeWidth="2" fill="none" className="text-secondary"
          />
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
            d="M 50% 50% Q 80% 50% 80% 30%"
            stroke="white" strokeWidth="2" fill="none" className="text-primary"
          />
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse" }}
            d="M 20% 70% Q 50% 80% 50% 50%"
            stroke="white" strokeWidth="2" fill="none" className="text-accent"
          />
        </svg>

        {agents.map((agent) => (
          <motion.div
            key={agent.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: Math.random() * 0.5 }}
            className={`absolute flex flex-col items-center justify-center gap-2 -translate-x-1/2 -translate-y-1/2`}
            style={{ left: `${agent.x}%`, top: `${agent.y}%` }}
          >
            <div className={`w-16 h-16 rounded-full glass-panel flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)] relative z-10 ${agent.color}`}>
              {React.cloneElement(agent.icon as React.ReactElement, { className: "w-8 h-8" })}
              
              {/* Pulse effect */}
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-white/20 -z-10"
              />
            </div>
            <span className="text-sm font-medium bg-black/50 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
              {agent.label}
            </span>
          </motion.div>
        ))}

        {/* Live Status overlay */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="glass-panel p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
              <p className="text-sm">Orchestrator resolving dependency conflict...</p>
            </div>
            <p className="text-xs text-white/50 font-mono">Tokens/sec: 142.5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
