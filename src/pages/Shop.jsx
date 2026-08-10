import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProductGrid from "../components/ProductGrid";
import { products, CATEGORIES, BRANDS_BY_CATEGORY } from "../data/products";

const ALL = "all";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = params.get("category") || ALL;
  const brand = params.get("brand") || ALL;

  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(params);
      if (search) next.set("search", search); else next.delete("search");
      setParams(next, { replace: true });
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const availableBrands = useMemo(() => {
    if (category === ALL) {
      return [...new Set(Object.values(BRANDS_BY_CATEGORY).flat())];
    }
    return BRANDS_BY_CATEGORY[category] || [];
  }, [category]);

  const setCategory = (id) => {
    const next = new URLSearchParams(params);
    if (id === ALL) next.delete("category"); else next.set("category", id);
    next.delete("brand");
    setParams(next);
  };

  const setBrand = (b) => {
    const next = new URLSearchParams(params);
    if (b === ALL) next.delete("brand"); else next.set("brand", b);
    setParams(next);
  };

  const resetFilters = () => {
    setParams({});
    setSearch("");
    setSort("default");
  };

  const filtered = useMemo(() => {
    let list = products;
    if (category !== ALL) list = list.filter((p) => p.category === category);
    if (brand !== ALL) list = list.filter((p) => p.brand === brand);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc" || sort === "price-desc") {
      list = [...list].sort((a, b) => {
        const av = a.price ? parseFloat(String(a.price).replace(/[^\d.]/g, "")) : Infinity;
        const bv = b.price ? parseFloat(String(b.price).replace(/[^\d.]/g, "")) : Infinity;
        return sort === "price-asc" ? av - bv : bv - av;
      });
    } else if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [category, brand, search, sort]);

  const hasActiveFilters = category !== ALL || brand !== ALL || search || sort !== "default";

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Catalog"
          title="Shop Premium Fashion"
          subtitle="Explore our curated collection of branded fashion and lifestyle products."
        />

        {/* Search + sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mt-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-light" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="w-full rounded-full border border-line bg-cream pl-11 pr-4 py-3 text-sm text-ink placeholder:text-stone-light focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-cream px-4 py-3 text-sm text-ink focus:outline-none focus:border-gold transition-colors sm:w-56"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A–Z</option>
          </select>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-5 py-3 text-sm text-ink"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-10 mt-8">
          {/* Sidebar filters */}
          <aside className="hidden lg:flex flex-col gap-8 sticky top-28 self-start">
            <FilterBlock
              title="Category"
              options={[{ id: ALL, label: "All" }, ...CATEGORIES]}
              activeId={category}
              onSelect={setCategory}
            />
            <FilterBlock
              title="Brand"
              options={[{ id: ALL, label: "All" }, ...availableBrands.map((b) => ({ id: b, label: b }))]}
              activeId={brand}
              onSelect={setBrand}
            />
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 text-xs tracking-wide-label uppercase text-gold-dim hover:text-ink transition-colors self-start"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
              </button>
            )}
          </aside>

          {/* Mobile filter drawer */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="flex flex-col gap-6 border border-line rounded-2xl p-5 bg-cream">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">Filters</span>
                    <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <FilterBlock
                    title="Category"
                    options={[{ id: ALL, label: "All" }, ...CATEGORIES]}
                    activeId={category}
                    onSelect={setCategory}
                  />
                  <FilterBlock
                    title="Brand"
                    options={[{ id: ALL, label: "All" }, ...availableBrands.map((b) => ({ id: b, label: b }))]}
                    activeId={brand}
                    onSelect={setBrand}
                  />
                  {hasActiveFilters && (
                    <button
                      onClick={resetFilters}
                      className="flex items-center gap-2 text-xs tracking-wide-label uppercase text-gold-dim self-start"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <p className="text-sm text-stone mb-6">{filtered.length} product{filtered.length !== 1 && "s"}</p>
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterBlock({ title, options, activeId, onSelect }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-[11px] tracking-wide-label uppercase text-stone">{title}</h4>
      <div className="flex flex-wrap lg:flex-col gap-2 lg:gap-1">
        {options.map((opt) => {
          const isActive = opt.id === activeId || opt.label === activeId;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`text-left text-sm px-3.5 py-2 rounded-full lg:rounded-md transition-colors ${
                isActive
                  ? "bg-ink text-cream lg:bg-transparent lg:text-gold-dim lg:font-medium"
                  : "bg-cream border border-line text-stone lg:border-none lg:bg-transparent hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
