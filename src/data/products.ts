export interface Product {
  name: string;
  slug: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  category: string;
  stock: boolean;
  images: string[];
}

export const PRODUCTS: Product[] = [
  {
    name: "Premium Almonds",
    slug: "premium-almonds",
    description: "Naturally rich, crunchy almonds selected for freshness.",
    originalPrice: 2400,
    salePrice: 2200,
    category: "Nuts",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Whole Cashews",
    slug: "whole-cashews",
    description: "Creamy whole cashews with a delicate, naturally sweet taste.",
    originalPrice: 3200,
    salePrice: 0,
    category: "Nuts",
    stock: true,
    images: ["/category-img-1.png"],
  },
  {
    name: "Pistachios",
    slug: "pistachios",
    description: "Carefully selected pistachios, perfect for everyday snacking.",
    originalPrice: 3600,
    salePrice: 3400,
    category: "Nuts",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Akhrot Giri",
    slug: "walnuts",
    description: "Fresh walnut kernels with a rich flavour and satisfying crunch.",
    originalPrice: 2800,
    salePrice: 0,
    category: "Nuts",
    stock: true,
    images: ["/bestseller-1.png"],
  },
  {
    name: "Walnut Oil",
    slug: "walnut-oil",
    description: "Pure, cold-pressed walnut oil with a naturally rich aroma.",
    originalPrice: 3200,
    salePrice: 0,
    category: "Oil",
    stock: true,
    images: ["/walnut web.jfif"],
  },
  {
    name: "Zaitoon Oil",
    slug: "zaitoon-oil",
    description: "Pure olive oil, carefully extracted for everyday use.",
    originalPrice: 3200,
    salePrice: 0,
    category: "Oil",
    stock: true,
    images: ["/olive web.jfif"],
  },
  {
    name: "Shilajeet",
    slug: "shilajeet",
    description: "Authentic Himalayan Shilajeet resin, naturally purified.",
    originalPrice: 3600,
    salePrice: 0,
    category: "Shilajeet",
    stock: true,
    images: ["/pure-shilajeet.jpg"],
  },
  {
    name: "Golden Raisins",
    slug: "golden-raisins",
    description: "Naturally sweet, soft raisins for snacking and baking.",
    originalPrice: 1500,
    salePrice: 1350,
    category: "Dried Fruits",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Dried Apricots",
    slug: "dried-apricots",
    description: "Sweet and tangy dried apricots, packed for freshness.",
    originalPrice: 2200,
    salePrice: 0,
    category: "Dried Fruits",
    stock: true,
    images: ["/category-img-1.png"],
  },
  {
    name: "Premium Dates",
    slug: "premium-dates",
    description: "Soft, naturally sweet dates for a nourishing everyday snack.",
    originalPrice: 1800,
    salePrice: 1650,
    category: "Dried Fruits",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Mixed Dry Fruits",
    slug: "mixed-dry-fruits",
    description: "A satisfying mix of selected nuts and dried fruits.",
    originalPrice: 2600,
    salePrice: 0,
    category: "Dry Fruits",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Dried Apricots",
    slug: "dried-apricots1",
    description: "Sweet and tangy dried apricots, packed for freshness.",
    originalPrice: 2200,
    salePrice: 0,
    category: "Dried Fruits",
    stock: true,
    images: ["/category-img-1.png"],
  },
  {
    name: "Premium Dates",
    slug: "premium-dates1",
    description: "Soft, naturally sweet dates for a nourishing everyday snack.",
    originalPrice: 1800,
    salePrice: 1650,
    category: "Dried Fruits",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
  {
    name: "Mixed Dry Fruits",
    slug: "mixed-dry-fruits1",
    description: "A satisfying mix of selected nuts and dried fruits.",
    originalPrice: 2600,
    salePrice: 0,
    category: "Dry Fruits",
    stock: true,
    images: ["/dry-fruits.jpg"],
  },
];

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((product) => product.slug === slug);

export const getProductCategories = () =>
  Array.from(new Set(PRODUCTS.map((product) => product.category)));
