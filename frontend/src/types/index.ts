// API Response Types
export interface EnhanceResponse {
  status: string;
  data: {
    original: string;
    enhanced: string;
  };
}

export interface ApiError {
  status: string;
  message: string;
}

// Theme Types
export type Theme = "light" | "dark";

// Component Props Types
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
}

export interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
}

export interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}
