import { motion } from "framer-motion";
import { Code2, Rocket, Smartphone, CloudCog } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";

const STATS = [
  { icon: Rocket, value: "10+", label: "Projects Built" },
  { icon: Code2, value: "Full-Stack", label: "Development" },
  { icon: Smartphone, value: "Web + Mobile", label: "Platforms" },
  { icon: CloudCog, value: "Cloud & DevOps", label: "Deployment" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36" aria-label="About me">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="01" label="ABOUT" />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Turning ideas into <span className="text-gradient">reliable, production-grade</span> software.
            </h2>
            <div className="mt-6 space-y-4 text-white/60">
              <p>
                I'm a Full-Stack Web &amp; Mobile Developer based in Lahore, working across the PERN
                stack, React Native, and cloud infrastructure to ship products end-to-end — from
                database schema to deployed UI.
              </p>
              <p>
                My work spans SaaS dashboards, academy management platforms, enterprise reporting
                systems, and cross-platform mobile apps — always with a focus on clean architecture,
                secure APIs, and interfaces that feel effortless to use.
              </p>
              <p>
                Beyond writing code, I care about the full lifecycle of a product: CI/CD pipelines,
                containerized deployments, and performance tuning that keeps applications fast as they
                scale.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-panel rounded-xl p-4 text-center"
                >
                  <stat.icon className="mx-auto mb-2 h-5 w-5 text-violet-300" />
                  <div className="font-display text-lg font-semibold text-white">{stat.value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wide text-white/40">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative mx-auto aspect-square max-w-md">
              <div className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-violet-400/25" />
              <div className="absolute inset-14 rounded-full border border-cyan-300/20" />
              <div className="absolute inset-10 overflow-hidden rounded-full border-4 border-white/10 shadow-[0_8px_50px_rgba(124,92,255,0.25)]">
                <img
                  src="/images/Ali-Rizwan.jpeg"
                  alt="Rizwan Bhatti — Full-Stack Web & Mobile Developer"
                  className="h-full w-full object-cover"
                />
              </div>
              {["React", "Node.js", "PostgreSQL", "AWS"].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="glass-panel absolute rounded-full px-3 py-1.5 text-xs font-medium text-white/80"
                  style={{
                    top: `${[6, 20, 78, 88][i]}%`,
                    left: `${[70, 4, 8, 66][i]}%`,
                  }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
