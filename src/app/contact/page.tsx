import type { Metadata } from "next";
import { STORE_CONFIG } from "@/lib/constants";
import { ContactForm } from "@/components/contact/ContactForm";
import { Phone, MessageSquare, Mail, MapPin, Clock, Sparkles } from "lucide-react";
import { generateQuickWhatsAppInquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us | Al-Burhan Luxury Attar & Apparel",
  description:
    "Get in touch with Al-Burhan. Phone, WhatsApp support, email, and business location in Lahore, Pakistan.",
};

export default function ContactPage() {
  return (
    <div className="py-16 bg-stone-50 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> We Are Here To Help
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900">
            Contact Al-Burhan
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm">
            Have a question about an order, cap size, fragrance note, or bulk purchase? Reach out to our customer care team across Pakistan.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <a
            href={generateQuickWhatsAppInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 mx-auto flex items-center justify-center group-hover:scale-110 transition">
              <MessageSquare className="w-6 h-6 fill-current text-emerald-800" />
            </div>
            <h3 className="font-bold text-sm text-stone-900">WhatsApp Support</h3>
            <p className="text-xs text-emerald-800 font-bold">{STORE_CONFIG.displayPhone}</p>
            <span className="text-[11px] text-stone-500 block">Instant Chat & Orders</span>
          </a>

          <a
            href={`tel:${STORE_CONFIG.whatsappNumber}`}
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 mx-auto flex items-center justify-center group-hover:scale-110 transition">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-stone-900">Direct Phone Line</h3>
            <p className="text-xs text-emerald-800 font-bold">{STORE_CONFIG.displayPhone}</p>
            <span className="text-[11px] text-stone-500 block">Mon - Sat (9am - 9pm)</span>
          </a>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 mx-auto flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-stone-900">Email Support</h3>
            <p className="text-xs text-emerald-800 font-bold">{STORE_CONFIG.email}</p>
            <span className="text-[11px] text-stone-500 block">24 Hours Response</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 mx-auto flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-stone-900">Business Hours</h3>
            <p className="text-xs text-emerald-800 font-bold">Mon - Sat: 9:00 AM - 9:00 PM</p>
            <span className="text-[11px] text-stone-500 block">Sunday: Closed</span>
          </div>
        </div>

        {/* Main Grid: Contact Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <ContactForm />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-stone-900 font-serif">
                    Store Flagship Location
                  </h3>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    {STORE_CONFIG.address}
                  </p>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                <iframe
                  title="Al-Burhan Store Location Map"
                  src={STORE_CONFIG.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
