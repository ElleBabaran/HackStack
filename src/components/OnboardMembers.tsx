"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface Member {
  name: string;
  role: string;
}

interface Props {
  step: number;
  totalSteps: number;
  onNext: (mode: "solo" | "team", members: Member[]) => void;
  onBack: () => void;
}

const ROLES = ["Frontend", "Backend", "Full-stack", "ML/AI", "UI/UX", "DevOps", "PM"];

export default function OnboardMembers({ step, totalSteps, onNext, onBack }: Props) {
  const [mode, setMode] = useState<"solo" | "team" | null>(null);
  const [members, setMembers] = useState<Member[]>([{ name: "", role: "Full-stack" }]);

  const addMember = () => {
    if (members.length >= 8) return;
    setMembers((prev) => [...prev, { name: "", role: "Full-stack" }]);
  };

  const removeMember = (index: number) => {
    setMembers((prev) => prev.filter((_, i) => i !== index));
  };

  const updateMember = (index: number, field: keyof Member, value: string) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const canProceed =
    mode === "solo" ||
    (mode === "team" && members.every((m) => m.name.trim() !== ""));

  const handleNext = () => {
    if (!mode || !canProceed) return;
    onNext(mode, mode === "solo" ? [] : members);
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
          <span className="label-accent">Team setup</span>
        </div>
        <h2
          className="text-3xl font-bold mb-2 tracking-tight"
          style={{ letterSpacing: "-0.03em" }}
        >
          Who's hacking with you?
        </h2>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          Tell us how you're competing.
        </p>

        {/* Mode toggle */}
        <div className="flex gap-3 mb-8">
          {(["solo", "team"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="flex-1 py-3 rounded-md text-sm font-semibold transition-all"
              style={{
                border: `1px solid ${mode === m ? "var(--accent)" : "var(--border)"}`,
                background: mode === m ? "rgba(163,230,53,0.08)" : "transparent",
                color: mode === m ? "var(--accent)" : "var(--muted)",
                letterSpacing: "0.04em",
              }}
            >
              {m === "solo" ? "🧑 Solo" : "👥 With my team"}
            </button>
          ))}
        </div>

        {/* Members list */}
        <AnimatePresence>
          {mode === "team" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-3 mb-4">
                {members.map((member, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2 items-center"
                  >
                    <input
                      className="input flex-1"
                      placeholder={`Member ${i + 1} name`}
                      value={member.name}
                      onChange={(e) => updateMember(i, "name", e.target.value)}
                      autoFocus={i === members.length - 1 && i > 0}
                    />
                    <select
                      className="input"
                      style={{ width: "130px", flexShrink: 0 }}
                      value={member.role}
                      onChange={(e) => updateMember(i, "role", e.target.value)}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    {members.length > 1 && (
                      <button
                        onClick={() => removeMember(i)}
                        className="text-xs px-2 py-2 rounded transition-colors"
                        style={{ color: "var(--muted)" }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLElement).style.color = "var(--danger)")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLElement).style.color = "var(--muted)")
                        }
                      >
                        ✕
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>

              {members.length < 8 && (
                <button
                  onClick={addMember}
                  className="label flex items-center gap-1 mb-6 transition-colors"
                  style={{ background: "transparent", border: "none", cursor: "pointer" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--text)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--muted)")
                  }
                >
                  + Add member
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={onBack} className="btn-ghost">
            ← Back
          </button>
          <button
            onClick={handleNext}
            className="btn-primary"
            disabled={!canProceed}
          >
            Next →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
