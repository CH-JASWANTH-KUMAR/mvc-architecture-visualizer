"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

interface Section {
  id: string;
  label: string;
  href: string;
  path: string;
  selectorId?: string; // ID on the page to observe
}

const sections: Section[] = [
  { id: "intro", label: "Introduction", href: "/", path: "/", selectorId: "intro" },
  { id: "arch", label: "Architecture", href: "/#architecture", path: "/", selectorId: "architecture" },
  { id: "model", label: "Model", href: "/model", path: "/model" },
  { id: "view", label: "View", href: "/view", path: "/view" },
  { id: "controller", label: "Controller", href: "/controller", path: "/controller" },
  { id: "workflow", label: "Workflow", href: "/workflow", path: "/workflow" },
  { id: "frameworks", label: "Frameworks", href: "/frameworks", path: "/frameworks" },
  { id: "playground", label: "Playground", href: "/playground", path: "/playground" },
  { id: "conclusion", label: "Conclusion", href: "/conclusion", path: "/conclusion" },
];

export default function ProgressSidebar() {
  const pathname = usePathname();
  const [completed, setCompleted] = useState<string[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string>("intro");
  const [isMounted, setIsMounted] = useState(false);

  // Mark component mounted to prevent hydration errors
  useEffect(() => {
    const saved = localStorage.getItem("mvc-completed-sections");
    const parsed = saved ? JSON.parse(saved) : [];

    // Defer state updates to satisfy react-hooks/set-state-in-effect
    const timer = setTimeout(() => {
      setIsMounted(true);
      setCompleted(parsed);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Update completed pages when navigating
  useEffect(() => {
    if (!isMounted) return;

    let currentSectionId = "";
    if (pathname === "/") {
      currentSectionId = activeSectionId;
    } else {
      const match = sections.find((s) => s.path === pathname);
      if (match) currentSectionId = match.id;
    }

    if (currentSectionId) {
      // Defer state updates to satisfy react-hooks/set-state-in-effect
      const timer = setTimeout(() => {
        setCompleted((prev) => {
          if (!prev.includes(currentSectionId)) {
            const updated = [...prev, currentSectionId];
            localStorage.setItem("mvc-completed-sections", JSON.stringify(updated));
            return updated;
          }
          return prev;
        });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [pathname, activeSectionId, isMounted]);

  // Intersection Observer for scroll-linked highlighting on homepage
  useEffect(() => {
    if (!isMounted) return;

    if (pathname !== "/") {
      const match = sections.find((s) => s.path === pathname);
      if (match) {
        // Defer state updates to satisfy react-hooks/set-state-in-effect
        const timer = setTimeout(() => {
          setActiveSectionId(match.id);
        }, 0);
        return () => clearTimeout(timer);
      }
      return;
    }

    const observedSections = sections.filter((s) => s.path === "/" && s.selectorId);
    const elements = observedSections
      .map((s) => document.getElementById(s.selectorId || ""))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Trigger when element is around the center-top of viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const match = observedSections.find((s) => s.selectorId === id);
          if (match) {
            // Defer state updates to satisfy react-hooks/set-state-in-effect
            setTimeout(() => {
              setActiveSectionId(match.id);
            }, 0);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [pathname, isMounted]);

  if (!isMounted) {
    // Return a skeleton during server side render / hydration phase
    return (
      <aside className="w-64 shrink-0 hidden lg:block sticky top-24 pr-6 border-r border-border/50">
        <div className="h-4 w-28 bg-card rounded animate-pulse mb-6" />
        <div className="space-y-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-4.5 w-4.5 rounded-full bg-card animate-pulse" />
              <div className="h-4 w-32 bg-card rounded animate-pulse" />
            </div>
          ))}
        </div>
      </aside>
    );
  }

  const progressPercent = Math.round((completed.length / sections.length) * 100);

  return (
    <aside className="w-64 shrink-0 hidden lg:block sticky top-24 self-start max-h-[calc(100vh-8rem)] overflow-y-auto pr-6 border-r border-border/50">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
          <span>Curriculum Progress</span>
          <span className="text-primary font-mono">{progressPercent}%</span>
        </div>
        <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden border border-border/30">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <nav className="relative space-y-1">
        {/* Timeline connection line */}
        <div className="absolute left-[9px] top-3 bottom-3 w-[2px] bg-border/40 z-0" />

        {sections.map((section) => {
          const isActive = section.id === activeSectionId;
          const isDone = completed.includes(section.id) && !isActive;

          return (
            <Link
              key={section.id}
              href={section.href}
              className={`flex items-center gap-3 py-2 px-2.5 rounded-md text-sm font-medium transition-all group relative z-10 ${
                isActive
                  ? "text-primary bg-primary/5 font-semibold"
                  : "text-text-muted hover:text-text-primary hover:bg-surface/30"
              }`}
            >
              {/* Dot / Indicator */}
              <div className="flex items-center justify-center shrink-0">
                {isDone ? (
                  <CheckCircle2 className="h-4.5 w-4.5 text-model fill-background" />
                ) : isActive ? (
                  <Circle className="h-4.5 w-4.5 text-primary fill-primary/20 animate-pulse" />
                ) : (
                  <Circle className="h-4.5 w-4.5 text-border bg-background transition-colors group-hover:text-text-muted" />
                )}
              </div>

              {/* Label */}
              <span className="truncate">{section.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Completion Trophy Card */}
      {progressPercent === 100 && (
        <div className="mt-8 p-4 rounded-xl border border-model/30 bg-model/5 flex flex-col items-center text-center gap-2">
          <div className="p-2 rounded-lg bg-model/10 text-model">
            <Trophy className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-bold text-text-primary">Curriculum Mastered!</h4>
          <p className="text-xs text-text-muted">
            You completed all core visualizations, workflows, and quizzes.
          </p>
        </div>
      )}
    </aside>
  );
}
