"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoginScreen from "../components/LoginScreen";
import OnboardTeam from "../components/OnboardTeam";
import OnboardMembers, { type Member } from "../components/OnboardMembers";
import OnboardBrief, { type HackBrief } from "../components/OnboardBrief";

// ── State machine ──────────────────────────────────────────────────────────────
type AppState = "login" | "onboard-team" | "onboard-members" | "onboard-brief" | "loading" | "dashboard";

// ── Dashboard types ────────────────────────────────────────────────────────────
interface FeedEntry {
  agent: string;
  text: string;
  tag: string; // colour tag: accent | danger | warning | muted
}

interface JudgeMsg {
  user: boolean;
  text: string;
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Home() {
  // App state
  const [appState, setAppState] = useState<AppState>("login");

  // Onboarding data
  const [teamName, setTeamName] = useState("");
  const [teamMode, setTeamMode] = useState<"solo" | "team">("solo");
  const [members, setMembers] = useState<Member[]>([]);
  const [brief, setBrief] = useState<HackBrief | null>(null);

  // Dashboard state
  const [feed, setFeed] = useState<FeedEntry[]>([]);
  const [judgeChat, setJudgeChat] = useState<JudgeMsg[]>([]);
  const [judgeInput, setJudgeInput] = useState("");
  const [prob, setProb] = useState(42);
  const [scopeResolved, setScopeResolved] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [judgeChat]);

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleLogin = () => setAppState("onboard-team");
  const handleGuest = () => setAppState("onboard-team");

  const handleTeam = (name: string) => {
    setTeamName(name);
    setAppState("onboard-members");
  };

  const handleMembers = (mode: "solo" | "team", mems: Member[]) => {
    setTeamMode(mode);
    setMembers(mems);
    setAppState("onboard-brief");
  };

  const handleBrief = (b: HackBrief) => {
    setBrief(b);
    setAppState("loading");
    setTimeout(() => setAppState("dashboard"), 2800);
  };

  const handleJudgeSubmit = (e: React.KeyboardEvent | { key: string }) => {
    if (e.key === "Enter" && judgeInput.trim()) {
      setJudgeChat((prev) => [...prev, { user: true, text: judgeInput }]);
      setJudgeInput("");
    }
  };

  const resolveScope = () => {
    setScopeResolved(true);
    setProb(84);
  };

  // ── Feed input state ─────────────────────────────────────────────────────
  const [agentInput, setAgentInput] = useState("");
  const [agentName, setAgentName] = useState("Research Agent");

  const AGENT_NAMES = ["Research Agent", "Architecture Agent", "Product Strategist", "Deadline Planner", "Orchestrator"];
  const AGENT_TAGS: Record<string, string> = {
    "Research Agent": "accent",
    "Architecture Agent": "muted",
    "Product Strategist": "warning",
    "Deadline Planner": "danger",
    "Orchestrator": "accent",
  };

