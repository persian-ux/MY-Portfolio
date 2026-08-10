import { type ReactNode } from "react";
import { cn } from "../utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel gradient-border relative rounded-2xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
        hover && "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(124,92,255,0.15)]",
        className
      )}
    >
      {children}
    </div>
  );
}
