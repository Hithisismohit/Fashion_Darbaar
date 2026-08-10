import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ProductVisual from "./ProductVisual";

export default function CategoryCard({ category, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/shop?category=${category.id}`}
        className="group relative flex flex-col overflow-hidden rounded-2xl bg-charcoal h-[360px] sm:h-[420px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
      >
        <ProductVisual
          category={category.id}
          label={category.label}
          seedKey={category.id}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

        <div className="relative mt-auto p-6 sm:p-7 flex flex-col gap-2">
          <h3 className="font-display text-2xl sm:text-3xl text-cream">{category.label}</h3>
          <p className="text-sm text-cream/60 max-w-[85%]">{description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-wide-label uppercase text-gold-light">
            Explore
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
