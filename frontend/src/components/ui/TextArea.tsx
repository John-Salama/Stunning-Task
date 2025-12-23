"use client";

import { TextAreaProps } from "@/types";

export function TextArea({
  value,
  onChange,
  placeholder = "",
  disabled = false,
  maxLength = 2000,
  className = "",
}: TextAreaProps) {
  return (
    <div className="relative w-full">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        className={`
          w-full h-40 px-5 py-4 
          bg-white/50 dark:bg-white/5 
          backdrop-blur-sm
          border border-gray-200 dark:border-white/10
          rounded-2xl
          text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50
          disabled:opacity-50 disabled:cursor-not-allowed
          resize-none
          transition-all duration-300
          ${className}
        `}
      />
      <div className="absolute bottom-3 right-4 text-xs text-gray-400 dark:text-gray-500">
        {value.length}/{maxLength}
      </div>
    </div>
  );
}