  const submitFeedEntry = (e: React.KeyboardEvent | { key: string }) => {
    if (e.key === "Enter" && agentInput.trim()) {
      setFeed((prev) => [...prev, {
        agent: agentName,
        text: agentInput.trim(),
        tag: AGENT_TAGS[agentName] ?? "muted",
      }]);
      setAgentInput("");
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  if (appState === "login") return <LoginScreen onLogin={handleLogin} onGuest={handleGuest} />;

  if (appState === "onboard-team") return (
    <OnboardTeam step={1} totalSteps={3} onNext={handleTeam} />
  );

  if (appState === "onboard-members") return (
    <OnboardMembers
      step={2}
      totalSteps={3}
      onNext={handleMembers}
      onBack={() => setAppState("onboard-team")}
    />
  );

  if (appState === "onboard-brief") return (
    <OnboardBrief
      step={3}
      totalSteps={3}
      teamName={teamName}
      onNext={handleBrief}
      onBack={() => setAppState("onboard-members")}
    />
  );

  if (appState === "loading") return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <div
        className="w-10 h-10 rounded-md flex items-center justify-center font-mono font-bold text-sm"
        style={{ background: "var(--accent)", color: "#0a0a0a" }}
      >
        HS
      </div>
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-36 h-px overflow-hidden"
          style={{ background: "var(--border)" }}
        >
          <motion.div
            className="h-full"
            style={{ background: "var(--accent)" }}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
          />
        </div>
        <p className="label" style={{ color: "var(--muted)" }}>Spawning agents for {teamName}...</p>
      </div>
    </div>
  );

  // ── Dashboard ───────────────────────────────────────────────────────────────
  const tagColor: Record<string, string> = {
    accent: "var(--accent)",
    danger: "var(--danger)",
    warning: "var(--warning)",
    muted: "var(--muted)",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-screen flex flex-col"
      style={{ padding: "12px", gap: "10px" }}
    >
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-1" style={{ minHeight: "40px" }}>
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded flex items-center justify-center font-mono font-bold text-xs"
            style={{ background: "var(--accent)", color: "#0a0a0a" }}
          >
            HS
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm tracking-tight">{teamName}</span>
            {teamMode === "team" && members.length > 0 && (
              <span className="label" style={{ color: "var(--muted)" }}>
                · {members.length} member{members.length !== 1 ? "s" : ""}
              </span>
            )}
            {teamMode === "solo" && (
              <span className="label" style={{ color: "var(--muted)" }}>· Solo</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {brief && (
            <div className="flex items-center gap-3">
              <span className="label" style={{ color: "var(--muted)" }}>{brief.duration}</span>
              <div className="h-3 w-px" style={{ background: "var(--border)" }} />
              <span className="label" style={{ color: "var(--muted)", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {brief.theme}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
            <button
              className="label transition-colors"
              style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--muted)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--muted)")}
              onClick={() => {
                setFeed([]); setJudgeChat([]); setProb(42); setScopeResolved(false);
                setAppState("login");
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* ── Main 3-column layout ── */}
      <div className="flex-1 flex gap-2.5 overflow-hidden">

        {/* ── LEFT: Agent Feed ── */}
        <div className="flex flex-col" style={{ width: "23%", gap: "10px" }}>
          <div className="surface flex flex-col flex-1 overflow-hidden">
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span className="label">Agent Feed</span>
              <span className="label" style={{ color: "var(--accent)" }}>
                {feed.length} entries
              </span>
            </div>

            {/* Feed entries */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              <AnimatePresence>
                {feed.length === 0 && (
                  <p className="label text-center pt-8" style={{ color: "var(--border)" }}>
                    No entries yet.
                  </p>
                )}
                {[...feed].reverse().map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-md"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <p className="label mb-1" style={{ color: tagColor[m.tag] }}>{m.agent}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text)" }}>{m.text}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Feed input */}
            <div className="p-3" style={{ borderTop: "1px solid var(--border)" }}>
              <select
                className="input mb-2 text-xs"
                style={{ padding: "6px 10px" }}
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
              >
                {AGENT_NAMES.map((n) => <option key={n}>{n}</option>)}
              </select>
              <input
                className="input text-xs"
                style={{ padding: "8px 12px" }}
                placeholder="Log an agent update… (Enter)"
                value={agentInput}
                onChange={(e) => setAgentInput(e.target.value)}
                onKeyDown={submitFeedEntry}
              />
            </div>
          </div>
        </div>

        {/* ── CENTER ── */}
        <div className="flex flex-col flex-1 gap-2.5 overflow-hidden">

          {/* Kanban + Architecture row */}
          <div className="flex gap-2.5" style={{ height: "58%" }}>

            {/* Kanban */}
            <div className="surface flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
                <span className="label">Kanban</span>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                <KanbanCard priority="P0" status="In Progress" title="Implement Agent Orchestrator" variant="accent" />
                <KanbanCard priority="P1" status="Backlog" title="Cosmos DB Setup" variant="muted" />
                {!scopeResolved && (
                  <KanbanCard
                    priority="P2"
                    status="Blocked"
                    title="Voice Integration"
                    variant="danger"
                    badge="High Risk"
                  />
                )}
                {scopeResolved && (
                  <KanbanCard
                    priority="P2"
                    status="Cut"
                    title="Voice Integration"
                    variant="cut"
                  />
                )}
              </div>
            </div>

            {/* Architecture */}
            <div className="surface flex flex-col overflow-hidden" style={{ width: "44%" }}>
              <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
                <span className="label">Architecture</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center gap-1 p-4">
                <ArchNode label={brief?.stack.split(",")[0]?.trim() || "Next.js"} color="var(--accent)" />
                <Connector />
                <ArchNode label="FastAPI Orchestrator" color="var(--muted)" glow />
                <div className="flex w-full justify-center">
                  <div className="w-1/2 h-6" style={{ borderBottom: "1px solid var(--border)", borderLeft: "1px solid var(--border)", borderBottomLeftRadius: "6px", marginTop: "-12px" }} />
                  <div className="w-1/2 h-6" style={{ borderBottom: "1px solid var(--border)", borderRight: "1px solid var(--border)", borderBottomRightRadius: "6px", marginTop: "-12px" }} />
                </div>
                <div className="flex w-full justify-between px-4 mt-1 gap-2">
                  <ArchLeaf label="Cosmos DB" sub="Memory" />
                  <ArchLeaf label="GPT-4o" sub="Logic" />
                </div>
              </div>
            </div>
          </div>

          {/* Judge Simulator */}
          <div className="surface flex flex-col overflow-hidden flex-1">
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span className="label">Judge Simulator</span>
              <span
                className="label"
                style={{ color: "var(--danger)", fontSize: "0.6rem" }}
              >
                ● Live
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2" style={{ background: "var(--bg)" }}>
              <AnimatePresence>
                {judgeChat.length === 0 && (
                  <p className="label text-center pt-6" style={{ color: "var(--border)" }}>
                    Ask a judge question or respond to one.
                  </p>
                )}
                {judgeChat.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${m.user ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className="max-w-[78%] px-3 py-2 rounded-md text-xs leading-relaxed"
                      style={{
                        background: m.user ? "var(--accent)" : "var(--surface)",
                        color: m.user ? "#0a0a0a" : "var(--text)",
                        border: `1px solid ${m.user ? "transparent" : "var(--border)"}`,
                        fontWeight: m.user ? 500 : 400,
                      }}
                    >
                      {!m.user && (
                        <p className="label mb-1" style={{ color: "var(--warning)" }}>
                          Technical Judge
                        </p>
                      )}
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={chatEndRef} />
            </div>
            <div className="p-3 flex gap-2" style={{ borderTop: "1px solid var(--border)" }}>
              <input
                className="input flex-1 text-xs"
                style={{ padding: "8px 12px" }}
                placeholder="Defend your architecture… (Enter)"
                value={judgeInput}
                onChange={(e) => setJudgeInput(e.target.value)}
                onKeyDown={handleJudgeSubmit}
              />
              <button
                className="btn-primary text-xs"
                style={{ padding: "8px 16px" }}
                onClick={() => handleJudgeSubmit({ key: "Enter" })}
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-col gap-2.5" style={{ width: "22%" }}>

          {/* Completion probability */}
          <div className="surface p-5">
            <span className="label block mb-3">Completion Prob.</span>
            <motion.p
              key={prob}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 0.3 }}
              className="font-mono font-bold text-5xl tracking-tight"
              style={{ color: prob > 50 ? "var(--accent)" : "var(--danger)", letterSpacing: "-0.04em" }}
            >
              {prob}%
            </motion.p>
            <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>
              {prob > 50 ? "↑ MVP within reach." : "↓ Demo at risk."}
            </p>
          </div>

          {/* Scope Intelligence */}
          <AnimatePresence mode="wait">
            {!scopeResolved ? (
              <motion.div
                key="scope-alert"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="surface-danger p-4 relative"
              >
                <div
                  className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--danger)", boxShadow: "0 0 6px var(--danger)", animation: "ping 1.5s infinite" }}
                />
                <span className="label block mb-2" style={{ color: "var(--danger)" }}>Scope Alert</span>
                <p className="text-xs mb-3" style={{ color: "var(--text)", lineHeight: 1.6 }}>
                  Voice API is increasing latency, blocking frontend. Completion dropping.
                </p>
                <div className="p-2 rounded mb-3" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)" }}>
                  <p className="label mb-1" style={{ color: "var(--danger)" }}>Suggested Action</p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>Cut Voice API. Revert to Text Streaming UI.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={resolveScope} className="btn-primary flex-1 text-xs" style={{ background: "var(--danger)", padding: "7px" }}>
                    Approve Cut
                  </button>
                  <button className="btn-ghost flex-1 text-xs" style={{ padding: "7px" }}>
                    Overrule
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scope-ok"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="surface-accent p-4 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0" style={{ background: "rgba(163,230,53,0.12)" }}>
                  <span style={{ color: "var(--accent)", fontSize: "1rem" }}>✓</span>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-0.5" style={{ color: "var(--accent)" }}>Scope Optimized</p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>Voice API cut. Resources freed.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Risk Report */}
          <div className="surface p-4 flex-1 flex flex-col">
            <span className="label block mb-4" style={{ color: "var(--warning)" }}>Risk Report</span>
            <div className="space-y-3 flex-1">
              <RiskRow label="Prompt Injection" level="High" color="danger" />
              <RiskRow label="Hallucination" level="Medium" color="warning" />
              <RiskRow label="PII Leakage" level="Secured" color="success" />
            </div>
            <button className="btn-ghost w-full mt-4 text-xs" style={{ padding: "8px" }}>
              Export Report
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Helper Sub-components ──────────────────────────────────────────────────────

function KanbanCard({
  priority, status, title, variant, badge,
}: {
  priority: string; status: string; title: string;
  variant: "accent" | "muted" | "danger" | "cut"; badge?: string;
}) {
  const borderColor: Record<string, string> = {
    accent: "rgba(163,230,53,0.3)", muted: "var(--border)",
    danger: "rgba(239,68,68,0.3)", cut: "var(--border)",
  };
  const labelColor: Record<string, string> = {
    accent: "var(--accent)", muted: "var(--muted)",
    danger: "var(--danger)", cut: "var(--muted)",
  };
  return (
    <motion.div
      whileHover={{ x: 2 }}
      className="px-3 py-2.5 rounded-md flex items-center justify-between"
      style={{
        background: "var(--bg)", border: `1px solid ${borderColor[variant]}`,
        opacity: variant === "cut" ? 0.4 : 1,
      }}
    >
      <div>
        <p className="label mb-0.5" style={{ color: labelColor[variant] }}>
          {priority} · {status}
        </p>
        <p
          className="text-xs font-medium"
          style={{ color: "var(--text)", textDecoration: variant === "cut" ? "line-through" : "none" }}
        >
          {title}
        </p>
      </div>
      {badge && (
        <span
          className="label px-2 py-0.5 rounded"
          style={{ background: "rgba(239,68,68,0.1)", color: "var(--danger)", border: "1px solid rgba(239,68,68,0.2)" }}
        >
          {badge}
        </span>
      )}
    </motion.div>
  );
}

function ArchNode({ label, color, glow }: { label: string; color: string; glow?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="px-4 py-2 rounded-md text-xs text-center font-medium"
      style={{
        border: `1px solid ${color === "var(--accent)" ? "rgba(163,230,53,0.3)" : "var(--border)"}`,
        color,
        background: color === "var(--accent)" ? "rgba(163,230,53,0.06)" : "var(--bg)",
        width: "72%",
        boxShadow: glow ? "0 0 12px rgba(163,230,53,0.08)" : "none",
      }}
    >
      {label}
    </motion.div>
  );
}

function Connector() {
  return <div className="w-px h-5" style={{ background: "var(--border)" }} />;
}

function ArchLeaf({ label, sub }: { label: string; sub: string }) {
  return (
    <div
      className="flex-1 py-2 px-3 rounded-md text-center"
      style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
    >
      <p className="text-xs font-medium" style={{ color: "var(--text)" }}>{label}</p>
      <p className="label mt-0.5" style={{ color: "var(--muted)" }}>{sub}</p>
    </div>
  );
}

function RiskRow({ label, level, color }: { label: string; level: string; color: "danger" | "warning" | "success" }) {
  const c = { danger: "var(--danger)", warning: "var(--warning)", success: "var(--success)" }[color];
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs" style={{ color: "var(--text)" }}>{label}</p>
      <span
        className="label px-2 py-0.5 rounded"
        style={{ color: c, background: `color-mix(in srgb, ${c} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${c} 20%, transparent)` }}
      >
        {level}
      </span>
    </div>
  );
}
