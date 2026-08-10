import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-2">
        <p className="font-display text-2xl text-ink">No products match your filters</p>
        <p className="text-stone text-sm">Try clearing a filter or searching a different term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  );
}
