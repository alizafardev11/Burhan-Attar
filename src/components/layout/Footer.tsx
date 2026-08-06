import Link from "next/link";
import { STORE_CONFIG } from "@/lib/constants";
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-stone-300 font-sans border-t border-slate-800">
      {/* Value Proposition Highlights Banner */}
      <div className="bg-emerald-950/80 border-b border-emerald-900/40 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-900/60 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-800">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">Nationwide Express</h4>
              <p className="text-emerald-200/80 text-xs">Fast 2-4 day delivery across Pakistan</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-900/60 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-800">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">100% Cash on Delivery</h4>
              <p className="text-emerald-200/80 text-xs">Inspect & pay at your doorstep</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-900/60 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-800">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">100% Halal Attars</h4>
              <p className="text-emerald-200/80 text-xs">0% Alcohol concentrated oils</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-900/60 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-800">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold">7-Day Easy Exchange</h4>
              <p className="text-emerald-200/80 text-xs">Hassle-free size & damage replacement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Col 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-950 text-amber-400 flex items-center justify-center font-serif text-xl font-bold border border-emerald-800">
              الب
            </div>
            <div>
              <span className="text-2xl font-black text-white font-serif tracking-tight">
                Al-Burhan
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-widest block">
                Luxury Attar & Apparel
              </span>
            </div>
          </Link>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Pakistan&apos;s trusted destination for authentic Turkish Velvet Kufis, 100% pure alcohol-free concentrated attars, Egyptian cotton rumals, and handwoven Kashmiri Pashmina shawls.
          </p>
          <div className="pt-2">
            <a
              href={generateQuickWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow transition"
            >
              <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
              Chat on WhatsApp: {STORE_CONFIG.displayPhone}
            </a>
          </div>
        </div>

        {/* Col 2: Categories */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 border-b border-slate-800 pb-2">
            Shop Categories
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li>
              <Link href="/category/caps" className="hover:text-amber-400 transition">
                Islamic Caps & Topis
              </Link>
            </li>
            <li>
              <Link href="/category/attar" className="hover:text-amber-400 transition">
                Alcohol-Free Attars
              </Link>
            </li>
            <li>
              <Link href="/category/perfumes" className="hover:text-amber-400 transition">
                Spray Perfumes
              </Link>
            </li>
            <li>
              <Link href="/category/rumal" className="hover:text-amber-400 transition">
                Pure Cotton Rumals
              </Link>
            </li>
            <li>
              <Link href="/category/shawls" className="hover:text-amber-400 transition">
                Kashmiri Pashmina Shawls
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Customer Care & Policy */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 border-b border-slate-800 pb-2">
            Customer Care
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li>
              <Link href="/about" className="hover:text-amber-400 transition">
                About Al-Burhan
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-400 transition">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:text-amber-400 transition">
                FAQs & Ordering Guide
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:text-amber-400 transition">
                Nationwide Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/return-policy" className="hover:text-amber-400 transition">
                Return & Exchange Policy
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-amber-400 transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-amber-400 transition">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Business Contact & Location */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 border-b border-slate-800 pb-2">
            Store Info
          </h4>
          <ul className="space-y-3 text-xs text-stone-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{STORE_CONFIG.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{STORE_CONFIG.displayPhone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-amber-400 transition">
                {STORE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Cash on Delivery</span>
            <span>•</span>
            <span>Bank Transfer</span>
            <span>•</span>
            <span>EasyPaisa / JazzCash</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
