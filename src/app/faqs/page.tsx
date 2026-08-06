import type { Metadata } from "next";
import { FAQS } from "@/data/faqs";
import { JsonLdFaq } from "@/components/seo/JsonLdFaq";
import { Sparkles, HelpCircle, MessageSquare } from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs) | Al-Burhan",
  description:
    "Find answers regarding WhatsApp ordering, Cash on Delivery in Pakistan, 100% alcohol-free attars, and Pashmina authenticity.",
};

export default function FaqPage() {
  return (
    <>
      <JsonLdFaq faqs={FAQS} />

      <div className="py-16 bg-stone-50 font-sans min-h-screen">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Help Center
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900">
              Frequently Asked Questions
            </h1>
            <p className="text-stone-600 text-xs sm:text-sm max-w-lg mx-auto">
              Everything you need to know about our products, WhatsApp ordering flow, and nationwide Cash on Delivery.
            </p>
          </div>

          {/* Accordion Cards */}
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.id}
                className="group bg-white p-6 rounded-2xl border border-stone-200 shadow-sm transition [&_summary::-webkit-details-marker]:hidden cursor-pointer"
              >
                <summary className="flex items-center justify-between font-bold text-stone-900 text-sm sm:text-base">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-emerald-800 shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <span className="ml-4 shrink-0 font-serif text-xl group-open:-rotate-180 transition-transform">
                    ↓
                  </span>
                </summary>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-4 pt-4 border-t border-stone-100 pl-8 font-light">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          {/* Still Have Questions CTA */}
          <div className="bg-emerald-950 text-white p-8 rounded-3xl text-center space-y-4 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-serif">
              Still Have Questions?
            </h3>
            <p className="text-xs text-stone-300 max-w-md mx-auto font-light">
              Our customer care team is available on WhatsApp to answer any specific query regarding sizing, notes, or bulk delivery.
            </p>
            <a
              href={generateQuickWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm rounded-full shadow transition"
            >
              <MessageSquare className="w-4 h-4 fill-current text-slate-950" />
              Ask Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
