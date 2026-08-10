import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle } from "lucide-react";
import ProductVisual from "../components/ProductVisual";
import ProductGrid from "../components/ProductGrid";
import { getProductById, products } from "../data/products";
import { getWhatsAppLink, getProductWhatsAppMessage } from "../config/store";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="pt-40 pb-24 max-w-xl mx-auto px-5 text-center">
        <h1 className="font-display text-3xl text-ink mb-3">Product not found</h1>
        <p className="text-stone mb-8">This item may have been removed or the link is incorrect.</p>
        <button
          onClick={() => navigate("/shop")}
          className="bg-ink text-cream px-6 py-3 rounded-full text-sm"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-stone hover:text-ink transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden"
          >
            <ProductVisual category={product.category} label={product.brand} seedKey={String(product.id)} className="absolute inset-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <span className="text-[11px] tracking-wide-label uppercase text-gold-dim">{product.brand}</span>
            <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4 text-sm text-stone">
              <span className="capitalize">{product.category}</span>
              <span className="w-1 h-1 rounded-full bg-stone-light" />
              <span>{product.availability || "Ask availability"}</span>
            </div>

            <p className="text-lg text-ink/80">{product.price || "Price on request"}</p>

            <p className="text-stone leading-relaxed max-w-md">{product.description}</p>

            <a
              href={getWhatsAppLink(getProductWhatsAppMessage(product))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3.5 rounded-full text-sm tracking-wide hover:brightness-95 transition-all self-start"
            >
              <MessageCircle className="w-4 h-4" /> Order on WhatsApp
            </a>
          </motion.div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-2xl sm:text-3xl text-ink mb-8">You May Also Like</h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </div>
  );
}
