import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Award,
  MessageSquare,
} from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: Sparkles,
      title: "100% Alcohol-Free Attars",
      description: "Hydro-distilled pure essential perfume oils crafted without synthetic alcohol. Safe for daily prayers.",
    },
    {
      icon: Award,
      title: "Handcrafted Authenticity",
      description: "Original Ottoman plush velvet, hand-embroidered Omani topis, and certified Kashmiri Pashmina wool.",
    },
    {
      icon: ShieldCheck,
      title: "Nationwide Cash on Delivery",
      description: "Order with complete peace of mind. Inspect your parcel at your doorstep anywhere in Pakistan before paying.",
    },
    {
      icon: Truck,
      title: "Express 2-4 Day Dispatch",
      description: "Swift courier delivery to Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Quetta, and all cities.",
    },
    {
      icon: RotateCcw,
      title: "7-Day Hassle-Free Exchange",
      description: "Received an incorrect size or damaged item? We replace it free of cost within 7 days.",
    },
    {
      icon: MessageSquare,
      title: "Instant WhatsApp Ordering",
      description: "No tedious registration needed. Order directly in 30 seconds via WhatsApp message.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-stone-50 via-emerald-950/5 to-stone-50 font-sans border-y border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full">
            The Al-Burhan Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">
            Why Customers Across Pakistan Trust Us
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm">
            We are committed to delivering Sunnah elegance, uncompromised purity, and royal customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-900 group-hover:text-amber-400 transition duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-stone-900 font-serif">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
