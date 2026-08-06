import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/categories";
import { ArrowRight, Sparkles } from "lucide-react";

export function CategoryGrid() {
  return (
    <section className="py-16 sm:py-24 bg-stone-50 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Handcrafted Collections
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">
            Shop By Category
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
            From Turkish velvet kufis to hydro-distilled attars and authentic Kashmiri shawls, explore our curated Sunnah collections.
          </p>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 bg-stone-950 aspect-[4/5] flex flex-col justify-end p-6 border border-stone-200"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                  {cat.productCount} Products Available
                </span>
                <h3 className="text-xl font-bold text-white font-serif leading-tight group-hover:text-amber-300 transition">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-300/90 line-clamp-2 font-light">
                  {cat.shortDescription}
                </p>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
