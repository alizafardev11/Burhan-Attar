"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STORE_CONFIG } from "@/lib/constants";
import {
  MessageSquare,
  Search,
  Menu,
  X,
  Truck,
  Sparkles,
  PhoneCall,
  ChevronRight,
} from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Products", href: "/products" },
    { name: "Islamic Caps", href: "/category/caps" },
    { name: "Attars & Perfumes", href: "/category/attar" },
    { name: "Rumals", href: "/category/rumal" },
    { name: "Kashmiri Shawls", href: "/category/shawls" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white font-sans transition-shadow duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-emerald-950 text-emerald-100 text-[11px] sm:text-xs py-2 px-4 border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <Truck className="w-3.5 h-3.5 text-amber-400" />
            <span>Free Delivery across Pakistan on orders above <b>Rs. 3,000</b></span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[11px] text-emerald-300">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> 100% Original Guarantee
            </span>
            <a
              href={`tel:${STORE_CONFIG.whatsappNumber}`}
              className="flex items-center gap-1 hover:text-white transition"
            >
              <PhoneCall className="w-3 h-3" /> Call Us: {STORE_CONFIG.displayPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`w-full bg-white transition-all duration-200 ${
          isScrolled ? "shadow-md py-3" : "py-4 border-b border-stone-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-stone-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg transition"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-amber-400 flex items-center justify-center font-serif text-xl font-black shadow-md group-hover:scale-105 transition">
              الب
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight block leading-none font-serif">
                Al-Burhan
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-700 tracking-widest block mt-0.5">
                Luxury Attar & Apparel
              </span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-6 relative">
            <form
              action="/products"
              method="GET"
              className="w-full relative flex items-center"
            >
              <input
                type="text"
                name="q"
                placeholder="Search Caps, Royal Attars, Shawls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs border border-stone-300 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 transition bg-stone-50"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
            </form>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <a
              href={generateQuickWhatsAppInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-full shadow-md transition"
            >
              <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>

        {/* Desktop Navigation Links bar */}
        <nav className="hidden lg:block border-t border-stone-100 mt-3 pt-2">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-8 text-xs font-semibold text-stone-700">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-1 relative transition hover:text-emerald-900 ${
                    isActive ? "text-emerald-900 font-bold" : ""
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-emerald-800 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-200">
            <div>
              <div className="p-4 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-900">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-800 text-amber-400 flex items-center justify-center font-serif text-lg font-bold">
                    الب
                  </div>
                  <span className="font-bold text-base font-serif">Al-Burhan Menu</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-emerald-300 hover:text-white rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="p-4 border-b border-stone-100">
                <form action="/products" method="GET" onSubmit={() => setMobileMenuOpen(false)}>
                  <div className="relative">
                    <input
                      type="text"
                      name="q"
                      placeholder="Search store..."
                      className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  </div>
                </form>
              </div>

              {/* Mobile Nav Links */}
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-lg text-stone-800 text-sm font-semibold hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 space-y-3">
              <a
                href={generateQuickWhatsAppInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-800 text-white font-bold text-xs rounded-xl shadow flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current text-amber-400" />
                Order via WhatsApp
              </a>
              <p className="text-[11px] text-center text-stone-500">
                Cash on Delivery Nationwide across Pakistan
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
