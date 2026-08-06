import { MessageSquare, Sparkles, PhoneCall } from "lucide-react";
import { STORE_CONFIG } from "@/lib/constants";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export function WhatsAppCTA() {
  return (
    <section className="py-12 bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white font-sans border-y border-emerald-700/50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Instant Support Across Pakistan
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            Need Help Choosing The Right Attar or Size?
          </h3>
          <p className="text-emerald-100 text-xs sm:text-sm font-light max-w-xl">
            Our fragrance & apparel experts are available on WhatsApp to assist you with scent selection, cap sizing, and special order requests.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
          <a
            href={generateQuickWhatsAppInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm rounded-full shadow-lg flex items-center gap-2 transition"
          >
            <MessageSquare className="w-5 h-5 fill-current text-slate-950" />
            Chat Live on WhatsApp
          </a>
          <a
            href={`tel:${STORE_CONFIG.whatsappNumber}`}
            className="px-6 py-3.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700 text-white font-bold text-xs sm:text-sm rounded-full flex items-center gap-2 transition"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            Call {STORE_CONFIG.displayPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
