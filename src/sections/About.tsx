import { motion } from "framer-motion";
import { Code2, Rocket, Smartphone, CloudCog } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";

const STATS = [
  { icon: CloudCog, value: "DevOps", label: "Primary Discipline" },
  { icon: Rocket, value: "DevSecOps", label: "Secure Delivery" },
  { icon: Smartphone, value: "SaaS & Cloud", label: "Application Domain" },
  { icon: Code2, value: "PERN Stack", label: "Development" },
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
              Building secure systems with <span className="text-gradient">automated, reliable delivery</span>.
            </h2>
            <div className="mt-6 space-y-4 text-white/60">
              <p>
                I'm a DevOps and DevSecOps engineer based in Lahore, specializing in secure cloud
                infrastructure, CI/CD automation, containerized deployments, and resilient production
                environments.
              </p>
              <p>
                My work focuses on reducing deployment risk and delivery time while embedding security
                throughout the software lifecycle. I build cloud-hosted SaaS platforms that combine
                reliable operations with scalable application architecture.
              </p>
              <p>
                I complement DevOps expertise with PERN stack development, using React, Node.js,
                Express, and PostgreSQL to deliver complete, maintainable systems from application code
                through infrastructure and monitoring.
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
                  alt="Ali Rizwan — DevOps & DevSecOps Engineer"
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
