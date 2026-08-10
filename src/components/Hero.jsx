import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../config/store";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section ref={ref} className="relative min-h-[92vh] flex items-center overflow-hidden bg-ink">
      {/* ambient gold glows */}
      <motion.div
        style={{ y }}
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-gold/10 blur-[100px]"
      />
      <motion.div
        style={{ y }}
        className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-gold-dim/10 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto w-full px-5 sm:px-8 pt-32 pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div className="flex flex-col gap-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="darbaar-mark text-[11px] tracking-wide-label uppercase text-gold-light"
          >
            Bhopal &middot; Premium Fashion
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="font-display font-medium text-cream text-[13vw] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          >
            Your Style.
            <br />
            <span className="italic text-gold-light">Your Statement.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="text-cream/60 text-base sm:text-lg max-w-md leading-relaxed"
          >
            Discover premium shoes, watches, clothing and accessories from some of the
            world&rsquo;s most recognized brands &mdash; curated in Bhopal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <Link
              to="/shop"
              className="group flex items-center gap-2 bg-gold-light text-ink px-7 py-3.5 rounded-full text-sm tracking-wide hover:bg-cream transition-colors duration-300"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-cream/25 text-cream px-7 py-3.5 rounded-full text-sm tracking-wide hover:border-gold-light hover:text-gold-light transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              Order on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* floating showcase panel */}
        <motion.div
          style={{ opacity }}
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] rounded-3xl border border-cream/10 bg-gradient-to-br from-charcoal to-ink overflow-hidden">
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, var(--color-gold-light) 0px, var(--color-gold-light) 1px, transparent 1px, transparent 16px)",
              }}
            />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 rounded-full border border-gold-light/40 flex items-center justify-center">
                  <span className="font-display text-3xl text-gold-light">FD</span>
                </div>
                <span className="text-[11px] tracking-wide-label uppercase text-cream/40">
                  Curated Collection
                </span>
              </div>
            </motion.div>
            {/* floating accent chips */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-8 left-8 px-3 py-1.5 rounded-full bg-cream/90 text-[10px] tracking-wide-label uppercase text-ink"
            >
              Nike &middot; Puma &middot; Adidas
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 right-8 px-3 py-1.5 rounded-full bg-cream/90 text-[10px] tracking-wide-label uppercase text-ink"
            >
              Citizen &middot; Seiko &middot; Fossil
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
