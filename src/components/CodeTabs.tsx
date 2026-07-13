"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface Snippet {
  code: string;
  language: string;
  filename: string;
}

interface CodeTabsProps {
  snippets: {
    laravel: Snippet;
    express: Snippet;
    spring: Snippet;
    dotnet: Snippet;
    django: Snippet;
  };
}

export default function CodeTabs({ snippets }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<keyof typeof snippets>("laravel");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "laravel", label: "Laravel (PHP)" },
    { id: "express", label: "Express.js (JS)" },
    { id: "spring", label: "Spring Boot (Java)" },
    { id: "dotnet", label: "ASP.NET (C#)" },
    { id: "django", label: "Django (Python)" },
  ] as const;

  const currentSnippet = snippets[activeTab];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to colorize/highlight code strings in a lightweight manner
  const renderHighlightedCode = (code: string) => {
    // Simple custom tokenizer for representation without massive prism weight
    const lines = code.split("\n");
    return lines.map((line, i) => {
      // Basic highlighting rules for JSX
      const words = line.split(/(\s+|,|\.|\(|\)|\{|\}|\[|\]|;)/);
      return (
        <div key={i} className="table-row">
          <span className="table-cell select-none pr-4 text-right text-xs text-text-muted opacity-40 w-8">
            {i + 1}
          </span>
          <span className="table-cell whitespace-pre">
            {words.map((word, wIdx) => {
              if (/^(class|function|public|protected|private|return|extends|import|use|from|namespace|def|def|import|from|const|let|var|async|await|namespace|using|public|void|string|int|override|controller|model|view|route|get|post)$/.test(word.trim())) {
                return (
                  <span key={wIdx} className="text-primary font-semibold">
                    {word}
                  </span>
                );
              }
              if (/^(User|Post|HomeController|Database|Response|Request|Controller|Model|View|Render|Template|ModelMap|ModelAndView|IActionResult)$/.test(word.trim())) {
                return (
                  <span key={wIdx} className="text-controller">
                    {word}
                  </span>
                );
              }
              if (/^("[^"]*"|'[^']*')$/.test(word.trim())) {
                return (
                  <span key={wIdx} className="text-model">
                    {word}
                  </span>
                );
              }
              if (/^(\/\/.*|#.*)$/.test(word.trim())) {
                return (
                  <span key={wIdx} className="text-text-muted opacity-60 italic">
                    {word}
                  </span>
                );
              }
              if (/^[0-9]+$/.test(word.trim())) {
                return (
                  <span key={wIdx} className="text-view">
                    {word}
                  </span>
                );
              }
              return <span key={wIdx}>{word}</span>;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="w-full rounded-2xl border border-border bg-surface overflow-hidden shadow-2xl my-8 font-mono">
      {/* Code window header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-3 border-b border-border bg-background/50 gap-3">
        <div className="flex items-center gap-2">
          {/* Mac style dots */}
          <div className="flex gap-1.5 mr-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-text-muted font-sans font-medium bg-card px-2 py-0.5 rounded border border-border">
            {currentSnippet.filename}
          </span>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1 text-xs font-sans font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? "bg-card text-text-primary border border-border"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Copy Button */}
        <button
          onClick={copyToClipboard}
          className="self-end sm:self-auto flex items-center gap-1.5 px-2 py-1 text-xs text-text-muted hover:text-text-primary transition-colors rounded-md border border-transparent hover:border-border hover:bg-card"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-model" />
              <span className="text-model">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-4 sm:p-6 overflow-x-auto text-sm text-text-secondary leading-relaxed bg-[#0c1222] font-mono">
        <div className="table min-w-full">
          {renderHighlightedCode(currentSnippet.code)}
        </div>
      </div>
    </div>
  );
}
