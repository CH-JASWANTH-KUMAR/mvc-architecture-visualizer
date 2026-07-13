"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw, KeyRound, Terminal, ArrowRight, UserCheck } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";

interface PlayStep {
  label: string;
  source: string;
  target: string;
  desc: string;
  log: string;
}

const playSteps: PlayStep[] = [
  {
    label: "Browser POST",
    source: "browser",
    target: "router",
    desc: "Browser collects input credentials and dispatches a POST /login request across the network.",
    log: "[Client] Dispatched HTTP POST /login (email: alex@mercer.dev, password: •••••••••••)",
  },
  {
    label: "Route Match",
    source: "router",
    target: "controller",
    desc: "The HTTP Router captures routing configs, mapping POST /login to AuthController@login.",
    log: "[Router] Matched route rule: POST /login -> AuthController@login",
  },
  {
    label: "Validation Checks",
    source: "controller",
    target: "model",
    desc: "Controller checks input payload limits. Checks if email format matches requirements.",
    log: "[Controller] Validation rules checks passed: email required, password min:8",
  },
  {
    label: "Model Auth Method",
    source: "model",
    target: "database",
    desc: "Controller calls AuthModel check. Model prepares parameter binding statements for database querying.",
    log: "[Model] Querying User entity: User::authenticate(email, password)",
  },
  {
    label: "SQL DB Check",
    source: "database",
    target: "model",
    desc: "Database runs index lookup. Finds matches for email, returning password hash blocks to Model.",
    log: "[Database] Query executed: SELECT * FROM users WHERE email = 'alex@mercer.dev' LIMIT 1; Match found.",
  },
  {
    label: "Hash Comparison",
    source: "model",
    target: "controller",
    desc: "Model compares password strings with DB hashes via bcrypt encryption. Instantiates authenticated User.",
    log: "[Model] Bcrypt hash verified successfully. User model instantiated: { id: 101, role: 'admin' }",
  },
  {
    label: "Session Creation",
    source: "controller",
    target: "view",
    desc: "Controller initializes cookies session, saving user session token details. Decides to load dashboard View.",
    log: "[Controller] Credentials verified. Saved Session Cookie. Redirecting to dashboard View",
  },
  {
    label: "Template Compilation",
    source: "view",
    target: "browser",
    desc: "View compilations bind user object details, assembling user dashboard panel grids.",
    log: "[View] Rendered dashboard HTML structure. Injected username 'Alex Mercer'",
  },
  {
    label: "Browser Display",
    source: "browser",
    target: "dashboard",
    desc: "The browser processes updated dashboard views, showing logged-in dashboards.",
    log: "[Client] Auth redirect complete (302). Welcome, Alex Mercer!",
  },
];

