import { Link } from "react-router-dom";
import { MessageCircle, Mail } from "lucide-react";
import { STORE_NAME, STORE_TAGLINE, STORE_CITY, EMAIL_ADDRESS, SOCIAL_LINKS, getWhatsAppLink } from "../config/store";
import { CATEGORIES } from "../data/products";

// Simple generic glyphs (not brand logos) to avoid trademarked iconography.
function InstagramGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M14 21v-8h2.5l.5-3H14V8.2c0-.9.3-1.7 1.8-1.7H17V3.9c-.3 0-1.4-.1-2.6-.1C11.9 3.8 10 5.5 10 8v2H7.5v3H10v8h4z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          <div className="col-span-2">
            <span className="font-display text-2xl text-cream">{STORE_NAME}</span>
            <p className="text-sm text-cream/50 mt-2 italic">{STORE_TAGLINE}</p>
            <div className="flex gap-3 mt-6">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-cream/15 hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <InstagramGlyph className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-cream/15 hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <FacebookGlyph className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] tracking-wide-label uppercase text-gold-light mb-4">Explore</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link to="/" className="hover:text-cream transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-cream transition-colors">Shop</Link></li>
              <li><Link to="/about" className="hover:text-cream transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-cream transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-wide-label uppercase text-gold-light mb-4">Categories</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/shop?category=${c.id}`} className="hover:text-cream transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-wide-label uppercase text-gold-light mb-4">Contact</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>{STORE_CITY}</li>
              <li>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cream transition-colors">
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_ADDRESS}`} className="flex items-center gap-2 hover:text-cream transition-colors break-all">
                  <Mail className="w-3.5 h-3.5 shrink-0" /> {EMAIL_ADDRESS}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="darbaar-mark w-full justify-center my-10 opacity-40" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>© 2026 {STORE_NAME}. All Rights Reserved.</p>
          <p>Bhopal, Madhya Pradesh · India</p>
        </div>
      </div>
    </footer>
  );
}
