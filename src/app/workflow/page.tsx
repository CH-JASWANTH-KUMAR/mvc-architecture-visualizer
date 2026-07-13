"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Play, Pause, RotateCcw, ArrowRight, Terminal, ChevronRight, ChevronLeft } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import { motion, AnimatePresence } from "framer-motion";

interface WorkflowStep {
  label: string;
  source: string;
  target: string;
  description: string;
  log: string;
  highlightedNode: "browser" | "controller" | "model" | "database" | "view" | null;
}

const steps: WorkflowStep[] = [
  {
    label: "Browser Init",
    source: "browser",
    target: "controller",
    description: "User clicks a link, dispatching an HTTP GET request to fetch user post index page.",
    log: "[Client] Browser dispatched HTTP request GET /posts/42",
    highlightedNode: "browser",
  },
  {
    label: "Router Matching",
    source: "browser",
    target: "controller",
    description: "The Router captures URL headers and redirects coordinates to PostController@show.",
    log: "[Router] URL matched regex to Route: GET /posts/{id} -> PostController@show",
    highlightedNode: "controller",
  },
  {
    label: "Controller Orchestration",
    source: "controller",
    target: "model",
    description: "PostController receives parameters and triggers a query request to the Post Model.",
    log: "[Controller] Action show() invoked. Fetching Post entity where id = 42",
    highlightedNode: "controller",
  },
  {
    label: "Model Query",
    source: "model",
    target: "database",
    description: "Post Model processes parameters and prepares SQL statement queries for database tables.",
    log: "[Model] Prepared SQL statement query: SELECT * FROM posts WHERE id = 42 LIMIT 1",
    highlightedNode: "model",
  },
  {
    label: "Database Fetch",
    source: "database",
    target: "model",
    description: "Database executes SQL queries and returns query row records back to the Model compiler.",
    log: "[Database] Table scan completed on table 'posts'. Returned 1 row in 1.4ms",
    highlightedNode: "database",
  },
  {
    label: "Model Instantiation",
    source: "model",
    target: "controller",
    description: "Model compiles database columns into active memory properties as a hydrated Post entity object.",
    log: "[Model] Hydrated data record columns. Returned Post object: { id: 42, title: 'Understanding MVC' }",
    highlightedNode: "model",
  },
  {
    label: "Controller Delegation",
    source: "controller",
    target: "view",
    description: "Controller captures the Model object data and passes variables straight to the View template resolver.",
    log: "[Controller] Post instance matched. Invoking Blade engine: view('posts.show', ['post' => $post])",
    highlightedNode: "controller",
  },
  {
    label: "View Template Render",
    source: "view",
    target: "browser",
    description: "The View compiles Blade template layout loops and returns completed flat HTML strings.",
    log: "[View] Rendered template 'posts.show'. Compiled HTML output block: 432 bytes in 0.8ms",
    highlightedNode: "view",
  },
  {
    label: "Client Display",
    source: "view",
    target: "browser",
    description: "Browser receives completed HTML payload. Web engine parses DOM tags to display visual interfaces.",
    log: "[Client] Received HTTP Response 200 OK. Page fully loaded in 12.5ms",
    highlightedNode: "browser",
  },
];

