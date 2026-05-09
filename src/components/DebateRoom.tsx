"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Zap, Clock, ThumbsUp, XCircle, Play } from "lucide-react";

export default function DebateRoom() {
  const [messages, setMessages] = useState<{ id: number; agent: string; text: string; role: 'pro' | 'con' | 'orchestrator' }[]>([]);
  
  useEffect(() => {
    const sequence = [
      { id: 1, agent: "Product Strategist", text: "We need an AI Voice interface for the mental wellness coach. It's much more empathetic and will wow the judges.", role: 'pro' as const },
      { id: 2, agent: "Deadline Planner", text: "Voice APIs have high latency. We only have 4 hours left. That puts the core demo at a 75% risk of failure.", role: 'con' as const },
      { id: 3, agent: "Architecture Agent", text: "I agree with Deadline. Adding WebSockets now introduces breaking changes to the current REST flow.", role: 'con' as const },
      { id: 4, agent: "Orchestrator", text: "DECISION: Cut voice feature. Pivot to streaming text with a typing effect. Stable demo takes priority. Architecture, reroute the frontend.", role: 'orchestrator' as const },
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < sequence.length) {
        setMessages((prev) => [...prev, sequence[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Zap className="text-yellow-400" />
            Active Debate: Feature Cut
          </h3>
          <p className="text-sm text-white/50">Resolving scope dispute for MVP stability</p>
        </div>
        <div className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full flex items-center gap-2 text-sm font-medium animate-pulse">
          <Clock className="w-4 h-4" />
          Critical Decision Pending
        </div>
      </div>

      <div className="flex-1 glass-panel rounded-2xl overflow-hidden flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex w-full ${msg.role === 'con' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'orchestrator' 
                    ? 'bg-primary/20 border border-primary/50 w-full mt-4' 
                    : msg.role === 'pro' 
                      ? 'bg-white/10 border border-white/20' 
                      : 'bg-red-500/10 border border-red-500/20'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      msg.role === 'orchestrator' ? 'text-primary' : msg.role === 'pro' ? 'text-blue-400' : 'text-red-400'
                    }`}>
                      {msg.agent}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  
                  {msg.role === 'orchestrator' && (
                    <div className="mt-4 flex gap-3">
                      <button className="flex-1 bg-primary/30 hover:bg-primary/50 text-white px-4 py-2 rounded-lg text-sm transition-colors border border-primary/50 flex justify-center items-center gap-2">
                        <ThumbsUp className="w-4 h-4" /> Approve Pivot
                      </button>
                      <button className="flex-1 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-sm transition-colors border border-white/10 flex justify-center items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-400" /> Overrule
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
