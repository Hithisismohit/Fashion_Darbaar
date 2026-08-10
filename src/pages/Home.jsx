import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Sparkles, LayoutGrid, MessageCircleHeart, UserCheck, MapPin, ArrowRight,
} from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import CategoryCard from "../components/CategoryCard";
import { CATEGORIES, FEATURED_BRANDS } from "../data/products";

const CATEGORY_COPY = {
  shoes: "Branded sneakers, casual shoes and lifestyle footwear.",
  watches: "Premium branded watches for everyday and special occasions.",
  tshirts: "Stylish branded and premium T-shirts.",
  clothing: "Modern fashion and premium clothing.",
  accessories: "Fashion accessories and lifestyle products.",
};

const WHY_CARDS = [
  { icon: Sparkles, title: "Branded Collection", text: "Explore products from popular fashion brands." },
  { icon: LayoutGrid, title: "Multiple Categories", text: "Shoes, watches, clothing and accessories in one place." },
  { icon: MessageCircleHeart, title: "Easy Ordering", text: "Order or enquire directly through WhatsApp." },
  { icon: UserCheck, title: "Personal Assistance", text: "Get help choosing the right product." },
  { icon: MapPin, title: "Bhopal Based", text: "Your local destination for premium fashion." },
];

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-28">
        <SectionHeading
          eyebrow="The Edit"
          title="Shop by Category"
          subtitle="Five worlds of premium fashion, curated for the way you actually dress."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-12">
          {CATEGORIES.map((c, i) => (
            <CategoryCard key={c.id} category={c} description={CATEGORY_COPY[c.id]} index={i} />
          ))}
        </div>
      </section>

      {/* Why Fashion Darbaar */}
      <section className="bg-charcoal text-cream py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Why Us"
            title="Why Fashion Darbaar?"
            subtitle="A local showroom experience with a national brand selection."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-12">
            {WHY_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col gap-4 p-6 rounded-2xl border border-cream/10 hover:border-gold-light/40 transition-colors"
              >
                <card.icon className="w-6 h-6 text-gold-light" strokeWidth={1.25} />
                <h3 className="font-display text-lg">{card.title}</h3>
                <p className="text-sm text-cream/55 leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-24 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Featured Brands"
            title="Names You Already Trust"
            subtitle="A curated selection of globally recognized fashion houses."
          />
        </div>

        <div className="relative mt-14 border-y border-line py-8">
          <div className="flex w-max animate-marquee gap-16">
            {[...FEATURED_BRANDS, ...FEATURED_BRANDS].map((brand, i) => (
              <Link
                key={`${brand}-${i}`}
                to={`/shop?brand=${encodeURIComponent(brand)}`}
                className="font-display text-3xl sm:text-4xl text-stone-light hover:text-ink transition-colors whitespace-nowrap"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-ink text-cream px-8 sm:px-14 py-16 sm:py-20 flex flex-col items-center text-center gap-6 overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-gold/10 blur-[100px]" />
          <span className="darbaar-mark text-[11px] tracking-wide-label uppercase text-gold-light">
            Fashion Darbaar
          </span>
          <h2 className="font-display text-3xl sm:text-5xl max-w-xl leading-tight">
            From home to wardrobe, in one WhatsApp message.
          </h2>
          <Link
            to="/shop"
            className="group mt-2 flex items-center gap-2 bg-gold-light text-ink px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-cream transition-colors duration-300"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
