import type { Metadata } from "next";
import { STORE_CONFIG } from "@/lib/constants";
import { Truck, ShieldCheck, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: `Nationwide Shipping Policy | ${STORE_CONFIG.name}`,
  description: "Learn about 2-4 day express delivery across Pakistan and Free Shipping threshold over Rs. 3,000.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-serif text-stone-900">
              Nationwide Shipping Policy
            </h1>
            <p className="text-xs text-stone-500">Fast 2-4 Day Delivery Across Pakistan</p>
          </div>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
          <p>
            We ship to all cities, towns, and regions across Pakistan using top express courier partners (TCS, Leopards, M&P, Trax).
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">1. Delivery Timeline</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><b>Major Cities (Lahore, Karachi, Islamabad, Rawalpindi):</b> 2 to 3 Working Days.</li>
            <li><b>Other Regional Cities & Towns:</b> 3 to 4 Working Days.</li>
          </ul>

          <h2 className="text-base font-bold text-stone-900 font-serif">2. Shipping Charges</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Standard Nationwide Flat Rate: <b>Rs. 250</b>.</li>
            <li><b>FREE Nationwide Shipping:</b> Automatically applied on all orders of <b>Rs. 3,000 or higher</b>!</li>
          </ul>

          <h2 className="text-base font-bold text-stone-900 font-serif">3. Cash on Delivery (COD)</h2>
          <p>
            You pay the courier delivery rider when your parcel is delivered to your doorstep. You will receive a tracking link via SMS/WhatsApp as soon as your order is dispatched.
          </p>
        </div>
      </div>
    </div>
  );
}
