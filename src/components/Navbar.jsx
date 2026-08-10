import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle, ShoppingBag } from "lucide-react";
import { getWhatsAppLink, STORE_NAME } from "../config/store";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-line)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-20">
        <Link to="/" className="flex flex-col leading-none group" onClick={() => setOpen(false)}>
          <span className="font-display text-xl sm:text-2xl tracking-tight text-ink group-hover:text-gold-dim transition-colors">
            {STORE_NAME}
          </span>
          <span className="text-[9px] tracking-wide-label uppercase text-stone mt-0.5">
            Since Bhopal
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative text-sm tracking-wide transition-colors py-1 ${
                  isActive ? "text-ink" : "text-stone hover:text-ink"
                } after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-gold after:transition-all ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-stone hover:text-ink transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            WhatsApp
          </a>
          <button
            onClick={() => navigate("/shop")}
            className="flex items-center gap-2 bg-ink text-cream text-sm px-5 py-2.5 rounded-full hover:bg-gold-dim transition-colors duration-300"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            Shop Now
          </button>
        </div>

        <button
          className="md:hidden text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-paper border-t border-line"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-lg font-display py-3 border-b border-line/70 ${
                      isActive ? "text-gold-dim" : "text-ink"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="flex flex-col gap-3 mt-5">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-ink/15 text-ink text-sm px-5 py-3 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Order
                </a>
                <button
                  onClick={() => { setOpen(false); navigate("/shop"); }}
                  className="flex items-center justify-center gap-2 bg-ink text-cream text-sm px-5 py-3 rounded-full"
                >
                  <ShoppingBag className="w-4 h-4" /> Shop Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
