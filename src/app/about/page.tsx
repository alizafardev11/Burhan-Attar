import type { Metadata } from "next";
import Link from "next/link";
import { STORE_CONFIG } from "@/lib/constants";
import { Sparkles, ShieldCheck, Award, Heart, MessageSquare, ArrowRight } from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us | Al-Burhan Luxury Attar & Apparel",
  description:
    "Learn about Al-Burhan's commitment to Sunnah craftsmanship, 100% pure alcohol-free attars, Turkish velvet caps, and authentic Kashmiri Pashmina shawls.",
};

export default function AboutPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-16">
        {/* Header Hero Banner */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Our Story & Heritage
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 leading-tight">
            Preserving Sunnah Elegance Across Pakistan
          </h1>
          <p className="text-stone-600 text-xs sm:text-base leading-relaxed">
            Founded with a vision to deliver uncompromised purity and timeless dignity, Al-Burhan brings you hand-selected Islamic caps, hydro-distilled non-alcoholic attars, Egyptian cotton rumals, and royal Kashmiri Pashmina shawls.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif text-stone-900">
              Master Craftsmen
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Every Turkish Velvet Kufi and Omani Topi is stitched by generational artisans. Our Kashmiri Pashmina shawls are handwoven on traditional wooden looms in the valleys of Kashmir.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif text-stone-900">
              100% Halal & Pure
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Our attars are hydro-distilled 100% pure essential fragrance oils. We guarantee zero alcohol content, zero synthetic solvents, and long projection for prayer and daily wear.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif text-stone-900">
              Nationwide Trust
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We serve thousands of satisfied customers in Karachi, Lahore, Islamabad, Peshawar, Quetta, Multan, and all cities across Pakistan with Cash on Delivery and swift 2-4 day shipping.
            </p>
          </div>
        </div>

        {/* Story Narrative Box */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              The Al-Burhan Promise
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Authentic Ingredients, Transparent Orders
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
              We believe ordering premium Islamic apparel and fragrances should be seamless. That is why every product on Al-Burhan can be ordered in 30 seconds directly on WhatsApp with full Cash on Delivery nationwide.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/products"
                className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-full shadow flex items-center justify-center gap-2 transition"
              >
                Browse Our Catalog <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={generateQuickWhatsAppInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs rounded-full flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
                Talk to Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
