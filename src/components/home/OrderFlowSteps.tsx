import { MousePointerClick, MessageSquare, Truck } from "lucide-react";

export function OrderFlowSteps() {
  const steps = [
    {
      step: "01",
      icon: MousePointerClick,
      title: "Choose Your Items",
      description: "Browse our collection of Islamic Caps, Pure Attars, Rumals & Shawls and tap 'Order on WhatsApp'.",
    },
    {
      step: "02",
      icon: MessageSquare,
      title: "Enter Delivery Details",
      description: "Provide your Name, WhatsApp number, City, and Home Address in the quick modal form.",
    },
    {
      step: "03",
      icon: Truck,
      title: "Receive & Pay COD",
      description: "Your order is dispatched within 24 hours. Inspect parcel and pay Cash on Delivery when courier arrives!",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-950 text-white font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            30-Second Ordering
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white tracking-tight">
            How Ordering Works
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm font-light">
            Simple, fast, and secure. No accounts or password logins required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, idx) => {
            const IconComp = s.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-900/80 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-900 text-amber-400 flex items-center justify-center font-bold">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-4xl font-black font-serif text-slate-800">
                      {s.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-white">{s.title}</h3>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    {s.description}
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
