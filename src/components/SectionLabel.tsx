import { motion } from "framer-motion";

interface SectionLabelProps {
  index: string;
  label: string;
  align?: "left" | "center";
}

export function SectionLabel({ index, label, align = "left" }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/50 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-transparent" />
      <span>
        <span className="text-violet-300">{index}</span> / {label}
      </span>
    </motion.div>
  );
}
