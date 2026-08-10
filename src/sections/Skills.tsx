import { lazy, Suspense, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionLabel } from "../components/SectionLabel";
import { SKILLS, type Skill } from "../data/skills";
import { useIsMobile } from "../hooks/useIsMobile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const SkillsCore = lazy(() => import("../three/SkillsCore").then((m) => ({ default: m.SkillsCore })));

interface PlacedSkill extends Skill {
  angle: number;
  radius: number;
}

function useOrbitLayout(skills: Skill[]): PlacedSkill[] {
  return useMemo(() => {
    const innerCount = Math.ceil(skills.length / 2);
    return skills.map((skill, i) => {
      const isInner = i < innerCount;
      const ringIndex = isInner ? i : i - innerCount;
      const ringTotal = isInner ? innerCount : skills.length - innerCount;
      const angle = (ringIndex / ringTotal) * Math.PI * 2 + (isInner ? 0 : Math.PI / ringTotal);
      const radius = isInner ? 34 : 47;
      return { ...skill, angle, radius };
    });
  }, [skills]);
}

function OrbitNode({ skill, active, onToggle }: { skill: PlacedSkill; active: boolean; onToggle: () => void }) {
  const x = 50 + skill.radius * Math.cos(skill.angle);
  const y = 50 + skill.radius * Math.sin(skill.angle) * 0.72;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <button
        onClick={onToggle}
        onMouseEnter={onToggle}
        className="group relative flex h-3.5 w-3.5 items-center justify-center rounded-full transition-transform duration-300 hover:scale-150 sm:h-4 sm:w-4"
        style={{ backgroundColor: skill.color, boxShadow: `0 0 12px ${skill.color}` }}
        aria-label={`${skill.name}: ${skill.description}`}
      >
        <span
          className={`pointer-events-none absolute whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium text-white/80 transition-opacity duration-200 ${
            active ? "opacity-0" : "opacity-100"
          }`}
          style={{ top: "150%" }}
        >
          {skill.name}
        </span>
      </button>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 6 }}
            transition={{ duration: 0.2 }}
            className="glass-panel absolute left-1/2 top-6 z-20 w-52 -translate-x-1/2 rounded-xl p-3 text-left shadow-2xl"
          >
            <p className="mb-1 text-sm font-semibold text-white">{skill.name}</p>
            <p className="text-xs leading-relaxed text-white/60">{skill.description}</p>
            <span className="mt-2 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/50">
              {skill.category}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrbitVisualization() {
  const placed = useOrbitLayout(SKILLS);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-2xl">
      <div className={`absolute inset-[20%] ${reduced ? "" : "animate-spin-slow"}`}>
        <Suspense fallback={null}>
          <SkillsCore />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute inset-[8%] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute inset-[21%] rounded-full border border-white/[0.08]" />

      {placed.map((skill) => (
        <OrbitNode
          key={skill.name}
          skill={skill}
          active={activeSkill === skill.name}
          onToggle={() => setActiveSkill((cur) => (cur === skill.name ? null : skill.name))}
        />
      ))}
    </div>
  );
}

function SkillsGridFallback() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {SKILLS.map((skill) => (
        <button
          key={skill.name}
          onClick={() => setActiveSkill((cur) => (cur === skill.name ? null : skill.name))}
          className="glass-panel rounded-xl p-3 text-left transition-transform active:scale-95"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: skill.color, boxShadow: `0 0 8px ${skill.color}` }} />
            <span className="text-sm font-medium text-white">{skill.name}</span>
          </div>
          <AnimatePresence>
            {activeSkill === skill.name && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 text-xs leading-relaxed text-white/55"
              >
                {skill.description}
              </motion.p>
            )}
          </AnimatePresence>
        </button>
      ))}
    </div>
  );
}

export function Skills() {
  const isMobile = useIsMobile(768);

  return (
    <section id="skills" className="relative py-28 sm:py-36" aria-label="Skills and technologies">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="02" label="SKILLS" align="center" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            A technology core built for <span className="text-gradient">full-stack delivery</span>
          </h2>
          <p className="mt-4 text-white/55">
            {isMobile ? "Tap" : "Hover"} a node to see how each technology fits into my development workflow.
          </p>
        </div>

        <div className="mt-16">{isMobile ? <SkillsGridFallback /> : <OrbitVisualization />}</div>
      </div>
    </section>
  );
}
