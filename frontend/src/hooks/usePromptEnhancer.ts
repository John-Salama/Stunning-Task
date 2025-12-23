"use client";

import { useState } from "react";
import { EnhanceResponse } from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000/api/v1";

export function usePromptEnhancer() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const enhancePrompt = async (idea: string): Promise<void> => {
    if (!idea.trim()) {
      setError("Please enter your website idea");
      return;
    }

    if (idea.trim().length < 10) {
      setError("Please provide a more detailed idea (at least 10 characters)");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/enhance-prompt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea: idea.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to enhance prompt");
      }

      const enhanceData = data as EnhanceResponse;
      setResult(enhanceData.data.enhanced);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return {
    isLoading,
    error,
    result,
    enhancePrompt,
    reset,
  };
}
