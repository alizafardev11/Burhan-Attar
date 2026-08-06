"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { PAKISTAN_CITIES, STORE_CONFIG } from "@/lib/constants";
import { formatPKR } from "@/lib/utils";
import { generateWhatsAppOrderLink } from "@/lib/whatsapp";
import { X, MessageSquare, ShieldCheck, Truck, Sparkles } from "lucide-react";

interface WhatsAppModalProps {
  product: Product;
  selectedVariant?: string;
  quantity?: number;
  isOpen: boolean;
  onClose: () => void;
}

export function WhatsAppModal({
  product,
  selectedVariant,
  quantity = 1,
  isOpen,
  onClose,
}: WhatsAppModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [city, setCity] = useState("Lahore");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!customerPhone.trim() || customerPhone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    const whatsappUrl = generateWhatsAppOrderLink({
      productName: product.name,
      quantity,
      price: product.price,
      selectedVariant,
      customerName,
      customerPhone,
      city,
      address,
    });

    window.open(whatsappUrl, "_blank");
    onClose();
  };

  const totalPrice = product.price * quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-emerald-100 my-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-emerald-200 hover:text-white bg-emerald-800/50 hover:bg-emerald-800 rounded-full p-1.5 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-400" /> Instant WhatsApp Checkout
          </div>
          <h3 className="text-xl font-bold text-white">Complete Your Order</h3>
          <p className="text-emerald-100/90 text-xs mt-1">
            No credit card needed! Pay via Cash on Delivery when courier arrives.
          </p>
        </div>

        {/* Product Summary Pill */}
        <div className="bg-emerald-50/60 p-4 border-b border-emerald-100 flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-emerald-200 shadow-sm shrink-0">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-emerald-950 text-sm truncate">{product.name}</h4>
            <div className="flex items-center gap-2 text-xs text-emerald-800 mt-0.5">
              <span>Qty: <b>{quantity}</b></span>
              {selectedVariant && (
                <span className="bg-emerald-200/60 text-emerald-900 px-2 py-0.5 rounded text-[11px] font-medium">
                  {selectedVariant}
                </span>
              )}
            </div>
            <div className="text-emerald-900 font-bold text-sm mt-1">
              Total: <span className="text-emerald-700">{formatPKR(totalPrice)}</span>
              {totalPrice >= STORE_CONFIG.freeShippingThreshold ? (
                <span className="ml-2 text-[11px] font-semibold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">
                  Free Shipping 🎉
                </span>
              ) : (
                <span className="ml-2 text-[11px] text-gray-500 font-normal">
                  + {formatPKR(STORE_CONFIG.shippingFee)} Delivery
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 font-sans">
          {error && (
            <div className="bg-red-50 text-red-700 text-xs p-3 rounded-lg border border-red-200 font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Syed Ahmed"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                setError("");
              }}
              className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                WhatsApp Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 03342221093"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  setError("");
                }}
                className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                City <span className="text-red-500">*</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition outline-none bg-white"
              >
                {PAKISTAN_CITIES.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Delivery Address <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={2}
              placeholder="House/Apartment #, Street, Area/Sector..."
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setError("");
              }}
              className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition outline-none resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-xl shadow-lg shadow-emerald-700/20 flex items-center justify-center gap-2 transition duration-200 transform active:scale-[0.99]"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              Confirm & Order on WhatsApp
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-emerald-600" /> Nationwide 2-4 Days
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Cash on Delivery
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
