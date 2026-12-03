"use client";

import { use, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield,
  Truck,
  Leaf,
  Zap,
  Brain,
  Activity,
  ArrowLeft,
  ShoppingBag,
  Zap as ZapIcon,
  ChevronRight,
  Sparkles,
  Award,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/context/CartContext";
import FlyToCart from "@/components/common/FlyToCart";
import { ScallopedDiscountBadge } from "@/components/cards/ProductCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const product = getProductBySlug(slug) ?? null;
  const [activeImage, setActiveImage] = useState<string>(
    product?.images[0] || "",
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // Cart Context parameters
  const { addItem, cartIconRef } = useCart();
  const addToCartBtnRef = useRef<HTMLButtonElement>(null);
  const [flyTrigger, setFlyTrigger] = useState(0);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addItem({
      id: product.slug,
      name: product.name,
      price: product.salePrice || product.originalPrice,
      imageSrc: product.images?.[0] || "/product-page-pic.png",
      quantity,
    });
    setFlyTrigger((t) => t + 1);

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  }, [product, addItem, quantity]);

  const handleBuyNow = useCallback(() => {
    if (!product) return;
    addItem({
      id: product.slug,
      name: product.name,
      price: product.salePrice || product.originalPrice,
      imageSrc: product.images?.[0] || "/product-page-pic.png",
      quantity,
    });
    router.push("/cart");
  }, [product, addItem, quantity, router]);

  if (!product) {
    return (
      <div className="w-full bg-[#fcf9f6] min-h-screen text-zinc-900 flex flex-col items-center justify-center py-24 px-4">
        <div className="max-w-md w-full bg-white border border-zinc-200 p-8 rounded-2xl shadow-sm text-center">
          <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 mx-auto mb-4 font-bold text-lg">
            !
          </div>
          <h2 className="text-xl font-serif text-zinc-900 mb-2">
            Product Not Found
          </h2>
          <p className="text-xs text-zinc-500 font-light mb-6 leading-relaxed">
            The requested product does not exist or has been removed.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#312117] hover:bg-[#432f22] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : ["/product-page-pic.png"];

  const isSale =
    product.salePrice > 0 && product.salePrice < product.originalPrice;
  const discountPercent = isSale
    ? Math.round(
      ((product.originalPrice - product.salePrice) / product.originalPrice) *
      100,
    )
    : 0;

  const premiumBenefits = [
    {
      icon: <Zap className="w-5 h-5 text-[#312117]" />,
      title: "Sustained Vitality",
      desc: "Naturally boosts ATP production, providing a clean energy lift without the jitters associated with caffeine or synthetic stimulants.",
    },
    {
      icon: <Brain className="w-5 h-5 text-[#312117]" />,
      title: "Cognitive Clarity",
      desc: "Rich in fulvic acid, known for its neuroprotective properties and ability to enhance mental focus and long-term memory.",
    },
    {
      icon: <Activity className="w-5 h-5 text-[#312117]" />,
      title: "Cellular Recovery",
      desc: "Contains over 85 trace minerals that support the body's natural healing processes and optimize nutrient absorption.",
    },
  ];

  return (
    <div className="w-full bg-[#fcf9f6] min-h-screen text-zinc-900 pb-24 text-left">
      <FlyToCart
        originEl={addToCartBtnRef.current}
        targetEl={cartIconRef.current}
        imageSrc={product.images?.[0] || "/product-page-pic.png"}
        trigger={flyTrigger}
      />

      {/* Main Product Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        {/* Sleek Breadcrumb Header Bar */}
        <nav className="flex items-center gap-2 text-xs text-zinc-400 font-light mb-8">
          <Link href="/" className="hover:text-zinc-800 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-300" />
          <Link href="/shop" className="hover:text-zinc-800 transition-colors">
            Shop
          </Link>
          {product.category && (
            <>
              <ChevronRight className="w-3 h-3 text-zinc-300" />
              <span className="text-zinc-500 font-medium">
                {product.category}
              </span>
            </>
          )}
          <ChevronRight className="w-3 h-3 text-zinc-300" />
          <span className="text-zinc-800 font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-start">
          {/* Left Media Gallery Column */}
          <div className="space-y-4">
            <div className="relative w-full aspect-square bg-[#f5efe9]/40 rounded-2xl overflow-hidden border border-zinc-200/70 shadow-xs group">
              <Image
                src={activeImage || galleryImages[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating Quality Overlay Badges */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-md text-[#312117] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-zinc-200/50 shadow-2xs flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-600 fill-amber-600" /> Premium Organic
                </span>
              </div>

              {isSale && (
                <div className="absolute top-2 right-2 z-10">
                  <ScallopedDiscountBadge percent={discountPercent} />
                </div>
              )}
            </div>

            {/* Gallery Thumbnails Strip */}
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {galleryImages.slice(0, 5).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative aspect-square bg-[#f5efe9]/30 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${activeImage === img
                      ? "border-[#312117] ring-2 ring-[#312117]/20 scale-102"
                      : "border-zinc-200 hover:border-zinc-400"
                      }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="10vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Information Column */}
          <div className="flex flex-col pt-1">
            {/* Category & Stock Status Pill */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#4a6b36] bg-[#e2f0d9] border border-[#4a6b36]/20 px-3.5 py-1 rounded-full uppercase inline-flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${product.stock ? "bg-emerald-500 animate-pulse" : "bg-red-400"}`} />
                {product.category || "Organic"} • {product.stock ? "IN STOCK" : "OUT OF STOCK"}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-tight text-zinc-900 mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Price Display Block */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#312117]">
                Rs. {Math.round(product.salePrice || product.originalPrice).toLocaleString()}
              </span>
              {isSale && (
                <span className="line-through text-stone-400 text-base font-light">
                  Rs. {Math.round(product.originalPrice).toLocaleString()}
                </span>
              )}
            </div>

            {/* Description Paragraph */}
            <p className="text-zinc-600 text-sm sm:text-base font-light leading-relaxed mb-8 border-b border-zinc-200/60 pb-8 text-balance">
              {product.description ||
                "Handcrafted from pure, ethically sourced organic ingredients. Formulated to provide optimal health benefits with zero synthetic additives."}
            </p>

            {/* Quantity Selector Stepper */}
            <div className="mb-6">
              <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase block mb-3">
                Select Quantity
              </label>
              <div className="flex items-center border border-zinc-300 rounded-lg w-fit bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  data-no-ripple="true"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:text-zinc-950 text-base font-medium rounded-md transition-colors cursor-pointer select-none"
                >
                  -
                </button>
                <span className="w-10 text-center text-sm font-semibold select-none text-zinc-800">
                  {quantity}
                </span>
                <button
                  type="button"
                  data-no-ripple="true"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:text-zinc-950 text-base font-medium rounded-md transition-colors cursor-pointer select-none"
                >
                  +
                </button>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="space-y-3 mb-8">
              <button
                ref={addToCartBtnRef}
                onClick={handleAddToCart}
                disabled={!product.stock}
                data-hover-bg="#d4a373"
                data-hover-text="#312117"
                className={`
                  w-full py-4 text-xs font-semibold uppercase tracking-widest rounded-lg shadow-md
                  transition-colors duration-200 cursor-pointer
                  flex items-center justify-center gap-2.5
                  ${product.stock
                    ? "bg-[#312117] text-white shadow-zinc-800/10"
                    : "bg-zinc-300 text-zinc-500 cursor-not-allowed"
                  }
                `}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {addedToCart
                    ? "Added to Cart ✓"
                    : product.stock
                      ? "Add to Cart"
                      : "Out of Stock"}
                </span>
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.stock}
                data-hover-bg="#312117"
                data-hover-text="#ffffff"
                className={`
                  w-full py-4 border border-zinc-300/80 text-xs font-semibold uppercase tracking-widest
                  rounded-lg transition-colors duration-200 cursor-pointer
                  flex items-center justify-center gap-2.5
                  ${product.stock
                    ? "bg-[#f5efe9]/60 text-[#312117]"
                    : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                  }
                `}
              >
                <ZapIcon className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Organic Trust Features Grid */}
            <div className="grid grid-cols-2 gap-3 border-t border-zinc-200/60 pt-6">
              {[
                {
                  icon: <Leaf className="w-4 h-4 text-[#4a6b36]" />,
                  title: "100% Organic",
                  subtitle: "Pure natural origin",
                },
                {
                  icon: <Truck className="w-4 h-4 text-[#4a6b36]" />,
                  title: "Fast Delivery",
                  subtitle: "Nationwide 24-48 Hours",
                },
                {
                  icon: <Shield className="w-4 h-4 text-[#4a6b36]" />,
                  title: "Lab Certified",
                  subtitle: "Rigorously tested",
                },
                {
                  icon: <Award className="w-4 h-4 text-[#4a6b36]" />,
                  title: "Ethically Sourced",
                  subtitle: "Fair harvest practices",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 border border-zinc-200/60 p-3.5 rounded-xl flex items-center gap-3 shadow-3xs"
                >
                  <div className="p-2 bg-[#f5efe9] rounded-lg shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-800 block">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-light block">
                      {item.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Middle Benefits Section */}
      <section className="w-full border-t border-zinc-200/60 mt-20 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#4a6b36] uppercase block mb-2">
            Why Choose Aureum Naturals
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif tracking-tight text-zinc-900 mb-12">
            Traditional Wisdom, Modern Purity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {premiumBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white border border-zinc-200/60 p-8 rounded-2xl text-left shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col items-start hover:-translate-y-1"
              >
                <div className="p-3.5 bg-[#f5efe9] rounded-xl mb-6 shadow-3xs">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-serif text-zinc-900 mb-2 tracking-wide">
                  {benefit.title}
                </h3>
                <p className="text-zinc-500 text-xs sm:text-sm font-light leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
