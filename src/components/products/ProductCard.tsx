"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { formatPKR, calculateDiscountPercentage } from "@/lib/utils";
import { WhatsAppModal } from "./WhatsAppModal";
import { Star, MessageSquare, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  const discount = calculateDiscountPercentage(product.price, product.originalPrice);

  return (
    <>
      <div className="group relative bg-white rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1">
        {/* Image Section */}
        <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
              loading="lazy"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {discount > 0 && (
              <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                {discount}% OFF
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                <Sparkles className="w-3 h-3" /> Best Seller
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
              <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
                {product.category}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-gray-700">{product.rating}</span>
                <span className="text-gray-400">({product.reviewCount})</span>
              </div>
            </div>

            <Link href={`/products/${product.slug}`} className="block group-hover:text-emerald-800 transition">
              <h3 className="font-bold text-stone-900 text-sm sm:text-base leading-snug line-clamp-2">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <span className="text-base sm:text-lg font-black text-emerald-950">
                  {formatPKR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="ml-2 text-xs text-gray-400 line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded">
                COD Available
              </span>
            </div>

            <button
              onClick={() => setIsWhatsAppOpen(true)}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition"
            >
              <MessageSquare className="w-4 h-4 fill-current text-emerald-300" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>

      <WhatsAppModal
        product={product}
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />
    </>
  );
}
