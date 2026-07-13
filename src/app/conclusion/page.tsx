"use client";

import { useState, useEffect } from "react";
import { Award, Github } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import Link from "next/link";

export default function ConclusionPage() {
  const [name, setName] = useState("Software Engineer");
  const [date, setDate] = useState("");
  const [quizzesCompleted, setQuizzesCompleted] = useState(0);
  const [licenseId, setLicenseId] = useState("");

  useEffect(() => {
    // Set current date
    const d = new Date();
    const formattedDate = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    // Count completed quizzes
    let count = 0;
    const quizKeys = ["intro-quiz", "model-quiz", "view-quiz", "controller-quiz", "workflow-quiz", "frameworks-quiz", "playground-quiz"];
    quizKeys.forEach((key) => {
      if (localStorage.getItem(`mvc-quiz-${key}`) !== null) {
        count++;
      }
    });

    const generatedLicense = "MVC-GRAD-" + (Math.floor(Math.random() * 90000) + 10000);

    // Defer state updates to satisfy react-hooks/set-state-in-effect
    const timer = setTimeout(() => {
      setDate(formattedDate);
      setQuizzesCompleted(count);
      setLicenseId(generatedLicense);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const totalQuizzes = 7;
  const isAllDone = quizzesCompleted === totalQuizzes;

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
              Curriculum Review / Conclusion
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              Mastering Separation of Concerns
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Congratulations! You completed the Model-View-Controller curriculum. You now have a complete understanding 
              of how application states decouple, route, and render inside professional software architectures.
            </p>
          </section>

          {/* Core Takeaways Summary Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border pt-10">
            <div className="rounded-xl border border-border bg-card p-5 space-y-2">
              <span className="text-xs font-bold text-model uppercase font-mono">Model (Data)</span>
              <p className="text-xs text-text-secondary leading-relaxed">
                Operates database schemas, calculates business logic rules, validates values. Has zero awareness of visual markup classes.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2">
              <span className="text-xs font-bold text-view uppercase font-mono">View (UI)</span>
              <p className="text-xs text-text-secondary leading-relaxed">
                Interpolates variables within templates, outputs HTML strings or JSON payloads. Has zero awareness of database schemas or SQL queries.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2">
              <span className="text-xs font-bold text-controller uppercase font-mono">Controller (Logic)</span>
              <p className="text-xs text-text-secondary leading-relaxed">
                Intercepts incoming request parameters, coordinates authorization, query triggers, template bindings.
              </p>
            </div>
          </section>

          {/* Interactive Certificate Generator */}
          <section className="space-y-6 border-t border-border pt-10">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">Interactive Certificate</span>
              <h2 className="font-heading text-2xl font-bold text-text-primary">Verify Your MVC Expertise</h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                Complete all {totalQuizzes} page quizzes to unlock your personalized graduation badge certificate. 
                (Currently completed: <strong className="text-primary">{quizzesCompleted} / {totalQuizzes}</strong>)
              </p>
            </div>

            {/* Input Name field */}
            {isAllDone && (
              <div className="space-y-1.5 text-xs max-w-xs">
                <label className="text-text-secondary font-medium">Input Graduate Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-card border border-border rounded-lg px-3 py-1.5 text-text-primary focus:outline-none focus:border-primary font-heading font-semibold"
                />
              </div>
            )}

            {/* Certificate Display Mock */}
            <div className="rounded-2xl border border-border bg-gradient-to-b from-card to-background p-8 sm:p-12 relative overflow-hidden shadow-2xl flex flex-col justify-between min-h-[360px] text-center border-dashed">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_70%)] pointer-events-none" />

              {isAllDone ? (
                /* Unlocked view */
                <>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-primary/10 border border-primary/20 text-primary animate-pulse">
                      <Award className="h-10 w-10" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-primary uppercase">
                      Certificate of Achievement
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                      {name}
                    </h3>
                    <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                      has completed all core modules, workflows, code simulations, and validation checks, 
                      successfully mastering the separation of concern design rules of the
                    </p>
                    <h4 className="font-heading text-sm font-bold text-primary">
                      Model-View-Controller Architecture
                    </h4>
                  </div>

                  <div className="mt-8 flex justify-between items-center text-[10px] text-text-muted border-t border-border/40 pt-4 font-mono max-w-md mx-auto">
                    <span>Verified: {date}</span>
                    <span>License: {licenseId || "MVC-GRAD-PENDING"}</span>
                  </div>
                </>
              ) : (
                /* Locked view */
                <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                  <div className="p-3 rounded-full bg-border/20 border border-border/40 text-text-muted">
                    <Award className="h-10 w-10" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-text-primary text-base">Certificate Locked</h4>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed max-w-sm mx-auto">
                      Go back and answer the quizzes at the bottom of the previous chapters to verify your progress:
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center max-w-md">
                    {[
                      { l: "Intro", path: "/" },
                      { l: "Model", path: "/model" },
                      { l: "View", path: "/view" },
                      { l: "Controller", path: "/controller" },
                      { l: "Workflow", path: "/workflow" },
                      { l: "Frameworks", path: "/frameworks" },
                      { l: "Playground", path: "/playground" },
                    ].map((quiz, i) => (
                      <Link
                        key={i}
                        href={quiz.path}
                        className="text-[10px] font-mono px-2.5 py-1 rounded bg-card border border-border text-text-secondary hover:text-text-primary hover:border-primary transition-all"
                      >
                        {quiz.l}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="conclusion-quiz"
            question="Which architectural trend acts as a decoupling extension of MVC in modern front-end developments?"
            options={[
              "Combining SQL triggers and HTML template scripts in single page servers.",
              "Single Page Applications (SPAs) communicating via JSON APIs (headless MVC backend).",
              "Removing controllers entirely and calling databases from CSS layout styling sheets.",
              "Enforcing monolithic structures to avoid writing API routing files.",
            ]}
            correctIndex={1}
            explanation="Modern web engineering uses headless MVC backends (Model + Controller returning raw JSON) communicating with client-side JavaScript Single Page Applications (e.g. Next.js, React, iOS clients), which act as fully decoupled, client-side View layers."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/playground"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Back to Playground</span>
            </Link>
            
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-5 text-sm font-semibold text-text-secondary hover:text-text-primary hover:bg-surface transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repo</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
