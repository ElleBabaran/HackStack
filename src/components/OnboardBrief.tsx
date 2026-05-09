"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export interface HackBrief {
  theme: string;
  stack: string;
  duration: string;
  constraints: string;
}

interface Props {
  step: number;
  totalSteps: number;
  teamName: string;
  onNext: (brief: HackBrief) => void;
  onBack: () => void;
}

const DURATIONS = ["8 hours", "12 hours", "24 hours", "36 hours", "48 hours", "72 hours"];

export default function OnboardBrief({ step, totalSteps, teamName, onNext, onBack }: Props) {
  const [brief, setBrief] = useState<HackBrief>({
    theme: "",
    stack: "",
    duration: "24 hours",
    constraints: "",
  });

  const canProceed = brief.theme.trim() !== "" && brief.stack.trim() !== "";

  const update = (field: keyof HackBrief, value: string) =>
    setBrief((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canProceed) return;
    onNext(brief);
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

        <div className="mb-2">
          <span className="label-accent">Mission brief</span>
        </div>
        <h2
          className="text-3xl font-bold mb-2 tracking-tight"
          style={{ letterSpacing: "-0.03em" }}
        >
          What are you building,{" "}
          <span style={{ color: "var(--accent)" }}>{teamName}</span>?
        </h2>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          Give your AI co-founder the context it needs to help you win.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Theme */}
          <div>
            <label className="label block mb-2">
              Hackathon Theme / Challenge <span style={{ color: "var(--danger)" }}>*</span>
            </label>
            <input
              className="input"
              placeholder="e.g. AI for student mental health using Azure"
              value={brief.theme}
              onChange={(e) => update("theme", e.target.value)}
              autoFocus
            />
          </div>

          {/* Stack */}
          <div>
            <label className="label block mb-2">
              Tech Stack <span style={{ color: "var(--danger)" }}>*</span>
            </label>
            <input
              className="input"
              placeholder="e.g. Next.js, FastAPI, Cosmos DB, GPT-4o"
              value={brief.stack}
              onChange={(e) => update("stack", e.target.value)}
            />
          </div>

          {/* Duration */}
          <div>
            <label className="label block mb-2">Time Limit</label>
            <div className="flex gap-2 flex-wrap">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => update("duration", d)}
                  className="px-3 py-1.5 rounded text-xs font-semibold transition-all"
                  style={{
                    border: `1px solid ${brief.duration === d ? "var(--accent)" : "var(--border)"}`,
                    background: brief.duration === d ? "rgba(163,230,53,0.08)" : "transparent",
                    color: brief.duration === d ? "var(--accent)" : "var(--muted)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Constraints */}
          <div>
            <label className="label block mb-2">
              Special Constraints{" "}
              <span className="label" style={{ color: "var(--border)" }}>
                optional
              </span>
            </label>
            <textarea
              className="input"
              style={{ resize: "none", height: "72px" }}
              placeholder="e.g. Must use Azure services, no third-party auth, mobile-first..."
              value={brief.constraints}
              onChange={(e) => update("constraints", e.target.value)}
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button type="button" onClick={onBack} className="btn-ghost">
              ← Back
            </button>
            <button type="submit" className="btn-primary" disabled={!canProceed}>
              Initialize Team ⚡
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
