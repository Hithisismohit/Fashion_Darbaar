// -----------------------------------------------------------------------
// PRODUCT DATA
// Sample catalog so the storefront can be previewed end-to-end. Prices
// and stock status are intentionally left blank (null) rather than
// invented — the UI shows "Price on request" / "Ask for availability"
// until the owner fills in real figures here.
// -----------------------------------------------------------------------

export const CATEGORIES = [
  { id: "shoes", label: "Shoes", icon: "Footprints" },
  { id: "watches", label: "Watches", icon: "Watch" },
  { id: "tshirts", label: "T-Shirts", icon: "Shirt" },
  { id: "clothing", label: "Clothing", icon: "Shirt" },
  { id: "accessories", label: "Accessories", icon: "Gem" },
];

export const BRANDS_BY_CATEGORY = {
  shoes: ["Nike", "Puma", "Adidas", "Other Premium Brands"],
  watches: ["Citizen", "Seiko", "Casio", "Fossil", "Other Premium Watch Brands"],
  tshirts: ["Nike", "Puma", "Adidas", "Levi's", "Other Premium Brands"],
  clothing: ["Nike", "Puma", "Adidas", "Levi's", "Other Premium Brands"],
  accessories: ["Gucci", "Other Premium Brands"],
};

export const FEATURED_BRANDS = [
  "Nike", "Puma", "Adidas", "Citizen", "Seiko", "Casio", "Fossil", "Gucci", "Levi's",
];

export const products = [
  {
    id: 1,
    name: "Nike Air Sneakers",
    brand: "Nike",
    category: "shoes",
    price: null,
    availability: null,
    description: "Premium lifestyle sneakers designed for everyday comfort and modern style.",
  },
  {
    id: 2,
    name: "Puma Running Shoes",
    brand: "Puma",
    category: "shoes",
    price: null,
    availability: null,
    description: "Lightweight running shoes built for a smooth, responsive stride.",
  },
  {
    id: 3,
    name: "Adidas Lifestyle Sneakers",
    brand: "Adidas",
    category: "shoes",
    price: null,
    availability: null,
    description: "Everyday sneakers that pair street-ready looks with all-day comfort.",
  },
  {
    id: 4,
    name: "Citizen Classic Watch",
    brand: "Citizen",
    category: "watches",
    price: null,
    availability: null,
    description: "A timeless dial and refined case for everyday and special occasions.",
  },
  {
    id: 5,
    name: "Seiko Premium Watch",
    brand: "Seiko",
    category: "watches",
    price: null,
    availability: null,
    description: "Precision craftsmanship with a understated, versatile design.",
  },
  {
    id: 6,
    name: "Casio Classic Watch",
    brand: "Casio",
    category: "watches",
    price: null,
    availability: null,
    description: "A dependable everyday watch with clean, minimal styling.",
  },
  {
    id: 7,
    name: "Fossil Men's Watch",
    brand: "Fossil",
    category: "watches",
    price: null,
    availability: null,
    description: "Vintage-inspired detailing with a durable, modern build.",
  },
  {
    id: 8,
    name: "Premium Cotton T-Shirt",
    brand: "Nike",
    category: "tshirts",
    price: null,
    availability: null,
    description: "Soft, breathable cotton tee with a relaxed, everyday fit.",
  },
  {
    id: 9,
    name: "Classic Logo T-Shirt",
    brand: "Puma",
    category: "tshirts",
    price: null,
    availability: null,
    description: "A wardrobe staple with a clean logo print and easy fit.",
  },
  {
    id: 10,
    name: "Essential Denim Jacket",
    brand: "Levi's",
    category: "clothing",
    price: null,
    availability: null,
    description: "A durable, classic-cut denim jacket for year-round layering.",
  },
  {
    id: 11,
    name: "Tailored Track Jacket",
    brand: "Adidas",
    category: "clothing",
    price: null,
    availability: null,
    description: "Sport-luxe silhouette with a tailored fit and clean finish.",
  },
  {
    id: 12,
    name: "Premium Fashion Accessory",
    brand: "Gucci",
    category: "accessories",
    price: null,
    availability: null,
    description: "A refined accessory piece to complete a considered look.",
  },
  {
    id: 13,
    name: "Leather Belt",
    brand: "Other Premium Brands",
    category: "accessories",
    price: null,
    availability: null,
    description: "Full-grain leather belt with a polished buckle finish.",
  },
];

export function getProductById(id) {
  return products.find((p) => String(p.id) === String(id));
}
