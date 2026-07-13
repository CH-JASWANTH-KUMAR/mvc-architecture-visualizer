"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

interface QuizProps {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  storageKey: string;
}

export default function Quiz({ question, options, correctIndex, explanation, storageKey }: QuizProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`mvc-quiz-${storageKey}`);
    const idx = saved !== null ? parseInt(saved, 10) : null;

    // Defer state updates to satisfy react-hooks/set-state-in-effect
    const timer = setTimeout(() => {
      setIsMounted(true);
      if (idx !== null && !isNaN(idx)) {
        setSelectedOption(idx);
        setSubmitted(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [storageKey]);

  const handleSelect = (index: number) => {
    if (submitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null || submitted) return;
    setSubmitted(true);
    localStorage.setItem(`mvc-quiz-${storageKey}`, selectedOption.toString());
  };

  const handleReset = () => {
    setSelectedOption(null);
    setSubmitted(false);
    localStorage.removeItem(`mvc-quiz-${storageKey}`);
  };

  const isCorrect = selectedOption === correctIndex;

  return (
    <div className="w-full rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-lg my-12 transition-all duration-300 hover:border-border/80">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">Knowledge Check</span>
          <h3 className="mt-1 font-heading text-lg font-bold text-text-primary leading-tight">
            {question}
          </h3>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {options.map((option, index) => {
          let optionStyle = "border-border bg-card hover:bg-border/20 text-text-secondary";
          
          if (isMounted && submitted) {
            if (index === correctIndex) {
              optionStyle = "border-model/40 bg-model/10 text-model font-semibold";
            } else if (index === selectedOption) {
              optionStyle = "border-red-500/40 bg-red-500/10 text-red-400";
            } else {
              optionStyle = "border-border/40 bg-card/40 text-text-muted opacity-60";
            }
          } else if (index === selectedOption) {
            optionStyle = "border-primary bg-primary/5 text-primary font-medium";
          }

          return (
            <button
              key={index}
              type="button"
              disabled={isMounted && submitted}
              onClick={() => handleSelect(index)}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/40 ${optionStyle}`}
            >
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                {String.fromCharCode(65 + index)}
              </div>
              <span className="flex-1">{option}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        {!(isMounted && submitted) ? (
          <button
            type="button"
            disabled={selectedOption === null}
            onClick={handleSubmit}
            className={`rounded-lg px-5 py-2 text-sm font-semibold text-text-primary transition-colors ${
              selectedOption === null
                ? "bg-border text-text-muted cursor-not-allowed"
                : "bg-primary hover:bg-primary-hover"
            }`}
          >
            Submit Answer
          </button>
        ) : (
          <div className="flex items-center gap-4 w-full">
            <div className="flex-1">
              <div className={`flex items-center gap-2 text-sm font-bold ${isCorrect ? "text-model" : "text-red-400"}`}>
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" /> Correct!
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-5 w-5" /> Incorrect
                  </>
                )}
              </div>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed bg-card/50 p-4 rounded-lg border border-border/30">
                {explanation}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-text-muted hover:text-text-primary transition-colors hover:underline shrink-0 self-end mb-2"
            >
              Reset Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
