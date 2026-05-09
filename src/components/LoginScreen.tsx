"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onLogin: () => void;
  onGuest: () => void;
}

export default function LoginScreen({ onLogin, onGuest }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    onLogin();
  };

  return (
    <div className="h-screen w-full flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center font-mono font-bold text-sm"
              style={{ background: "var(--accent)", color: "#0a0a0a" }}
            >
              HS
            </div>
            <span className="font-semibold tracking-tight text-sm" style={{ color: "var(--text)" }}>
              HackStack
            </span>
          </div>

          <h1
            className="text-2xl font-bold tracking-tight mb-1"
            style={{ color: "var(--text)", letterSpacing: "-0.03em" }}
          >
            {mode === "login" ? "Welcome back." : "Create an account."}
          </h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {mode === "login"
              ? "Sign in to access your saved sessions."
              : "Save your hackathon sessions and progress."}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label block mb-2">Email</label>
            <input
              type="email"
              className="input"
              placeholder="you@team.dev"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="label block mb-2">Password</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="pt-2 space-y-3">
            <button type="submit" className="btn-primary w-full">
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <span className="label">or</span>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
            </div>

            <button
              type="button"
              onClick={onGuest}
              className="btn-ghost w-full"
            >
              Continue without saving
            </button>
          </div>
        </form>

        {/* Toggle mode */}
        <p className="mt-6 text-center text-xs" style={{ color: "var(--muted)" }}>
          {mode === "login" ? "No account?" : "Already have one?"}{" "}
          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="underline transition-colors"
            style={{ color: "var(--text)" }}
          >
            {mode === "login" ? "Register" : "Sign in"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
