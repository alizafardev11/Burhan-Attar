import { STORE_CONFIG } from "@/lib/constants";

export function JsonLdOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: STORE_CONFIG.fullName,
    alternateName: STORE_CONFIG.name,
    url: "https://alburhanstore.pk",
    logo: "https://alburhanstore.pk/logo.png",
    description: STORE_CONFIG.tagline,
    telephone: STORE_CONFIG.displayPhone,
    email: STORE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE_CONFIG.address,
      addressLocality: STORE_CONFIG.city,
      addressCountry: "PK",
    },
    paymentAccepted: ["Cash on Delivery", "Bank Transfer", "EasyPaisa", "JazzCash"],
    currenciesAccepted: "PKR",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