export default function PlaygroundPage() {
  const [email, setEmail] = useState("alex@mercer.dev");
  const [password, setPassword] = useState("password123");
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>(["[System] Sandbox ready. Enter credentials and click 'Simulate Login'."]);
  const [isDone, setIsDone] = useState(false);

  const handleStartSim = () => {
    setActiveStep(0);
    setIsDone(false);
    setLogs(["[Client] Clicked 'Simulate Login' button.", playSteps[0].log]);
  };

  const handleNextStep = () => {
    if (activeStep < playSteps.length - 1) {
      const next = activeStep + 1;
      setActiveStep(next);
      setLogs((l) => [...l, playSteps[next].log]);
    } else {
      setIsDone(true);
      setActiveStep(-1);
    }
  };

  const handleResetSim = () => {
    setActiveStep(-1);
    setIsDone(false);
    setLogs(["[System] Sandbox reset. Enter credentials and click 'Simulate Login'."]);
  };

  return (
    <div className="flex-grow flex bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex w-full gap-8">
        {/* Sticky indicator progress sidebar */}
        <ProgressSidebar />

        {/* Content Column */}
        <div className="flex-grow max-w-4xl space-y-16">
          {/* Header */}
          <section className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">
              Interactive sandbox / Playground
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              MVC Login Sandbox
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Step through a user login sequence. Input email details, trigger credentials checks, query models, 
              compare hashes, setup sessions, and output dashboards.
            </p>
          </section>

          {/* Simulator Box */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
            {/* Left: Input Form and Status */}
            <div className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-heading text-lg font-bold text-text-primary border-b border-border pb-3 flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-primary" />
                  <span>Mock Browser Window</span>
                </h3>

                {activeStep === -1 && !isDone ? (
                  /* Form Input View */
                  <div className="space-y-4 mt-6 text-xs">
                    <div className="space-y-1">
                      <label className="text-text-secondary font-medium">User Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-card border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-text-secondary font-medium">User Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-card border border-border rounded-lg px-3 py-2 text-text-primary focus:outline-none focus:border-primary"
                      />
                    </div>

                    <button
                      onClick={handleStartSim}
                      className="w-full h-10 inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover px-4 font-bold text-text-primary text-xs shadow transition-colors mt-2"
                    >
                      Simulate Login
                    </button>
                  </div>
                ) : isDone ? (
                  /* Logged In Dashboard View */
                  <div className="mt-8 p-6 rounded-xl border border-model/20 bg-model/5 text-center space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-model/10 text-model mx-auto">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-text-primary text-base">Dashboard Authenticated</h4>
                      <p className="text-xs text-text-muted mt-1 leading-relaxed">
                        Welcome back, <strong>{email}</strong>! The system has resolved your auth token and rendered the admin dashboard.
                      </p>
                    </div>
                    <button
                      onClick={handleResetSim}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay Sandbox</span>
                    </button>
                  </div>
                ) : (
                  /* Running Steps View */
                  <div className="mt-8 space-y-4">
                    <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
                      <span className="text-[10px] font-mono font-bold text-primary uppercase bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                        Pipeline Running
                      </span>
                      <h4 className="font-heading font-bold text-text-primary text-sm mt-2">
                        {playSteps[activeStep].label}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                        {playSteps[activeStep].desc}
                      </p>
                    </div>

                    <button
                      onClick={handleNextStep}
                      className="w-full h-10 inline-flex items-center justify-center gap-1 rounded-lg bg-primary hover:bg-primary-hover px-4 font-bold text-text-primary text-xs shadow transition-colors"
                    >
                      <span>
                        {activeStep === playSteps.length - 1 ? "Complete Authentication" : "Execute Next Step"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="text-[10px] text-text-muted italic border-t border-border/30 pt-3 text-center">
                Uses localStorage to cache login state queries.
              </div>
            </div>

            {/* Right: Pipeline indicator & Console Logs */}
            <div className="flex flex-col gap-6">
              {/* Stepper Pipeline */}
              <div className="rounded-2xl border border-border bg-surface p-5 space-y-4 flex-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted border-b border-border/40 pb-2">
                  MVC Pipeline Stage
                </h4>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {playSteps.map((step, idx) => {
                    const isActive = activeStep === idx;
                    const isPassed = activeStep > idx || isDone;

                    let nodeStyle = "border-border bg-card/40 text-text-muted opacity-60";
                    if (isActive) {
                      nodeStyle = "border-primary bg-primary/10 text-primary font-bold shadow-md shadow-primary/5";
                    } else if (isPassed) {
                      nodeStyle = "border-model/30 bg-model/5 text-model";
                    }

                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${nodeStyle}`}
                      >
                        <span className="text-[9px] text-text-muted">[{idx + 1}]</span>
                        <span className="truncate">{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Console Logs */}
              <div className="rounded-2xl border border-border bg-card flex flex-col overflow-hidden font-mono text-[10px] shadow-md h-44">
                <div className="bg-[#0c1222] px-4 py-2 border-b border-border flex items-center justify-between text-text-muted">
                  <span>Sandbox Terminal Log</span>
                  <Terminal className="h-4.5 w-4.5 text-primary" />
                </div>
                <div className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-y-auto space-y-1.5 scrollbar-thin">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-2 items-start">
                      <span className="text-primary select-none shrink-0 font-bold">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="playground-quiz"
            question="In the simulated login flow, which MVC layer is responsible for performing the password hash verification check?"
            options={[
              "The Router config tags.",
              "The View script templates.",
              "The Controller parameter validation actions.",
              "The Model logic layer using cryptography integrations.",
            ]}
            correctIndex={3}
            explanation="The Model is responsible for business rules and data consistency operations. Validating credentials (decrypting and verifying password values against stored database hashes) represents business logic, which resides strictly within the Model."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/frameworks"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Explore Frameworks</span>
            </Link>
            <Link
              href="/conclusion"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Review Curriculum Conclusion</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
