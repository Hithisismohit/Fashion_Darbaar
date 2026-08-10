import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageCircle, Eye } from "lucide-react";
import ProductVisual from "./ProductVisual";
import { getWhatsAppLink, getProductWhatsAppMessage } from "../config/store";

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-2xl overflow-hidden bg-cream border border-line/70 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-shadow duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ProductVisual
          category={product.category}
          label={product.brand}
          seedKey={String(product.id)}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* quick actions on hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 flex gap-2 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 bg-cream/95 backdrop-blur text-ink text-xs tracking-wide py-2.5 rounded-full hover:bg-cream transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> View
          </Link>
          <a
            href={getWhatsAppLink(getProductWhatsAppMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#25D366] text-white text-xs tracking-wide py-2.5 rounded-full hover:brightness-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" /> Order
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-1 p-4">
        <span className="text-[10px] tracking-wide-label uppercase text-gold-dim">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="font-display text-lg text-ink leading-snug hover:text-gold-dim transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm text-stone">
            {product.price || "Price on request"}
          </span>
          <span className="text-[10px] uppercase tracking-wide text-stone-light">
            {product.availability || "Ask availability"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
