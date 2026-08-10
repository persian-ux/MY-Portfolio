import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-gradient-to-r from-violet-500 to-cyan-400 text-black font-semibold shadow-[0_8px_30px_rgba(124,92,255,0.35)] hover:shadow-[0_8px_40px_rgba(124,92,255,0.55)]",
  secondary: "glass-panel text-white hover:border-white/30",
  ghost: "text-white/80 hover:text-white",
};

export function MagneticButton({
  children,
  className,
  variant = "primary",
  href,
  target,
  rel,
  type = "button",
  onClick,
  disabled,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm transition-all duration-300 ease-out will-change-transform disabled:opacity-50 disabled:cursor-not-allowed",
    variantClasses[variant],
    className
  );

  const content = (
    <motion.span className="inline-flex items-center gap-2" whileTap={{ scale: 0.96 }}>
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
        style={{ willChange: "transform" }}
      >
        <a href={href} target={target} rel={rel} className={classes} {...rest}>
          {content}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={{ willChange: "transform" }}
    >
      <button type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
        {content}
      </button>
    </div>
  );
}
