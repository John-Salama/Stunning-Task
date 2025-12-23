"use client";

import { ArrowRight, Wand2 } from "lucide-react";
import { Button, TextArea, LoadingSpinner } from "@/components/ui";

interface PromptInputProps {
  idea: string;
  onIdeaChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  error: string | null;
}

export function PromptInput({
  idea,
  onIdeaChange,
  onSubmit,
  isLoading,
  error,
}: PromptInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.metaKey) {
      onSubmit();
    }
  };

  return (
    <div
      className="w-full max-w-2xl mx-auto space-y-4"
      onKeyDown={handleKeyDown}
    >
      <TextArea
        value={idea}
        onChange={onIdeaChange}
        placeholder="Describe your website idea... e.g., 'A portfolio for a freelance photographer with a minimal aesthetic'"
        disabled={isLoading}
      />

      {error && (
        <div className="flex items-center gap-2 text-red-500 dark:text-red-400 text-sm">
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Button
          onClick={onSubmit}
          disabled={isLoading || !idea.trim()}
          size="lg"
          className="w-full sm:w-auto"
        >
          {isLoading ? (
            <>
              <LoadingSpinner size="sm" />
              <span>Enhancing...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Enhance My Idea</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>

        <span className="text-sm text-gray-500 dark:text-gray-400">
          Press{" "}
          <kbd className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 dark:bg-white/10 rounded border border-gray-200 dark:border-white/10">
            ⌘
          </kbd>{" "}
          +{" "}
          <kbd className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 dark:bg-white/10 rounded border border-gray-200 dark:border-white/10">
            Enter
          </kbd>
        </span>
      </div>
    </div>
  );
}
