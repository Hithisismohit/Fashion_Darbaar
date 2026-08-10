import { motion } from "framer-motion";
import { Sparkles, LayoutGrid, MessageCircleHeart, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProductVisual from "../components/ProductVisual";

const FEATURES = [
  { icon: Sparkles, title: "Premium Selection" },
  { icon: LayoutGrid, title: "Multiple Categories" },
  { icon: MessageCircleHeart, title: "Easy WhatsApp Ordering" },
  { icon: MapPin, title: "Branded Fashion" },
];

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Story"
          title="About Fashion Darbaar"
          subtitle=""
        />

        <div className="grid lg:grid-cols-2 gap-14 mt-12 items-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-lg sm:text-xl leading-relaxed text-stone"
          >
            Fashion Darbaar is a Bhopal-based fashion destination offering a curated
            selection of branded shoes, watches, clothing and fashion accessories. We
            bring together popular fashion categories in one place, making it easier
            for customers to discover products that match their personal style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden"
          >
            <ProductVisual category="accessories" label="Fashion Darbaar" seedKey="about-hero" className="absolute inset-0" />
          </motion.div>
        </div>

        {/* stat / feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col items-start gap-4 p-7 rounded-2xl border border-line bg-cream hover:border-gold-dim/50 transition-colors"
            >
              <f.icon className="w-6 h-6 text-gold-dim" strokeWidth={1.25} />
              <h3 className="font-display text-lg text-ink">{f.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* imagery strip */}
        <div className="grid sm:grid-cols-3 gap-5 mt-20">
          {["shoes", "watches", "clothing"].map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <ProductVisual category={cat} label={cat} seedKey={`about-${cat}`} className="absolute inset-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
