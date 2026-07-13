"use client";

import Link from "next/link";
import {
  ArrowRight,
  Database,
  Eye,
  Settings,
  AlertTriangle,
  Play,
  Heart,
  ShoppingCart,
  Film,
  Music,
  Youtube,
  Star,
  Layers,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import MvcDiagram from "@/components/MvcDiagram";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";

export default function Home() {
  const [activeRealWorld, setActiveRealWorld] = useState<
    "instagram" | "amazon" | "netflix" | "spotify" | "youtube" | "github"
  >("instagram");

  const realWorldExamples = {
    instagram: {
      app: "Instagram",
      action: "Double Tap to Like a Photo",
      icon: <Heart className="h-5 w-5 text-red-500 fill-red-500/20" />,
      steps: [
        { label: "Trigger", desc: "User double-taps a post image in the mobile browser." },
        { label: "Controller", desc: "LikesController@store receives POST /posts/42/like with User Session." },
        { label: "Model", desc: "LikeModel checks if already liked, then creates a new record and increments total count." },
        { label: "Database", desc: "Inserts record into `likes` table and updates `posts.likes_count`." },
        { label: "Controller Return", desc: "Controller prepares a response indicating success and returns total count: 12,854." },
        { label: "View Render", desc: "View processes JSON response, animates a floating red heart, and increments the count." },
      ],
    },
    amazon: {
      app: "Amazon",
      action: "Add Item to Cart",
      icon: <ShoppingCart className="h-5 w-5 text-yellow-500" />,
      steps: [
        { label: "Trigger", desc: "User clicks 'Add to Cart' on a mechanical keyboard page." },
        { label: "Controller", desc: "CartController@add receives POST /cart with product_id and quantity." },
        { label: "Model", desc: "CartModel verifies inventory availability and adds item to user's cart session." },
        { label: "Database", desc: "Updates `cart_items` table and locks inventory temporary reserve." },
        { label: "Controller Return", desc: "Controller redirects user to the cart summary page." },
        { label: "View Render", desc: "View renders the updated shopping cart counter and shows matching product recommendations." },
      ],
    },
    netflix: {
      app: "Netflix",
      action: "Play Movie",
      icon: <Film className="h-5 w-5 text-red-600 fill-red-600/20" />,
      steps: [
        { label: "Trigger", desc: "User clicks 'Play' on Stranger Things Episode 1." },
        { label: "Controller", desc: "StreamController@show receives GET /watch/80186175 with subscription credentials." },
        { label: "Model", desc: "UserModel validates subscription level and StreamModel retrieves video manifest URI." },
        { label: "Database", desc: "Queries video streams database and logs starting progress time stamp." },
        { label: "Controller Return", desc: "Controller passes stream URL parameters to the video render page." },
        { label: "View Render", desc: "Player View initializes the dash stream, hides metadata overlays, and begins video playback." },
      ],
    },
    spotify: {
      app: "Spotify",
      action: "Queue Song",
      icon: <Music className="h-5 w-5 text-green-500" />,
      steps: [
        { label: "Trigger", desc: "User clicks 'Add to Queue' on a music track." },
        { label: "Controller", desc: "QueueController@append receives POST /me/queue with track_id." },
        { label: "Model", desc: "QueueModel validates that track exists and appends track to user's current playlist list." },
        { label: "Database", desc: "Saves queue modification in Redis store for low-latency playback access." },
        { label: "Controller Return", desc: "Controller returns 200 OK JSON status packet." },
        { label: "View Render", desc: "User Interface slides in a toast saying 'Added to Queue' and appends song to visual playlist sidebar." },
      ],
    },
    youtube: {
      app: "YouTube",
      action: "Subscribe to Channel",
      icon: <Youtube className="h-5 w-5 text-red-500" />,
      steps: [
        { label: "Trigger", desc: "User clicks red 'Subscribe' button on a coding tutorial video." },
        { label: "Controller", desc: "SubscriptionController@create receives POST /subscribe with channel_id." },
        { label: "Model", desc: "SubscriptionModel links user to channel, checks notification settings." },
        { label: "Database", desc: "Inserts subscription relation record and triggers background push notification worker." },
        { label: "Controller Return", desc: "Controller sends updated subscription status JSON payload." },
        { label: "View Render", desc: "View updates button text to grey 'Subscribed' and renders notification bell icon." },
      ],
    },
    github: {
      app: "GitHub",
      action: "Star a Repository",
      icon: <Star className="h-5 w-5 text-yellow-400 fill-yellow-400/20" />,
      steps: [
        { label: "Trigger", desc: "User clicks 'Star' at top-right of the MVC repository." },
        { label: "Controller", desc: "StarController@create receives PUT /repos/mvc-visualizer/star." },
        { label: "Model", desc: "StarModel increments repository star counters, schedules newsfeed notification entry." },
        { label: "Database", desc: "Modifies repository row and inserts feed story into activity database." },
        { label: "Controller Return", desc: "Controller responses with star count and active user relation state." },
        { label: "View Render", desc: "View highlights Star icon yellow and increments visual star count badge." },
      ],
    },
  };

  const currentRealWorld = realWorldExamples[activeRealWorld];

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* 1. Hero Section (Full Width) */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background via-surface/30 to-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs text-primary mb-6"
          >
            <Layers className="h-3.5 w-3.5" />
            <span className="font-mono font-semibold">Interactive Learning Sandbox</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl max-w-4xl mx-auto leading-tight"
          >
            MVC Architecture <span className="text-primary">Visualizer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-text-secondary leading-relaxed"
          >
            When applications grow, mixing business logic, data, and user interface becomes difficult to maintain. 
            MVC solves this by separating responsibilities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex justify-center gap-4"
          >
            <a
              href="#architecture"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary hover:bg-primary-hover px-6 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              Explore Centerpiece Diagram
            </a>
            <Link
              href="/workflow"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary hover:bg-card"
            >
              Try Request Simulator
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content Grid (Two Columns: Sidebar + Details) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex-1 flex gap-8 w-full">
        {/* Sticky indicator progress sidebar */}
        <ProgressSidebar />

        {/* Learning Hub Contents */}
        <div className="flex-1 max-w-4xl space-y-24">
          
          {/* Section: Introduction / The Problem */}
          <section id="intro" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">01 / Introduction</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">The Scaling Problem</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              Imagine building a blog in a single file. You query the database, validate user sessions, compile raw HTML, 
              and handle file uploads all in one place. It works for a small app. But when features expand and multiple developers 
              collaborate, this monolithic scripting approach creates major blockages:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 flex gap-4">
                <AlertTriangle className="h-6 w-6 text-red-500 shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm">Spaghetti Code Accumulation</h4>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Changing a SQL column layout breaks your visual UI templates, and changing a CSS styling structure breaks your database insertion scripts.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 flex gap-4">
                <AlertTriangle className="h-6 w-6 text-red-500 shrink-0" />
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm">Team Collaboration Friction</h4>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Designers writing frontend layouts overwrite the database logic written by backend engineers because everything resides in the same file.
                  </p>
                </div>
              </div>
            </div>

            <h3 className="font-heading text-xl font-bold text-text-primary mt-8">The Solution: Separation of Concerns</h3>
            <p className="text-text-secondary text-base leading-relaxed">
              The <strong>Model-View-Controller (MVC)</strong> architectural pattern solves this scaling dilemma. 
              By dividing the application into three isolated layers with strict boundaries, it guarantees modular development, easy testing, and stable scaling:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="rounded-xl border border-border bg-card p-5 hover:border-model/40 transition-colors">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-model/10 border border-model/20 text-model mb-4">
                  <Database className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">Model (Data Layer)</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Manages the database schemas, rules, entities, and business logic. It does not know how the data is rendered.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 hover:border-view/40 transition-colors">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-view/10 border border-view/20 text-view mb-4">
                  <Eye className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">View (UI Layer)</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Focuses on rendering data into readable visual interfaces (HTML/JSON). It does not query database tables directly.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 hover:border-controller/40 transition-colors">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-controller/10 border border-controller/20 text-controller mb-4">
                  <Settings className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">Controller (Logic Layer)</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Acts as the intermediate orchestrator. It receives user requests, queries the model, and forwards results to the view.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Centerpiece Architecture Diagram */}
          <section id="architecture" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">02 / Centerpiece</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Interactive MVC Map</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              Below is the execution flow map of a typical client-server request. Hover over nodes to see their details, or click on a node to isolate its connection path and reveal core responsibilities.
            </p>

            <MvcDiagram />
          </section>

          {/* Section: Overview of Components */}
          <section id="overview" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">03 / Core Elements</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Deep Dive into Layers</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              To fully appreciate how MVC functions, let&apos;s explore each layer individually. Use these detailed sections to understand their distinct duties before building queries or renderings.
            </p>

            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-model/10 border border-model/20 text-model">
                    <Database className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary">The Model Layer</h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed max-w-xl">
                      Validates database states, runs business calculations, hashes passwords, and holds the source of truth of the application.
                    </p>
                  </div>
                </div>
                <Link
                  href="/model"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-card transition-colors shrink-0"
                >
                  <span>Model Visualizer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-view/10 border border-view/20 text-view">
                    <Eye className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary">The View Layer</h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed max-w-xl">
                      Generates user interfaces, compiles server-side template tags, binds state variables, and updates DOM attributes.
                    </p>
                  </div>
                </div>
                <Link
                  href="/view"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-card transition-colors shrink-0"
                >
                  <span>View Visualizer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-controller/10 border border-controller/20 text-controller">
                    <Settings className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary">The Controller Layer</h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed max-w-xl">
                      Acts as the traffic director. It catches HTTP cookies, inspects routing paths, handles redirect workflows, and catches user inputs.
                    </p>
                  </div>
                </div>
                <Link
                  href="/controller"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-card transition-colors shrink-0"
                >
                  <span>Controller Visualizer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* Section: Interactive Request Lifecycle */}
          <section id="lifecycle" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">04 / Lifecycle</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Request Lifecycle Steps</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              When a user interacts with an MVC application, the data flow processes in a structured step-by-step path:
            </p>

            <div className="relative border border-border bg-surface rounded-2xl p-6 sm:p-8 space-y-8 overflow-hidden">
              <div className="absolute left-[26px] sm:left-[34px] top-10 bottom-10 w-[2px] bg-border z-0" />

              <div className="flex items-start gap-4 sm:gap-6 relative z-10">
                <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background text-primary font-mono text-sm font-bold shadow-md">
                  1
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm sm:text-base">Request Dispatched</h4>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                    The user clicks a button, triggering an HTTP GET/POST request from the browser to the server router.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:gap-6 relative z-10">
                <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-controller/30 bg-background text-controller font-mono text-sm font-bold shadow-md">
                  2
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm sm:text-base">Controller Routing</h4>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                    The Router maps the URL to a specific Controller Action. The Controller inspects details and parses request tokens.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:gap-6 relative z-10">
                <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-model/30 bg-background text-model font-mono text-sm font-bold shadow-md">
                  3
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm sm:text-base">Model Interaction</h4>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                    The Controller queries the Model for data or tells it to update. The Model queries the database and processes variables.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:gap-6 relative z-10">
                <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-view/30 bg-background text-view font-mono text-sm font-bold shadow-md">
                  4
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm sm:text-base">View Binding</h4>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                    The Model returns data back to the Controller. The Controller feeds this raw data object directly to the View engine to render layout HTML.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:gap-6 relative z-10">
                <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background text-primary font-mono text-sm font-bold shadow-md">
                  5
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-primary text-sm sm:text-base">Response Sent</h4>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                    The View returns the finalized HTML (or JSON) string to the Controller, which compiles the HTTP response and sends it back to the client browser.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-4">
              <Link
                href="/workflow"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
              >
                <span>Launch Full Execution Simulator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Section: Real World Examples */}
          <section id="examples" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">05 / Real World Apps</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Real-World Flow Scenarios</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              Instead of abstract examples, see how everyday applications process user actions utilizing the Model-View-Controller framework:
            </p>

            {/* Application selector grid */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {(["instagram", "amazon", "netflix", "spotify", "youtube", "github"] as const).map((appId) => {
                const isActive = activeRealWorld === appId;
                const appData = realWorldExamples[appId];
                return (
                  <button
                    key={appId}
                    onClick={() => setActiveRealWorld(appId)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                      isActive
                        ? "border-primary bg-primary/5 text-text-primary shadow"
                        : "border-border bg-card/50 text-text-muted hover:bg-card hover:text-text-primary"
                    }`}
                  >
                    {appData.icon}
                    <span className="text-xs font-medium mt-2">{appData.app}</span>
                  </button>
                );
              })}
            </div>

            {/* Steps card */}
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    {currentRealWorld.app} Workflow
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Action: <span className="font-semibold text-primary">{currentRealWorld.action}</span>
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-card border border-border">
                  {currentRealWorld.icon}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentRealWorld.steps.map((step, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-border/80 bg-card/30 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-primary uppercase bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                      Step {idx + 1}: {step.label}
                    </span>
                    <p className="text-xs text-text-secondary leading-relaxed mt-1">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Framework Mapping */}
          <section id="frameworks" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">06 / Frameworks</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Framework Implementations</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              While the core theory remains identical, different language ecosystems implement MVC slightly differently. Here is how standard frameworks categorize the layers:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <span className="text-xs font-bold text-primary uppercase font-mono">PHP / Laravel</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Features highly integrated Eloquent ORM (Active Record Models), robust router controllers, and compiles view layouts dynamically via Blade template markup.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <span className="text-xs font-bold text-primary uppercase font-mono">Python / Django</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Referred to as Model-Template-View (MTV). The Template represents the standard View, and Django&apos;s core framework acts as the routing Controller.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <span className="text-xs font-bold text-primary uppercase font-mono">Java / Spring MVC</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Heavy enterprise application architecture utilizing DispatcherServlet as the central Controller, mapping data schemas via Hibernate Models, and outputting interfaces via Thymeleaf Views.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                <span className="text-xs font-bold text-primary uppercase font-mono">JavaScript / Express & React</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Decoupled headless architecture. Express routes act as Controller endpoints fetching Model records, while React functions as the interactive View layer on the browser client.
                </p>
              </div>
            </div>

            <div className="flex justify-end mt-4">
              <Link
                href="/frameworks"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-5 text-sm font-semibold text-text-secondary hover:text-text-primary hover:bg-card transition-colors"
              >
                <span>Compare Detailed Code Snippets</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Section: Playground Preview */}
          <section id="playground" className="scroll-mt-24 space-y-6">
            <div className="border-b border-border/50 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">07 / Playground</span>
              <h2 className="font-heading text-3xl font-bold text-text-primary mt-1">Interactive Playground Preview</h2>
            </div>
            
            <p className="text-text-secondary text-base leading-relaxed">
              Ready to test your knowledge? In the dedicated interactive sandbox, you can execute a simulated User Login sequence. Watch credential parameters route, get validated in the Controller, query the User Model database, and return a dynamic success dashboard View:
            </p>

            <div className="rounded-2xl border border-border bg-gradient-to-r from-surface to-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="font-heading text-xl font-bold text-text-primary">MVC Login Sandbox</h3>
                <p className="text-xs text-text-muted leading-relaxed max-w-md">
                  Replay step-by-step requests. Inspect the parameters, check database entries, and monitor HTML page bindings on a fully interactive mock interface.
                </p>
              </div>
              <Link
                href="/playground"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-6 text-sm font-bold text-text-primary shadow transition-colors shrink-0"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Launch Playground</span>
              </Link>
            </div>
          </section>

          {/* Quiz Section */}
          <Quiz
            storageKey="intro-quiz"
            question="What is the primary motivation for implementing the Model-View-Controller architecture in an application?"
            options={[
              "To improve the encryption security of user password entries.",
              "To separate database structures, presentation code, and orchestration logic to facilitate scaling.",
              "To combine JavaScript event handlers and CSS layout styles in a single container.",
              "To replace database server calls with static template engines.",
            ]}
            correctIndex={1}
            explanation="The core goal of MVC is the Separation of Concerns. Dividing the data representation (Model), UI presentation (View), and HTTP input routing (Controller) isolates changes, prevents spaghetti code, and allows scaling."
          />

          {/* Footer Section */}
          <footer className="border-t border-border/50 pt-8 pb-12 mt-16 text-xs text-text-muted space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                <span className="font-heading font-bold text-text-primary">MVC Visualizer</span>
              </div>
              <p className="text-text-muted">
                An interactive learning guide for modern software engineering concepts.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-text-muted">
              <span><strong>Built With:</strong></span>
              <span>Next.js 15</span>
              <span>React 19</span>
              <span>TypeScript</span>
              <span>Tailwind CSS v4</span>
              <span>React Flow</span>
              <span>Framer Motion</span>
              <span>GSAP</span>
              <span>Lucide Icons</span>
            </div>

            <div className="flex justify-between items-center text-[11px] border-t border-border/30 pt-4 text-text-muted">
              <span>© {new Date().getFullYear()} MVC Educational Project. All rights reserved.</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline hover:text-text-primary"
              >
                GitHub Repository
              </a>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}
