import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, CircleDot } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";

const HeroCanvas = lazy(() => import("../three/HeroCanvas").then((m) => ({ default: m.HeroCanvas })));

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
      aria-label="Introduction"
    >
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 bg-[#05050a]" />}>
          <HeroCanvas />
        </Suspense>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05050a]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05050a] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
          >
            <CircleDot size={13} className="animate-pulse-glow" />
            Available for Freelance & Development Opportunities
          </motion.div>

          <motion.p
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-violet-300/80"
          >
            Hi, I'm Rizwan Bhatti
          </motion.p>

          <motion.h1
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Full-Stack <span className="text-gradient">Web &amp; Mobile</span> Developer
          </motion.h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            I build scalable, modern, and high-performance web and mobile applications with
            clean architecture, beautiful interfaces, and reliable backend systems.
          </motion.p>

          <motion.div custom={4} initial="hidden" animate="show" variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton variant="primary" onClick={() => scrollTo("projects")}>
              View My Work
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={() => scrollTo("contact")}>
              Let's Work Together
            </MagneticButton>
          </motion.div>

          <motion.button
            custom={5}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            onClick={() => scrollTo("about")}
            className="mt-14 flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-white"
          >
            Explore Portfolio
            <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              <ArrowDown size={16} />
            </motion.span>
          </motion.button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/30 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
