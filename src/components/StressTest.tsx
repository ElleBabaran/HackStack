"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Server, Activity, ArrowRight, ShieldCheck, AlertTriangle } from "lucide-react";

export default function StressTest() {
  const [load, setLoad] = useState(10);
  const [nodes, setNodes] = useState(1);
  const [latency, setLatency] = useState(45);
  
  useEffect(() => {
    let currentLoad = 10;
    const interval = setInterval(() => {
      currentLoad += Math.floor(Math.random() * 500);
      if (currentLoad > 10000) currentLoad = 10; // reset for loop
      setLoad(currentLoad);
      
      // Simulate Auto-scaling
      if (currentLoad > 8000) {
        setNodes(4);
        setLatency(120);
      } else if (currentLoad > 4000) {
        setNodes(3);
        setLatency(85);
      } else if (currentLoad > 1000) {
        setNodes(2);
        setLatency(60);
      } else {
        setNodes(1);
        setLatency(45);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col p-6">
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">Live Architecture Stress Test</h3>
        <p className="text-sm text-white/50">Simulating Azure auto-scaling capabilities under synthetic load</p>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-6">
        {/* Load Generator */}
        <div className="col-span-1 glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
          <Activity className="w-12 h-12 text-red-400 mb-4 animate-pulse" />
          <p className="text-sm text-white/50 uppercase tracking-wider mb-2">Concurrent Users</p>
          <motion.div 
            key={load}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl font-mono font-bold text-white"
          >
            {load.toLocaleString()}
          </motion.div>
        </div>

        {/* Load Balancer -> Nodes */}
        <div className="col-span-2 glass-panel p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              <span className="font-medium">Azure App Services (Auto-scaled)</span>
            </div>
            <div className="flex items-center gap-4 text-sm font-mono">
              <span className={latency > 100 ? "text-yellow-400" : "text-green-400"}>
                Latency: {latency}ms
              </span>
              <span className="text-white/50">Active Nodes: {nodes}</span>
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center gap-4">
            {/* Visualizer for Nodes */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ 
                  opacity: i < nodes ? 1 : 0.2,
                  scale: i < nodes ? 1 : 0.9,
                  borderColor: i < nodes ? "rgba(59, 130, 246, 0.5)" : "rgba(255, 255, 255, 0.1)"
                }}
                className={`w-1/4 aspect-square rounded-xl border flex flex-col items-center justify-center gap-2 transition-all duration-500 ${i < nodes ? 'bg-primary/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'bg-white/5'}`}
              >
                {i < nodes ? (
                  <ShieldCheck className="w-8 h-8 text-primary" />
                ) : (
                  <Server className="w-8 h-8 text-white/20" />
                )}
                <span className="text-xs font-mono text-white/50">Node_{i+1}</span>
              </motion.div>
            ))}
          </div>
          
          {latency > 100 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center gap-3 text-sm text-yellow-200"
            >
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              High latency detected. Orchestrator spawning new Cosmos DB read replica...
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
