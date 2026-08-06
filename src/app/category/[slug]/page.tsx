import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { STORE_CONFIG } from "@/lib/constants";
import { Sparkles, ShieldCheck, Truck } from "lucide-react";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = CATEGORIES.find((c) => c.slug === resolvedParams.slug);
  if (!category) return {};

  return {
    title: `${category.name} | ${STORE_CONFIG.name}`,
    description: category.description,
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = CATEGORIES.find((c) => c.slug === resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => {
    if (category.slug === "attar") {
      return p.category === "attar" || p.category === "perfumes";
    }
    return p.category === category.slug;
  });

  return (
    <div className="py-12 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Banner Card */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white p-8 sm:p-12 mb-12 shadow-xl">
          <Image
            src={category.image}
            alt={category.name}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/80 text-amber-400 text-xs font-bold uppercase tracking-wider border border-emerald-700/60">
              <Sparkles className="w-3.5 h-3.5" /> {category.tagline}
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-serif text-white">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              {category.description}
            </p>
            <div className="pt-2 flex items-center gap-6 text-xs text-emerald-300">
              <span className="flex items-center gap-1">
                <Truck className="w-4 h-4 text-amber-400" /> Free Delivery over Rs. 3,000
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Cash on Delivery Nationwide
              </span>
            </div>
          </div>
        </div>

        {/* Product Grid Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold font-serif text-stone-900">
              {category.name} Products
            </h2>
            <p className="text-xs text-stone-600">
              Showing {categoryProducts.length} authentic handcrafted products
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
