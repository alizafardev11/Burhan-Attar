import type { Metadata } from "next";
import { STORE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${STORE_CONFIG.name}`,
  description: "Terms and Conditions of purchasing from Al-Burhan Luxury Attar & Apparel.",
};

export default function TermsPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <h1 className="text-3xl font-bold font-serif text-stone-900 border-b border-stone-200 pb-4">
          Terms & Conditions
        </h1>
        <div className="space-y-6 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
          <p>
            Welcome to <b>{STORE_CONFIG.fullName}</b>. By accessing our website or placing an order via our WhatsApp service, you agree to comply with the following terms.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">1. Cash on Delivery Orders</h2>
          <p>
            For Cash on Delivery orders across Pakistan, customers are obligated to provide a valid delivery address and active mobile number. Order dispatch is verified via phone call or WhatsApp message prior to courier handover.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">2. Product Descriptions & Pricing</h2>
          <p>
            All prices are listed in Pakistani Rupees (Rs.). We strive to portray accurate images, volume specifications, and size charts for all Islamic Caps, Attars, Rumals, and Pashmina Shawls.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">3. Intellectual Property</h2>
          <p>
            All brand graphics, product descriptions, logos, and custom photography are the property of {STORE_CONFIG.fullName}.
          </p>
        </div>
      </div>
    </div>
  );
}
