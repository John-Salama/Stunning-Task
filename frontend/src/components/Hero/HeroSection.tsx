"use client";

import { useState } from "react";
import { Header } from "./Header";
import { PromptInput } from "./PromptInput";
import { ResultDisplay } from "./ResultDisplay";
import { useTheme, usePromptEnhancer } from "@/hooks";

export function HeroSection() {
  const [idea, setIdea] = useState("");
  const { theme, toggleTheme, mounted } = useTheme();
  const { isLoading, error, result, enhancePrompt, reset } =
    usePromptEnhancer();

  const handleSubmit = () => {
    enhancePrompt(idea);
  };

  const handleReset = () => {
    setIdea("");
    reset();
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 -left-40 w-80 h-80 bg-violet-500/30 dark:bg-violet-500/20 rounded-full blur-[100px]" />
        <div className="absolute top-20 -right-40 w-80 h-80 bg-indigo-500/30 dark:bg-indigo-500/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/20 dark:bg-violet-600/10 rounded-full blur-[120px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(139, 92, 246) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(139, 92, 246) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Header */}
      <Header theme={theme} onThemeToggle={toggleTheme} />

      {/* Main Content */}
      <main className="relative z-0 flex flex-col items-center justify-center min-h-screen px-6 py-24">
        <div className="w-full max-w-4xl mx-auto text-center">
          {/* Headline */}
          <div className="mb-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              <span className="text-sm font-medium text-violet-700 dark:text-violet-300">
                AI-Powered Prompt Enhancement
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-gray-900 dark:text-white">Turn your </span>
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                rough idea
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">into a </span>
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                perfect prompt
              </span>
            </h1>

            <p className="max-w-xl mx-auto text-lg text-gray-600 dark:text-gray-400">
              Describe your website vision in plain words. Our AI transforms it
              into a detailed, actionable prompt ready for any website builder.
            </p>
          </div>

          {/* Input or Result */}
          {result ? (
            <ResultDisplay result={result} onReset={handleReset} />
          ) : (
            <PromptInput
              idea={idea}
              onIdeaChange={setIdea}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              error={error}
            />
          )}
        </div>
      </main>
    </div>
  );
}
