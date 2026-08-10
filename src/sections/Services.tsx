import { motion } from "framer-motion";
import { Code, Smartphone, Server, Cloud, Sparkles, Globe, type LucideIcon } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { SERVICES } from "../data/services";

const ICONS: Record<string, LucideIcon> = {
  code: Code,
  smartphone: Smartphone,
  server: Server,
  cloud: Cloud,
  sparkles: Sparkles,
  globe: Globe,
};

export function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36" aria-label="Services">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="04" label="SERVICES" align="center" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            What I can <span className="text-gradient">build for you</span>
          </h2>
          <p className="mt-4 text-white/55">
            End-to-end product delivery — from architecture and interface to deployment and scale.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                className="group glass-panel gradient-border relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1.5"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-500/0 blur-2xl transition-all duration-500 group-hover:bg-violet-500/20" />
                <div className="relative mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-violet-300 transition-transform duration-500 group-hover:scale-110 group-hover:text-cyan-300">
                  <Icon size={22} />
                </div>
                <h3 className="relative font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/55">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
