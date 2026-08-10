import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClass} max-w-2xl gap-4`}
    >
      {eyebrow && (
        <span
          className={`darbaar-mark text-[11px] tracking-wide-label uppercase ${
            light ? "text-gold-light" : "text-gold-dim"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-medium leading-[1.05] text-4xl sm:text-5xl md:text-6xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? "text-stone-light" : "text-stone"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
