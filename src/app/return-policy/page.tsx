import type { Metadata } from "next";
import { STORE_CONFIG } from "@/lib/constants";
import { RotateCcw, ShieldCheck, MessageSquare } from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Return & Exchange Policy | ${STORE_CONFIG.name}`,
  description: "7-Day hassle-free return and exchange policy across Pakistan for size and damage replacements.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm">
        <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-serif text-stone-900">
              7-Day Return & Exchange Policy
            </h1>
            <p className="text-xs text-stone-500">Hassle-free replacement across Pakistan</p>
          </div>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
          <p>
            At <b>{STORE_CONFIG.fullName}</b>, customer satisfaction is our top priority. If you receive an incorrect size cap, damaged attar bottle, or wish to exchange a shawl, we offer a <b>7-Day Replacement Guarantee</b>.
          </p>

          <h2 className="text-base font-bold text-stone-900 font-serif">1. Eligibility Criteria</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>The item must be reported within 7 days of receiving your courier delivery.</li>
            <li>Caps and shawls must be unworn with original tags attached.</li>
            <li>Attar and perfume bottles must have at least 90% product remaining in original box.</li>
          </ul>

          <h2 className="text-base font-bold text-stone-900 font-serif">2. How to Request an Exchange</h2>
          <p>
            Simply send a WhatsApp message to <b>{STORE_CONFIG.displayPhone}</b> with your Order Name, Delivery Address, and a quick photo/video of the issue. Our representative will arrange a replacement parcel dispatch immediately!
          </p>

          <div className="pt-4">
            <a
              href={generateQuickWhatsAppInquiryLink("Exchange Request")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-900 text-white font-bold text-xs rounded-full shadow hover:bg-emerald-950 transition"
            >
              <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
              Request Exchange on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
