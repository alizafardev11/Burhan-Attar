import Link from "next/link";
import { ArrowRight, Home, Search, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-24 bg-stone-50 font-sans min-h-[70vh] flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-900 mx-auto flex items-center justify-center font-serif text-3xl font-black shadow-inner">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
            The page or product you are looking for might have been moved or is no longer available.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 bg-emerald-900 text-white font-bold text-xs rounded-full shadow hover:bg-emerald-950 transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Return to Home
          </Link>
          <Link
            href="/products"
            className="w-full sm:w-auto px-6 py-3 bg-stone-200 text-stone-800 font-bold text-xs rounded-full hover:bg-stone-300 transition flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" /> Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
