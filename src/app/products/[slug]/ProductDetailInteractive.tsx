"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { formatPKR, calculateDiscountPercentage } from "@/lib/utils";
import { WhatsAppModal } from "@/components/products/WhatsAppModal";
import { STORE_CONFIG } from "@/lib/constants";
import {
  Star,
  MessageSquare,
  ShieldCheck,
  Truck,
  CheckCircle,
  Sparkles,
} from "lucide-react";

interface ProductDetailInteractiveProps {
  product: Product;
}

export function ProductDetailInteractive({ product }: ProductDetailInteractiveProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants?.[0]?.options[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"features" | "specs" | "shipping">("features");

  const discount = calculateDiscountPercentage(product.price, product.originalPrice);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 font-sans">
        {/* Left Column: Image Gallery Viewer */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-inner group">
            <Image
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow z-10">
                {discount}% OFF
              </span>
            )}
            {product.isBestSeller && (
              <span className="absolute top-4 right-4 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow z-10">
                <Sparkles className="w-3.5 h-3.5" /> Best Seller
              </span>
            )}
          </div>

          {/* Thumbnail strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImage === idx
                      ? "border-emerald-800 ring-2 ring-emerald-800/30"
                      : "border-stone-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Order Box */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-xs text-stone-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-stone-900">{product.rating}</span>
                <span>({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900 leading-tight">
              {product.name}
            </h1>

            {/* Price Box */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-black text-emerald-950">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-stone-400 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                Cash on Delivery Available
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 mt-4 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Picker */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-6 space-y-3">
                {product.variants.map((v) => (
                  <div key={v.name}>
                    <label className="block text-xs font-bold text-stone-700 mb-2">
                      Select {v.name}:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {v.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setSelectedVariant(opt)}
                          className={`px-4 py-2 text-xs rounded-xl border font-semibold transition ${
                            selectedVariant === opt
                              ? "border-emerald-800 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-800/20"
                              : "border-stone-200 text-stone-700 hover:border-stone-300"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Quantity:
                </label>
                <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-stone-700 hover:bg-stone-200 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-5 text-sm font-bold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 text-stone-700 hover:bg-stone-200 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="pt-5">
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> In Stock ({product.stockCount} items remaining)
                </span>
              </div>
            </div>

            {/* Primary Order Action */}
            <div className="mt-8 space-y-3">
              <button
                onClick={() => setIsWhatsAppOpen(true)}
                className="w-full py-4 bg-emerald-900 hover:bg-emerald-950 text-white font-bold text-sm rounded-2xl shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-3 transition duration-200 transform active:scale-[0.99]"
              >
                <MessageSquare className="w-5 h-5 fill-current text-amber-400" />
                Order via WhatsApp (Cash on Delivery)
              </button>

              <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-xl flex items-center justify-around text-xs text-stone-600">
                <span className="flex items-center gap-1 font-medium">
                  <Truck className="w-4 h-4 text-emerald-700" /> Free Shipping &gt; Rs. 3,000
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" /> Pay COD Nationwide
                </span>
              </div>
            </div>
          </div>

          {/* Specs & Features Tabbed Section */}
          <div className="pt-6 border-t border-stone-200 space-y-4">
            <div className="flex border-b border-stone-200 gap-4 text-xs font-bold">
              <button
                onClick={() => setActiveTab("features")}
                className={`pb-2 transition ${
                  activeTab === "features"
                    ? "border-b-2 border-emerald-800 text-emerald-900"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Key Features
              </button>
              <button
                onClick={() => setActiveTab("specs")}
                className={`pb-2 transition ${
                  activeTab === "specs"
                    ? "border-b-2 border-emerald-800 text-emerald-900"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab("shipping")}
                className={`pb-2 transition ${
                  activeTab === "shipping"
                    ? "border-b-2 border-emerald-800 text-emerald-900"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Delivery & Returns
              </button>
            </div>

            {activeTab === "features" && (
              <ul className="space-y-2 text-xs text-stone-600">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "specs" && (
              <div className="space-y-2 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-1 border-b border-stone-100">
                    <span className="font-semibold text-stone-600">{key}:</span>
                    <span className="text-stone-900 font-bold">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-2 text-xs text-stone-600 leading-relaxed">
                <p>
                  🚚 <b>Delivery Time:</b> 2 to 4 working days across Pakistan (Karachi, Lahore, Islamabad, Peshawar, Faisalabad, Multan, Quetta).
                </p>
                <p>
                  📦 <b>Shipping Fee:</b> Rs. 250 flat fee. FREE delivery on orders over Rs. 3,000.
                </p>
                <p>
                  🔄 <b>7-Day Replacement:</b> Easy exchange policy for size issues or transit damages via WhatsApp.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <WhatsAppModal
        product={product}
        selectedVariant={selectedVariant}
        quantity={quantity}
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />
    </>
  );
}
