"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  step: number;
  totalSteps: number;
  onNext: (teamName: string) => void;
}

export default function OnboardTeam({ step, totalSteps, onNext }: Props) {
  const [teamName, setTeamName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;
    onNext(teamName.trim());
  };

  return (
    <div className="h-screen w-full flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full max-w-lg"
      >
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-12">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`step-dot ${i < step ? "active" : ""}`} />
          ))}
          <span className="label ml-2">{step} / {totalSteps}</span>
        </div>

        {/* Content */}
        <div className="mb-2">
          <span className="label-accent">Getting started</span>
        </div>
        <h2
          className="text-3xl font-bold mb-2 tracking-tight"
          style={{ letterSpacing: "-0.03em" }}
        >
          What's your team called?
        </h2>
        <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>
          Give your team a name. This will be used across all your sessions.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            autoFocus
            className="input-underline w-full mb-10"
            placeholder="e.g. ByteForce, NullPointers..."
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            maxLength={40}
          />

          <div className="flex items-center justify-between">
            <span className="label" style={{ color: "var(--border)" }}>
              {teamName.length}/40
            </span>
            <button
              type="submit"
              className="btn-primary"
              disabled={!teamName.trim()}
            >
              Next →
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
