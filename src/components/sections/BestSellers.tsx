// components/BestSellers.tsx
import Link from "next/link";
import BestSellerCard, { BestSeller } from "../cards/BestSellerCard";
import { getProductBySlug } from "@/data/products";

const BEST_SELLER_SLUGS = [
  "walnuts",
  "walnut-oil",
  "zaitoon-oil",
  "shilajeet",
] as const;

const BEST_SELLERS: BestSeller[] = BEST_SELLER_SLUGS.map((slug, index) => {
  const product = getProductBySlug(slug);
  if (!product) {
    throw new Error(`Best seller "${slug}" is missing from the product catalog.`);
  }

  return {
    id: product.slug,
    name: product.name,
    description: product.description,
    price: product.salePrice || product.originalPrice,
    imageSrc: product.images[0],
    badge: {
      text: product.category,
      type: index === 3 ? "bestseller" : "organic",
    },
  };
});

export default function BestSellers() {
  return (
    <section className="w-full bg-[#fcf9f6] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-between items-end mb-10 border-b border-zinc-200/60 pb-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif text-zinc-900 tracking-tight mb-2">
              Best Sellers
            </h2>
            <p className="text-sm text-zinc-500 font-light">
              Our most requested organic treasures.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold tracking-widest uppercase text-zinc-900 border-b border-zinc-900 pb-1 hover:text-zinc-600 hover:border-zinc-400 transition-colors duration-300 whitespace-nowrap"
          >
            View All
          </Link>
        </div>

        {/* Dynamic Responsive 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {BEST_SELLERS.map((product) => (
            <BestSellerCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
