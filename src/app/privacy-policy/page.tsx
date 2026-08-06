import type { Metadata } from "next";
import { STORE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Privacy Policy | ${STORE_CONFIG.name}`,
  description: "Read Al-Burhan Privacy Policy regarding customer information and data protection.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <h1 className="text-3xl font-bold font-serif text-stone-900 border-b border-stone-200 pb-4">
          Privacy Policy
        </h1>
        <div className="space-y-6 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
          <p>
            At <b>{STORE_CONFIG.fullName}</b> (&quot;Al-Burhan&quot;, &quot;we&quot;, &quot;our&quot;), accessible from <b>https://alburhanstore.pk</b>, protecting your personal privacy is one of our top priorities.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">1. Information We Collect</h2>
          <p>
            When you place an order via our website or WhatsApp integration, we collect essential delivery information including your Full Name, WhatsApp Mobile Number, Delivery Address, and City across Pakistan.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">2. How We Use Your Information</h2>
          <p>
            Your information is strictly used for order dispatch, courier delivery confirmation, Cash on Delivery processing, and customer support. We do not sell, rent, or trade customer contact details with third-party advertising companies.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">3. Data Security</h2>
          <p>
            We implement robust organizational safeguards to protect your personal details against unauthorized access, disclosure, or misuse.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">4. Contact Us</h2>
          <p>
            If you have questions about our Privacy Policy, please contact us at <b>{STORE_CONFIG.email}</b> or WhatsApp <b>{STORE_CONFIG.displayPhone}</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