export default function WorkflowPage() {
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1); // Speed multiplier: 0.5, 1, 2, 3
  const [logs, setLogs] = useState<string[]>(["[System] Sandbox console initialized. Click Run Request to start."]);

  // Handle autoplay intervals
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      const baseDuration = 2500;
      const duration = baseDuration / speed;

      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          const next = prev + 1;
          setLogs((l) => [...l, steps[next].log]);
          return next;
        });
      }, duration);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleStart = () => {
    setLogs(["[System] Dispatching request trigger..."]);
    setCurrentStep(0);
    setLogs((l) => [...l, steps[0].log]);
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(-1);
    setLogs(["[System] Sandbox reset. Waiting for new triggers."]);
  };

  const handleStepForward = () => {
    if (currentStep < steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setLogs((l) => [...l, steps[next].log]);
    }
  };

  const handleStepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setLogs((l) => [...l, `[History] Stepped back to step ${currentStep}`]);
    }
  };

  // Node coordinates inside responsive SVG coordinates
  const nodes = {
    browser: { cx: 80, cy: 180, label: "Browser" },
    controller: { cx: 280, cy: 60, label: "Controller" },
    model: { cx: 480, cy: 60, label: "Model" },
    database: { cx: 680, cy: 180, label: "Database" },
    view: { cx: 280, cy: 300, label: "View" },
  };

  const getActivePath = () => {
    if (currentStep === -1) return null;
    const step = steps[currentStep];
    const sourceNode = nodes[step.source as keyof typeof nodes];
    const targetNode = nodes[step.target as keyof typeof nodes];

    // For database returning to model
    if (step.source === "database" && step.target === "model") {
      return `M ${sourceNode.cx} ${sourceNode.cy} Q 580 120 ${targetNode.cx} ${targetNode.cy}`;
    }
    // For model returning to controller
    if (step.source === "model" && step.target === "controller") {
      return `M ${sourceNode.cx} ${sourceNode.cy} Q 380 90 ${targetNode.cx} ${targetNode.cy}`;
    }

    return `M ${sourceNode.cx} ${sourceNode.cy} L ${targetNode.cx} ${targetNode.cy}`;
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
              Visual Simulation / Workflow
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              Playable Execution Simulator
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Witness Model-View-Controller processing in real time. Dispatched HTTP requests route across controllers, 
              query database rows, map entity schemas, compile layout templates, and render final HTML in the browser.
            </p>
          </section>

          {/* Interactive Console Visualizer */}
          <section className="space-y-6">
            {/* Visualizer Header Controls */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 border border-border bg-surface rounded-2xl gap-4">
              <div className="flex flex-wrap gap-2 items-center">
                {currentStep === -1 ? (
                  <button
                    onClick={handleStart}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-4 text-xs font-bold text-text-primary shadow transition-colors"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Run Request</span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handlePause}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-4 w-4" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 fill-current" /> Auto Play
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleReset}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-bold text-text-muted hover:text-text-primary transition-colors"
                      title="Reset Simulator"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </>
                )}

                {/* Speed Controls */}
                <div className="flex items-center gap-1.5 bg-card/60 rounded-lg p-1 border border-border ml-2">
                  <span className="text-[10px] text-text-muted px-2 font-mono uppercase">Speed</span>
                  {([0.5, 1, 2, 3] as const).map((val) => (
                    <button
                      key={val}
                      onClick={() => setSpeed(val)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                        speed === val
                          ? "bg-primary text-text-primary"
                          : "text-text-muted hover:text-text-primary"
                      }`}
                    >
                      {val}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Step manual navigation buttons */}
              {currentStep !== -1 && (
                <div className="flex items-center gap-2 text-xs font-semibold self-end md:self-auto">
                  <button
                    onClick={handleStepBackward}
                    disabled={currentStep <= 0}
                    className="p-1 rounded bg-card border border-border text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed hover:text-text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono bg-card px-2 py-1 rounded border border-border text-text-secondary">
                    Step {currentStep + 1} / {steps.length}
                  </span>
                  <button
                    onClick={handleStepForward}
                    disabled={currentStep >= steps.length - 1}
                    className="p-1 rounded bg-card border border-border text-text-secondary disabled:opacity-40 disabled:cursor-not-allowed hover:text-text-primary"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Main Interactive Diagram Visualizer Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              
              {/* Left Side: SVG Animation Box */}
              <div className="lg:col-span-2 rounded-2xl border border-border bg-[#070b13] p-4 flex flex-col justify-center min-h-[380px] relative overflow-hidden">
                <svg viewBox="0 0 760 360" className="w-full h-auto">
                  {/* Grid background pattern */}
                  <defs>
                    <pattern id="wf-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="#1e293b" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#wf-grid)" />

                  {/* SVG Static connection tracks */}
                  <g stroke="#1e293b" strokeWidth="2" fill="none">
                    <line x1="80" y1="180" x2="280" y2="60" /> {/* Browser -> Controller */}
                    <path d="M 280 60 L 480 60" /> {/* Controller -> Model */}
                    <line x1="480" y1="60" x2="680" y2="180" /> {/* Model -> Database */}
                    <path d="M 680 180 Q 580 120 480 60" /> {/* Database -> Model */}
                    <path d="M 480 60 Q 380 90 280 60" /> {/* Model -> Controller */}
                    <line x1="280" y1="60" x2="280" y2="300" /> {/* Controller -> View */}
                    <line x1="280" y1="300" x2="80" y2="180" /> {/* View -> Browser */}
                  </g>

                  {/* Animated Glowing Connection Line */}
                  {currentStep !== -1 && getActivePath() && (
                    <g>
                      <path
                        d={getActivePath() || ""}
                        stroke="#3B82F6"
                        strokeWidth="3.5"
                        fill="none"
                        strokeDasharray="8 6"
                        className="animate-[dash_20s_linear_infinite]"
                      />
                      <circle r="6" fill="#3B82F6" className="shadow-lg">
                        <animateMotion
                          dur={`${2 / speed}s`}
                          repeatCount="indefinite"
                          path={getActivePath() || ""}
                        />
                      </circle>
                    </g>
                  )}

                  {/* Nodes Circles */}
                  {Object.entries(nodes).map(([key, node]) => {
                    const isHighlighted = currentStep !== -1 && steps[currentStep].highlightedNode === key;

                    return (
                      <g key={key}>
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="35"
                          className={`stroke-2 transition-all duration-300 ${
                            isHighlighted
                              ? key === "controller"
                                ? "fill-controller/10 stroke-controller shadow-lg"
                                : key === "model"
                                ? "fill-model/10 stroke-model shadow-lg"
                                : key === "view"
                                ? "fill-view/10 stroke-view shadow-lg"
                                : "fill-primary/10 stroke-primary shadow-lg"
                              : "fill-card stroke-border"
                          }`}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 5}
                          textAnchor="middle"
                          className="font-heading text-[10px] font-bold fill-text-primary select-none pointer-events-none"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Right Side: Step logs & current description details */}
              <div className="flex flex-col gap-4">
                {/* Step Description Detail Panel */}
                <div className="rounded-2xl border border-border bg-surface p-5 flex-1 flex flex-col justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted border-b border-border/40 pb-2">
                    Active Execution Details
                  </h3>
                  
                  <AnimatePresence mode="wait">
                    {currentStep === -1 ? (
                      <motion.div
                        key="idle-desc"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-1 flex flex-col items-center justify-center text-center py-6 gap-2"
                      >
                        <p className="text-sm text-text-secondary">
                          Simulator is ready. Click <strong>Run Request</strong> to launch a simulated client-server query loop.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`step-desc-${currentStep}`}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 flex flex-col justify-center space-y-3 py-4"
                      >
                        <span className="text-[10px] font-mono font-bold text-primary uppercase bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full w-max">
                          Step {currentStep + 1}: {steps[currentStep].label}
                        </span>
                        <h4 className="font-heading font-bold text-text-primary text-base">
                          Executing: {steps[currentStep].label}
                        </h4>
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {steps[currentStep].description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div className="text-[9px] text-text-muted italic border-t border-border/30 pt-3 text-center">
                    Simulates: GET /posts/42 (PostDetails page)
                  </div>
                </div>

                {/* Developer Terminal Console Output */}
                <div className="rounded-2xl border border-border bg-card flex flex-col overflow-hidden font-mono text-[10px] shadow-md h-48">
                  <div className="bg-[#0c1222] px-4 py-2 border-b border-border flex items-center justify-between text-text-muted">
                    <span>Developer Console Log</span>
                    <Terminal className="h-4.5 w-4.5 text-primary" />
                  </div>
                  <div className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-y-auto space-y-1.5 scrollbar-thin">
                    {logs.map((log, i) => (
                      <div key={i} className="flex gap-2 items-start">
                        <span className="text-primary select-none shrink-0 font-bold">&gt;</span>
                        <span className="break-all">{log}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Workflow execution steps explanation */}
          <section className="space-y-6 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Workflow Execution Steps</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              The lifecycle of a single request forms a full loop. By separating views, models, and controllers, 
              the backend layers maintain independent state scopes:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Inbound: Client → Server</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Browser submits parameters. The router matches coordinates to action methods. 
                  The Controller intercepts fields, validates body constraints, and forwards payloads down to models.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Outbound: Server → Client</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Model executes data updates, returning active entity records to the Controller. 
                  The Controller feeds data variables to the View compiler, sending layout HTML strings back to display.
                </p>
              </div>
            </div>
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="workflow-quiz"
            question="During an MVC HTTP lifecycle, in what order does the request flow through the main application layers?"
            options={[
              "View → Controller → Model → View",
              "Controller → View → Model → Controller",
              "Router → Controller → Model → Controller → View → Browser",
              "Model → Database → View → Controller → Router",
            ]}
            correctIndex={2}
            explanation="The classic request path starts with route matching (Router), which dispatches to an orchestration action (Controller). The Controller queries database operations (Model), receives entity results, feeds them into HTML generators (View), and responds back to the client Browser."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/controller"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Explore Controller Layer</span>
            </Link>
            <Link
              href="/frameworks"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Explore Frameworks</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
      
      {/* Dynamic inline styles for SVG paths */}
      <style jsx global>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
      `}</style>
    </div>
  );
}
