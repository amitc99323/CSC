"use client";
import React from "react";
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
};

export default function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants: Record<string, string> = {
    primary: "bg-[var(--color-primary)] text-white hover:bg-red-600",
    secondary: "bg-[var(--color-secondary)] text-white hover:bg-blue-700",
    ghost: "bg-transparent text-[var(--color-primary)] hover:bg-[var(--bg)]",
    accent: "bg-[var(--color-accent)] text-text hover:opacity-95"
  };
  const sizes: Record<string, string> = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base"
  };
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}
