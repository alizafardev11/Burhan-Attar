"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 text-white overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-amber-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" /> Premium Islamic Lifestyle Store in Pakistan
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif text-white leading-[1.15] tracking-tight">
            Authentic Elegance. <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              Sunnah Craftsmanship.
            </span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
            Discover handcrafted Turkish Velvet Kufis, 100% pure alcohol-free concentrated attars, soft cotton rumals, and authentic Kashmiri Pashmina shawls delivered nationwide with Cash on Delivery.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-sm rounded-full shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition duration-200"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={generateQuickWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700/60 text-white font-bold text-sm rounded-full shadow flex items-center justify-center gap-2 transition duration-200 backdrop-blur-sm"
            >
              <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
              Order via WhatsApp
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="pt-6 border-t border-emerald-900/50 grid grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0">
            <div>
              <span className="block text-white font-bold text-sm sm:text-base">100% Halal</span>
              <span className="text-[11px] text-emerald-300/80">0% Alcohol Oils</span>
            </div>
            <div>
              <span className="block text-white font-bold text-sm sm:text-base">Cash on Delivery</span>
              <span className="text-[11px] text-emerald-300/80">All Pakistan Cities</span>
            </div>
            <div>
              <span className="block text-white font-bold text-sm sm:text-base">Express Shipping</span>
              <span className="text-[11px] text-emerald-300/80">2-4 Working Days</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Feature Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md bg-slate-900 p-4 sm:p-6 rounded-3xl border border-emerald-800 shadow-2xl">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-900">
              <Image
                src="/images/products/attar-1.jpg"
                alt="Al-Burhan Attar & Cap Showcase"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-4 inset-x-4 p-4 bg-slate-950/90 rounded-xl border border-emerald-800/50 text-white">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block mb-1">
                  Featured Sunnah Essential
                </span>
                <h3 className="font-bold text-sm sm:text-base text-white">
                  Royal White Musk Non-Alcoholic Attar
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-amber-300 font-extrabold text-sm">Rs. 2,950</span>
                  <span className="text-[11px] bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded font-medium">
                    12ml Crystal Bottle
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
