import { useEffect, useRef, useState } from "react";
import { useHasFinePointer } from "../hooks/useIsMobile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * A lightweight custom cursor that follows the pointer with easing,
 * expands over interactive elements, and disables itself on touch
 * devices or when reduced motion is preferred.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) return;

    document.documentElement.classList.add("cursor-enabled");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };

    const handleMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement;
      setIsHovering(Boolean(target.closest("a, button, input, textarea, [data-cursor-hover]")));
    };

    let raf = 0;
    const animateRing = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMove);
    raf = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-enabled");
    };
  }, [hasFinePointer, reducedMotion]);

  if (!hasFinePointer || reducedMotion) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-all duration-200 ease-out ${
          isHovering
            ? "h-12 w-12 border-cyan-300/70 bg-cyan-300/10 shadow-[0_0_25px_rgba(34,211,238,0.35)]"
            : "h-8 w-8 border-violet-300/50 shadow-[0_0_15px_rgba(124,92,255,0.25)]"
        }`}
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
