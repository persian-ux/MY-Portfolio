import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Star } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";
import { TIMELINE, type TimelineItem } from "../data/experience";

const ICONS: Record<TimelineItem["type"], typeof Briefcase> = {
  work: Briefcase,
  education: GraduationCap,
  milestone: Star,
};

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36" aria-label="Experience and journey">
      <div className="mx-auto max-w-4xl px-6">
        <SectionLabel index="05" label="EXPERIENCE" align="center" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            My <span className="text-gradient">journey</span> so far
          </h2>
          <p className="mt-4 text-white/55">Education, professional roles, and milestones along the way.</p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-violet-400/60 via-white/15 to-transparent sm:left-1/2" />

          <div className="flex flex-col gap-10">
            {TIMELINE.map((item, i) => {
              const Icon = ICONS[item.type];
              const isRight = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    isRight ? "sm:ml-auto sm:flex-row sm:pl-10" : "sm:mr-auto sm:flex-row-reverse sm:pr-10 sm:text-right"
                  }`}
                >
                  <div className="absolute -left-[1px] top-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-violet-400/40 bg-[#0a0a12] shadow-[0_0_18px_rgba(124,92,255,0.35)] sm:static sm:left-auto">
                    <Icon size={16} className="text-violet-300" />
                  </div>

                  <div className="glass-panel min-w-0 flex-1 rounded-2xl p-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">{item.date}</span>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-white/50">{item.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
