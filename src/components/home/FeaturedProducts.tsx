"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCategory } from "@/types/product";
import { ArrowRight, Sparkles } from "lucide-react";

export function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filterTabs = [
    { id: "all", label: "Best Sellers" },
    { id: "caps", label: "Islamic Caps" },
    { id: "attar", label: "Attar & Perfumes" },
    { id: "rumal", label: "Rumals" },
    { id: "shawls", label: "Kashmiri Shawls" },
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategory === "all") return p.isFeatured || p.isBestSeller;
    if (activeCategory === "attar") return p.category === "attar" || p.category === "perfumes";
    return p.category === activeCategory;
  }).slice(0, 8);

  return (
    <section className="py-16 sm:py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" /> Curated Essentials
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">
              Best Selling Products
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm">
              Hand-picked customer favorites across Pakistan with Cash on Delivery available.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition duration-200 ${
                  activeCategory === tab.id
                    ? "bg-emerald-900 text-white shadow-md"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm rounded-full shadow transition duration-200"
          >
            <span>Browse All 16+ Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
